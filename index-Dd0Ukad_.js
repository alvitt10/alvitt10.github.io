(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();const UE="modulepreload",NE=function(o){return"/"+o},B_={},LE=function(e,i,r){let l=Promise.resolve();if(i&&i.length>0){let g=function(p){return Promise.all(p.map(v=>Promise.resolve(v).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};document.getElementsByTagName("link");const h=document.querySelector("meta[property=csp-nonce]"),d=h?.nonce||h?.getAttribute("nonce");l=g(i.map(p=>{if(p=NE(p),p in B_)return;B_[p]=!0;const v=p.endsWith(".css"),m=v?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${p}"]${m}`))return;const y=document.createElement("link");if(y.rel=v?"stylesheet":UE,v||(y.as="script"),y.crossOrigin="",y.href=p,d&&y.setAttribute("nonce",d),document.head.appendChild(y),v)return new Promise((S,E)=>{y.addEventListener("load",S),y.addEventListener("error",()=>E(new Error(`Unable to preload CSS for ${p}`)))})}))}function c(h){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=h,window.dispatchEvent(d),!d.defaultPrevented)throw h}return l.then(h=>{for(const d of h||[])d.status==="rejected"&&c(d.reason);return e().catch(c)})};var Nd={exports:{}},dl={};var F_;function OE(){if(F_)return dl;F_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:r,key:h,ref:l!==void 0?l:null,props:c}}return dl.Fragment=e,dl.jsx=i,dl.jsxs=i,dl}var H_;function zE(){return H_||(H_=1,Nd.exports=OE()),Nd.exports}var Y=zE(),Ld={exports:{}},ue={};var G_;function PE(){if(G_)return ue;G_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(B){return B===null||typeof B!="object"?null:(B=S&&B[S]||B["@@iterator"],typeof B=="function"?B:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function L(B,dt,$){this.props=B,this.context=dt,this.refs=x,this.updater=$||T}L.prototype.isReactComponent={},L.prototype.setState=function(B,dt){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,dt,"setState")},L.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function N(){}N.prototype=L.prototype;function D(B,dt,$){this.props=B,this.context=dt,this.refs=x,this.updater=$||T}var F=D.prototype=new N;F.constructor=D,M(F,L.prototype),F.isPureReactComponent=!0;var P=Array.isArray;function I(){}var G={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function C(B,dt,$){var at=$.ref;return{$$typeof:o,type:B,key:dt,ref:at!==void 0?at:null,props:$}}function V(B,dt){return C(B.type,dt,B.props)}function et(B){return typeof B=="object"&&B!==null&&B.$$typeof===o}function lt(B){var dt={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function($){return dt[$]})}var ht=/\/+/g;function ft(B,dt){return typeof B=="object"&&B!==null&&B.key!=null?lt(""+B.key):dt.toString(36)}function k(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(I,I):(B.status="pending",B.then(function(dt){B.status==="pending"&&(B.status="fulfilled",B.value=dt)},function(dt){B.status==="pending"&&(B.status="rejected",B.reason=dt)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function ct(B,dt,$,at,st){var _t=typeof B;(_t==="undefined"||_t==="boolean")&&(B=null);var yt=!1;if(B===null)yt=!0;else switch(_t){case"bigint":case"string":case"number":yt=!0;break;case"object":switch(B.$$typeof){case o:case e:yt=!0;break;case v:return yt=B._init,ct(yt(B._payload),dt,$,at,st)}}if(yt)return st=st(B),yt=at===""?"."+ft(B,0):at,P(st)?($="",yt!=null&&($=yt.replace(ht,"$&/")+"/"),ct(st,dt,$,"",function(z){return z})):st!=null&&(et(st)&&(st=V(st,$+(st.key==null||B&&B.key===st.key?"":(""+st.key).replace(ht,"$&/")+"/")+yt)),dt.push(st)),1;yt=0;var xt=at===""?".":at+":";if(P(B))for(var zt=0;zt<B.length;zt++)at=B[zt],_t=xt+ft(at,zt),yt+=ct(at,dt,$,_t,st);else if(zt=E(B),typeof zt=="function")for(B=zt.call(B),zt=0;!(at=B.next()).done;)at=at.value,_t=xt+ft(at,zt++),yt+=ct(at,dt,$,_t,st);else if(_t==="object"){if(typeof B.then=="function")return ct(k(B),dt,$,at,st);throw dt=String(B),Error("Objects are not valid as a React child (found: "+(dt==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":dt)+"). If you meant to render a collection of children, use an array instead.")}return yt}function K(B,dt,$){if(B==null)return B;var at=[],st=0;return ct(B,at,"","",function(_t){return dt.call($,_t,st++)}),at}function Mt(B){if(B._status===-1){var dt=B._result,$=dt();$.then(function(at){(B._status===0||B._status===-1)&&(B._status=1,B._result=at,$.status===void 0&&($.status="fulfilled",$.value=at))},function(at){(B._status===0||B._status===-1)&&(B._status=2,B._result=at,$.status===void 0&&($.status="rejected",$.reason=at))}),B._status===-1&&(B._status=0,B._result=$)}if(B._status===1)return B._result.default;throw B._result}var Tt=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var dt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(dt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)};function Vt(B){var dt=G.T,$={};$.types=dt!==null?dt.types:null,G.T=$;try{var at=B(),st=G.S;st!==null&&st($,at),typeof at=="object"&&at!==null&&typeof at.then=="function"&&at.then(I,Tt)}catch(_t){Tt(_t)}finally{dt!==null&&$.types!==null&&(dt.types=$.types),G.T=dt}}function re(B){var dt=G.T;if(dt!==null){var $=dt.types;$===null?dt.types=[B]:$.indexOf(B)===-1&&$.push(B)}else Vt(re.bind(null,B))}var Se={map:K,forEach:function(B,dt,$){K(B,function(){dt.apply(this,arguments)},$)},count:function(B){var dt=0;return K(B,function(){dt++}),dt},toArray:function(B){return K(B,function(dt){return dt})||[]},only:function(B){if(!et(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return ue.Activity=m,ue.Children=Se,ue.Component=L,ue.Fragment=i,ue.Profiler=l,ue.PureComponent=D,ue.StrictMode=r,ue.Suspense=g,ue.ViewTransition=y,ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=G,ue.__COMPILER_RUNTIME={__proto__:null,c:function(B){return G.H.useMemoCache(B)}},ue.addTransitionType=re,ue.cache=function(B){return function(){return B.apply(null,arguments)}},ue.cacheSignal=function(){return null},ue.cloneElement=function(B,dt,$){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var at=M({},B.props),st=B.key;if(dt!=null)for(_t in dt.key!==void 0&&(st=""+dt.key),dt)!w.call(dt,_t)||_t==="key"||_t==="__self"||_t==="__source"||_t==="ref"&&dt.ref===void 0||(at[_t]=dt[_t]);var _t=arguments.length-2;if(_t===1)at.children=$;else if(1<_t){for(var yt=Array(_t),xt=0;xt<_t;xt++)yt[xt]=arguments[xt+2];at.children=yt}return C(B.type,st,at)},ue.createContext=function(B){return B={$$typeof:h,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:c,_context:B},B},ue.createElement=function(B,dt,$){var at,st={},_t=null;if(dt!=null)for(at in dt.key!==void 0&&(_t=""+dt.key),dt)w.call(dt,at)&&at!=="key"&&at!=="__self"&&at!=="__source"&&(st[at]=dt[at]);var yt=arguments.length-2;if(yt===1)st.children=$;else if(1<yt){for(var xt=Array(yt),zt=0;zt<yt;zt++)xt[zt]=arguments[zt+2];st.children=xt}if(B&&B.defaultProps)for(at in yt=B.defaultProps,yt)st[at]===void 0&&(st[at]=yt[at]);return C(B,_t,st)},ue.createRef=function(){return{current:null}},ue.forwardRef=function(B){return{$$typeof:d,render:B}},ue.isValidElement=et,ue.lazy=function(B){return{$$typeof:v,_payload:{_status:-1,_result:B},_init:Mt}},ue.memo=function(B,dt){return{$$typeof:p,type:B,compare:dt===void 0?null:dt}},ue.startTransition=Vt,ue.unstable_useCacheRefresh=function(){return G.H.useCacheRefresh()},ue.use=function(B){return G.H.use(B)},ue.useActionState=function(B,dt,$){return G.H.useActionState(B,dt,$)},ue.useCallback=function(B,dt){return G.H.useCallback(B,dt)},ue.useContext=function(B){return G.H.useContext(B)},ue.useDebugValue=function(){},ue.useDeferredValue=function(B,dt){return G.H.useDeferredValue(B,dt)},ue.useEffect=function(B,dt){return G.H.useEffect(B,dt)},ue.useEffectEvent=function(B){return G.H.useEffectEvent(B)},ue.useId=function(){return G.H.useId()},ue.useImperativeHandle=function(B,dt,$){return G.H.useImperativeHandle(B,dt,$)},ue.useInsertionEffect=function(B,dt){return G.H.useInsertionEffect(B,dt)},ue.useLayoutEffect=function(B,dt){return G.H.useLayoutEffect(B,dt)},ue.useMemo=function(B,dt){return G.H.useMemo(B,dt)},ue.useOptimistic=function(B,dt){return G.H.useOptimistic(B,dt)},ue.useReducer=function(B,dt,$){return G.H.useReducer(B,dt,$)},ue.useRef=function(B){return G.H.useRef(B)},ue.useState=function(B){return G.H.useState(B)},ue.useSyncExternalStore=function(B,dt,$){return G.H.useSyncExternalStore(B,dt,$)},ue.useTransition=function(){return G.H.useTransition()},ue.version="19.3.1",ue}var V_;function mm(){return V_||(V_=1,Ld.exports=PE()),Ld.exports}var un=mm(),Od={exports:{}},pl={},zd={exports:{}},Pd={};var X_;function IE(){return X_||(X_=1,(function(o){function e(k,ct){var K=k.length;k.push(ct);t:for(;0<K;){var Mt=K-1>>>1,Tt=k[Mt];if(0<l(Tt,ct))k[Mt]=ct,k[K]=Tt,K=Mt;else break t}}function i(k){return k.length===0?null:k[0]}function r(k){if(k.length===0)return null;var ct=k[0],K=k.pop();if(K!==ct){k[0]=K;t:for(var Mt=0,Tt=k.length,Vt=Tt>>>1;Mt<Vt;){var re=2*(Mt+1)-1,Se=k[re],B=re+1,dt=k[B];if(0>l(Se,K))B<Tt&&0>l(dt,Se)?(k[Mt]=dt,k[B]=K,Mt=B):(k[Mt]=Se,k[re]=K,Mt=re);else if(B<Tt&&0>l(dt,K))k[Mt]=dt,k[B]=K,Mt=B;else break t}}return ct}function l(k,ct){var K=k.sortIndex-ct.sortIndex;return K!==0?K:k.id-ct.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var g=[],p=[],v=1,m=null,y=3,S=!1,E=!1,T=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(k){for(var ct=i(p);ct!==null;){if(ct.callback===null)r(p);else if(ct.startTime<=k)r(p),ct.sortIndex=ct.expirationTime,e(g,ct);else break;ct=i(p)}}function F(k){if(T=!1,D(k),!E)if(i(g)!==null)E=!0,P||(P=!0,et());else{var ct=i(p);ct!==null&&ft(F,ct.startTime-k)}}var P=!1,I=-1,G=5,w=-1;function C(){return M?!0:!(o.unstable_now()-w<G)}function V(){if(M=!1,P){var k=o.unstable_now();w=k;var ct=!0;try{t:{E=!1,T&&(T=!1,L(I),I=-1),S=!0;var K=y;try{e:{for(D(k),m=i(g);m!==null&&!(m.expirationTime>k&&C());){var Mt=m.callback;if(typeof Mt=="function"){m.callback=null,y=m.priorityLevel;var Tt=Mt(m.expirationTime<=k);if(k=o.unstable_now(),typeof Tt=="function"){m.callback=Tt,D(k),ct=!0;break e}m===i(g)&&r(g),D(k)}else r(g);m=i(g)}if(m!==null)ct=!0;else{var Vt=i(p);Vt!==null&&ft(F,Vt.startTime-k),ct=!1}}break t}finally{m=null,y=K,S=!1}ct=void 0}}finally{ct?et():P=!1}}}var et;if(typeof N=="function")et=function(){N(V)};else if(typeof MessageChannel<"u"){var lt=new MessageChannel,ht=lt.port2;lt.port1.onmessage=V,et=function(){ht.postMessage(null)}}else et=function(){x(V,0)};function ft(k,ct){I=x(function(){k(o.unstable_now())},ct)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(k){switch(y){case 1:case 2:case 3:var ct=3;break;default:ct=y}var K=y;y=ct;try{return k()}finally{y=K}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(k,ct){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var K=y;y=k;try{return ct()}finally{y=K}},o.unstable_scheduleCallback=function(k,ct,K){var Mt=o.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?Mt+K:Mt):K=Mt,k){case 1:var Tt=-1;break;case 2:Tt=250;break;case 5:Tt=1073741823;break;case 4:Tt=1e4;break;default:Tt=5e3}return Tt=K+Tt,k={id:v++,callback:ct,priorityLevel:k,startTime:K,expirationTime:Tt,sortIndex:-1},K>Mt?(k.sortIndex=K,e(p,k),i(g)===null&&k===i(p)&&(T?(L(I),I=-1):T=!0,ft(F,K-Mt))):(k.sortIndex=Tt,e(g,k),E||S||(E=!0,P||(P=!0,et()))),k},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(k){var ct=y;return function(){var K=y;y=ct;try{return k.apply(this,arguments)}finally{y=K}}}})(Pd)),Pd}var k_;function BE(){return k_||(k_=1,zd.exports=IE()),zd.exports}var Id={exports:{}},Nn={};var q_;function FE(){if(q_)return Nn;q_=1;var o=mm();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)m+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,y){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:v,containerInfo:m,implementation:y}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Nn.browser=function(v){return{$$typeof:c,_reason:v}},Nn.createPortal=function(v,m){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,y)},Nn.flushSync=function(v){var m=g.T,y=r.p;try{if(g.T=null,r.p=2,v)return v()}finally{g.T=m,r.p=y,r.d.f()}},Nn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(v,m))},Nn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},Nn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var y=m.as,S=p(y,m.crossOrigin),E=typeof m.integrity=="string"?m.integrity:void 0,T=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;y==="style"?r.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:T}):y==="script"&&r.d.X(v,{crossOrigin:S,integrity:E,fetchPriority:T,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Nn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var y=p(m.as,m.crossOrigin);r.d.M(v,{crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(v)},Nn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var y=m.as,S=p(y,m.crossOrigin);r.d.L(v,y,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Nn.preloadModule=function(v,m){if(typeof v=="string")if(m){var y=p(m.as,m.crossOrigin);r.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(v)},Nn.requestFormReset=function(v){r.d.r(v)},Nn.unstable_batchedUpdates=function(v,m){return v(m)},Nn.useFormState=function(v,m,y){return g.H.useFormState(v,m,y)},Nn.useFormStatus=function(){return g.H.useHostTransitionStatus()},Nn.version="19.3.1",Nn}var Y_;function HE(){if(Y_)return Id.exports;Y_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Id.exports=FE(),Id.exports}var W_;function GE(){if(W_)return pl;W_=1;var o=BE(),e=mm(),i=HE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(c(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return g(u),t;if(f===s)return g(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=f;else{for(var _=!1,b=u.child;b;){if(b===a){_=!0,a=u,s=f;break}if(b===s){_=!0,s=u,a=f;break}b=b.sibling}if(!_){for(b=f.child;b;){if(b===a){_=!0,a=f,s=u;break}if(b===s){_=!0,s=f,a=u;break}b=b.sibling}if(!_)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,u,f))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=y(t);return a===null||T(n,t,a.child,{foundSelf:!1}),n}function T(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(t,n,a.child,s))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var x=null,L=null;function N(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function D(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(x=t),!0):!1}function F(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function P(t,n,a){for(var s=0,u=t;u;u=a(u))s++;u=0;for(var f=n;f;f=a(f))u++;for(;0<s-u;)t=a(t),s--;for(;0<u-s;)n=a(n),u--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var I=Object.assign,G=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),et=Symbol.for("react.strict_mode"),lt=Symbol.for("react.profiler"),ht=Symbol.for("react.consumer"),ft=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),ct=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),Mt=Symbol.for("react.memo"),Tt=Symbol.for("react.lazy"),Vt=Symbol.for("react.activity"),re=Symbol.for("react.legacy_hidden"),Se=Symbol.for("react.memo_cache_sentinel"),B=Symbol.for("react.view_transition"),dt=Symbol.for("react.recoverable"),$=Symbol.iterator;function at(t){return t===null||typeof t!="object"?null:(t=$&&t[$]||t["@@iterator"],typeof t=="function"?t:null)}var st=Symbol.for("react.client.reference");function _t(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===st?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case lt:return"Profiler";case et:return"StrictMode";case ct:return"Suspense";case K:return"SuspenseList";case Vt:return"Activity";case B:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case ft:return t.displayName||"Context";case ht:return(t._context.displayName||"Context")+".Consumer";case k:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Mt:return n=t.displayName||null,n!==null?n:_t(t.type)||"Memo";case Tt:n=t._payload,t=t._init;try{return _t(t(n))}catch{}}return null}var yt=Array.isArray,xt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,zt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z={pending:!1,data:null,method:null,action:null},Te=[],Yt=-1;function Ot(t){return{current:t}}function Ut(t){0>Yt||(t.current=Te[Yt],Te[Yt]=null,Yt--)}function se(t,n){Yt++,Te[Yt]=t.current,t.current=n}var Gt=Ot(null),le=Ot(null),Ye=Ot(null),je=Ot(null);function U(t,n){switch(se(Ye,n),se(le,t),se(Gt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?W0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=W0(n),t=j0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ut(Gt),se(Gt,t)}function A(){Ut(Gt),Ut(le),Ut(Ye)}function it(t){var n=t.memoizedState;n!==null&&(Hs._currentValue=n.memoizedState,se(je,t)),n=Gt.current;var a=j0(n,t.type);n!==a&&(se(le,t),se(Gt,a))}function gt(t){le.current===t&&(Ut(Gt),Ut(le)),je.current===t&&(Ut(je),Hs._currentValue=z)}var Et,pt;function qt(t){if(Et===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Et=n&&n[1]||"",pt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Et+t+pt}var wt=!1;function Kt(t,n){if(!t||wt)return"";wt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(Lt){var W=Lt}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(Lt){W=Lt}vt=!1;try{var nt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(nt!==void 0?Object.defineProperty(t.prototype,"props",nt):delete t.prototype.props)}}}else{try{throw Error()}catch(Lt){W=Lt}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(Lt){if(Lt&&W&&typeof Lt.stack=="string")return[Lt.stack,W.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),_=f[0],b=f[1];if(_&&b){var O=_.split(`
`),Z=b.split(`
`);for(u=s=0;s<O.length&&!O[s].includes("DetermineComponentFrameRoot");)s++;for(;u<Z.length&&!Z[u].includes("DetermineComponentFrameRoot");)u++;if(s===O.length||u===Z.length)for(s=O.length-1,u=Z.length-1;1<=s&&0<=u&&O[s]!==Z[u];)u--;for(;1<=s&&0<=u;s--,u--)if(O[s]!==Z[u]){if(s!==1||u!==1)do if(s--,u--,0>u||O[s]!==Z[u]){var rt=`
`+O[s].replace(" at new "," at ");return t.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",t.displayName)),rt}while(1<=s&&0<=u);break}}}finally{wt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?qt(a):""}function Jt(t,n){switch(t.tag){case 26:case 27:case 5:return qt(t.type);case 16:return qt("Lazy");case 13:return t.child!==n&&n!==null?qt("Suspense Fallback"):qt("Suspense");case 19:return qt("SuspenseList");case 0:case 15:return Kt(t.type,!1);case 11:return Kt(t.type.render,!1);case 1:return Kt(t.type,!0);case 31:return qt("Activity");case 30:return qt("ViewTransition");default:return""}}function Rt(t){try{var n="",a=null;do n+=Jt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Pt=Object.prototype.hasOwnProperty,ae=o.unstable_scheduleCallback,Qt=o.unstable_cancelCallback,It=o.unstable_shouldYield,fe=o.unstable_requestPaint,X=o.unstable_now,Ct=o.unstable_getCurrentPriorityLevel,Nt=o.unstable_ImmediatePriority,kt=o.unstable_UserBlockingPriority,bt=o.unstable_NormalPriority,St=o.unstable_LowPriority,Zt=o.unstable_IdlePriority,ce=o.log,Ve=o.unstable_setDisableYieldValue,be=null,tn=null;function vn(t){if(typeof ce=="function"&&Ve(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(be,t)}catch{}}var On=Math.clz32?Math.clz32:Vl,na=Math.log,Eo=Math.LN2;function Vl(t){return t>>>=0,t===0?32:31-(na(t)/Eo|0)|0}var gr=256,ia=262144,vr=4194304;function di(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function _r(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var u=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var b=s&134217727;return b!==0?(s=b&~f,s!==0?u=di(s):(_&=b,_!==0?u=di(_):a||(a=b&~t,a!==0&&(u=di(a))))):(b=s&~f,b!==0?u=di(b):_!==0?u=di(_):a||(a=s&~t,a!==0&&(u=di(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Da(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Xl(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-On(a),u=1<<s;n|=t[s],a&=~u}return n}function sf(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function kl(){var t=vr;return vr<<=1,(vr&62914560)===0&&(vr=4194304),t}function To(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function yr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function of(t,n,a,s,u,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,O=t.expirationTimes,Z=t.hiddenUpdates;for(a=_&~a;0<a;){var rt=31-On(a),vt=1<<rt;b[rt]=0,O[rt]=-1;var W=Z[rt];if(W!==null)for(Z[rt]=null,rt=0;rt<W.length;rt++){var nt=W[rt];nt!==null&&(nt.lane&=-536870913)}a&=~vt}s!==0&&R(t,s,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function R(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-On(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Q(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-On(a),u=1<<s;u&n|t[s]&n&&(t[s]|=n),a&=~u}}function ot(t,n){var a=n&-n;return a=(a&42)!==0?1:ut(a),(a&(t.suspendedLanes|n))!==0?0:a}function ut(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function J(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function At(){var t=zt.p;return t!==0?t:(t=window.event,t===void 0?32:U_(t.type))}function Bt(t,n){var a=zt.p;try{return zt.p=t,n()}finally{zt.p=a}}var Ht=Math.random().toString(36).slice(2),Dt="__reactFiber$"+Ht,Wt="__reactProps$"+Ht,ie="__reactContainer$"+Ht,ee="__reactEvents$"+Ht,ye="__reactListeners$"+Ht,Pe="__reactHandles$"+Ht,Je="__reactResources$"+Ht,Le="__reactMarker$"+Ht,we="__reactLoad$"+Ht;function ne(t){delete t[Dt],delete t[Wt],delete t[ye],delete t[Pe]}function Oe(t){var n;if(n=t[Dt])return n;for(var a=t.parentNode;a;){if(n=a[ie]||a[Dt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=f_(t);t!==null;){if(a=t[Dt])return a;t=f_(t)}return n}t=a,a=t.parentNode}return null}function ge(t){if(t=t[Dt]||t[ie]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function _n(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function $n(t){var n=t[Je];return n||(n=t[Je]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function De(t){t[Le]=!0}function Ua(t){t[we]=void 0}var Ze=new Set,Fn={};function cn(t,n){nn(t,n),nn(t+"Capture",n)}function nn(t,n){for(Fn[t]=n,t=0;t<n.length;t++)Ze.add(n[t])}var zn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),is={},Bi={};function Kx(t){return Pt.call(Bi,t)?!0:Pt.call(is,t)?!1:zn.test(t)?Bi[t]=!0:(is[t]=!0,!1)}var Ue=!1;function Lm(){var t=Ue;return Ue=!1,t}function ql(t,n,a){if(Kx(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Yl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function aa(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ti(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Om(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Qx(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,f=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function lf(t){if(!t._valueTracker){var n=Om(t)?"checked":"value";t._valueTracker=Qx(t,n,""+t[n])}}function zm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=Om(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var Jx=/[\n"\\]/g;function pi(t){return t.replace(Jx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function uf(t,n,a,s,u,f,_,b){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ti(n)):t.value!==""+ti(n)&&(t.value=""+ti(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?cf(t,ti(t.value)):cf(t,ti(n)):a!=null?cf(t,ti(a)):s!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ti(b):t.removeAttribute("name")}function Pm(t,n,a,s,u,f,_,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){lf(t);return}a=a!=null?""+ti(a):"",n=n!=null?""+ti(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=b?t.checked:!!s,t.defaultChecked=!!s,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),lf(t)}function cf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function as(t,n,a,s){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ti(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,s&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Im(t,n,a){if(n!=null&&(n=""+ti(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ti(a):""}function Bm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(yt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ti(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),lf(t)}function rs(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var $x=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Fm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||$x.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Hm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Ue=!0);for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&(Fm(t,u,s),Ue=!0)}else for(var f in n)n.hasOwnProperty(f)&&Fm(t,f,n[f])}function ff(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var tS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),eS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Wl(t){return eS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fi(){}var hf=null;function df(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ss=null,os=null;function Gm(t){var n=ge(t);if(n&&(t=n.stateNode)){var a=t[Wt]||null;t:switch(t=n.stateNode,n.type){case"input":if(uf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+pi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var u=s[Wt]||null;if(!u)throw Error(r(90));uf(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&zm(s)}break t;case"textarea":Im(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&as(t,!!a.multiple,n,!1)}}}var pf=!1;function Vm(t,n,a){if(pf)return t(n,a);pf=!0;try{var s=t(n);return s}finally{if(pf=!1,(ss!==null||os!==null)&&(Wu(),ss&&(n=ss,t=os,os=ss=null,Gm(n),t)))for(n=0;n<t.length;n++)Gm(t[n])}}function bo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Wt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),mf=!1;if(ra)try{var Ao={};Object.defineProperty(Ao,"passive",{get:function(){mf=!0}}),window.addEventListener("test",Ao,Ao),window.removeEventListener("test",Ao,Ao)}catch{mf=!1}var Na=null,gf=null,jl=null;function Xm(){if(jl)return jl;var t,n=gf,a=n.length,s,u="value"in Na?Na.value:Na.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(s=1;s<=_&&n[a-s]===u[f-s];s++);return jl=u.slice(t,1<s?1-s:void 0)}function Zl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Kl(){return!0}function km(){return!1}function Hn(t){function n(a,s,u,f,_){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Kl:km,this.isPropagationStopped=km,this}return I(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Kl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Kl)},persist:function(){},isPersistent:Kl}),n}var La={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ql=Hn(La),Ro=I({},La,{view:0,detail:0}),nS=Hn(Ro),vf,_f,Co,Jl=I({},Ro,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Co&&(Co&&t.type==="mousemove"?(vf=t.screenX-Co.screenX,_f=t.screenY-Co.screenY):_f=vf=0,Co=t),vf)},movementY:function(t){return"movementY"in t?t.movementY:_f}}),qm=Hn(Jl),iS=I({},Jl,{dataTransfer:0}),aS=Hn(iS),rS=I({},Ro,{relatedTarget:0}),yf=Hn(rS),sS=I({},La,{animationName:0,elapsedTime:0,pseudoElement:0}),oS=Hn(sS),lS=I({},La,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),uS=Hn(lS),cS=I({},La,{data:0}),Ym=Hn(cS),fS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},hS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},dS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function pS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=dS[t])?!!n[t]:!1}function xf(){return pS}var mS=I({},Ro,{key:function(t){if(t.key){var n=fS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Zl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?hS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xf,charCode:function(t){return t.type==="keypress"?Zl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Zl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),gS=Hn(mS),vS=I({},Jl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Wm=Hn(vS),_S=I({},La,{submitter:0}),yS=Hn(_S),xS=I({},Ro,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xf}),SS=Hn(xS),MS=I({},La,{propertyName:0,elapsedTime:0,pseudoElement:0}),ES=Hn(MS),TS=I({},Jl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),bS=Hn(TS),AS=I({},La,{newState:0,oldState:0,source:0}),RS=Hn(AS),CS=[9,13,27,32],Sf=ra&&"CompositionEvent"in window,wo=null;ra&&"documentMode"in document&&(wo=document.documentMode);var wS=ra&&"TextEvent"in window&&!wo,jm=ra&&(!Sf||wo&&8<wo&&11>=wo),Zm=" ",Km=!1;function Qm(t,n){switch(t){case"keyup":return CS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ls=!1;function DS(t,n){switch(t){case"compositionend":return Jm(n);case"keypress":return n.which!==32?null:(Km=!0,Zm);case"textInput":return t=n.data,t===Zm&&Km?null:t;default:return null}}function US(t,n){if(ls)return t==="compositionend"||!Sf&&Qm(t,n)?(t=Xm(),jl=gf=Na=null,ls=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return jm&&n.locale!=="ko"?null:n.data;default:return null}}var NS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $m(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!NS[t.type]:n==="textarea"}function tg(t,n,a,s){ss?os?os.push(s):os=[s]:ss=s,n=$u(n,"onChange"),0<n.length&&(a=new Ql("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Do=null,Uo=null;function LS(t){G0(t,0)}function $l(t){var n=_n(t);if(zm(n))return t}function eg(t,n){if(t==="change")return n}var ng=!1;if(ra){var Mf;if(ra){var Ef="oninput"in document;if(!Ef){var ig=document.createElement("div");ig.setAttribute("oninput","return;"),Ef=typeof ig.oninput=="function"}Mf=Ef}else Mf=!1;ng=Mf&&(!document.documentMode||9<document.documentMode)}function ag(){Do&&(Do.detachEvent("onpropertychange",rg),Uo=Do=null)}function rg(t){if(t.propertyName==="value"&&$l(Uo)){var n=[];tg(n,Uo,t,df(t)),Vm(LS,n)}}function OS(t,n,a){t==="focusin"?(ag(),Do=n,Uo=a,Do.attachEvent("onpropertychange",rg)):t==="focusout"&&ag()}function zS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return $l(Uo)}function PS(t,n){if(t==="click")return $l(n)}function IS(t,n){if(t==="input"||t==="change")return $l(n)}function BS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ei=typeof Object.is=="function"?Object.is:BS;function No(t,n){if(ei(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!Pt.call(n,u)||!ei(t[u],n[u]))return!1}return!0}function Tf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function sg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function og(t,n){var a=sg(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=sg(a)}}function lg(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?lg(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function ug(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Tf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Tf(t.document)}return n}function bf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var FS=ra&&"documentMode"in document&&11>=document.documentMode,us=null,Af=null,Lo=null,Rf=!1;function cg(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Rf||us==null||us!==Tf(s)||(s=us,"selectionStart"in s&&bf(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Lo&&No(Lo,s)||(Lo=s,s=$u(Af,"onSelect"),0<s.length&&(n=new Ql("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=us)))}function xr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var cs={animationend:xr("Animation","AnimationEnd"),animationiteration:xr("Animation","AnimationIteration"),animationstart:xr("Animation","AnimationStart"),transitionrun:xr("Transition","TransitionRun"),transitionstart:xr("Transition","TransitionStart"),transitioncancel:xr("Transition","TransitionCancel"),transitionend:xr("Transition","TransitionEnd")},Cf={},fg={};ra&&(fg=document.createElement("div").style,"AnimationEvent"in window||(delete cs.animationend.animation,delete cs.animationiteration.animation,delete cs.animationstart.animation),"TransitionEvent"in window||delete cs.transitionend.transition);function Sr(t){if(Cf[t])return Cf[t];if(!cs[t])return t;var n=cs[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in fg)return Cf[t]=n[a];return t}var hg=Sr("animationend"),dg=Sr("animationiteration"),pg=Sr("animationstart"),HS=Sr("transitionrun"),GS=Sr("transitionstart"),VS=Sr("transitioncancel"),mg=Sr("transitionend"),gg=new Map,wf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");wf.push("scrollEnd");function bi(t,n){gg.set(t,n),cn(n,[t])}var XS=0;function sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=wi.identifierPrefix;var a=XS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function vg(t){if(t==null||typeof t=="string")return t;var n=null,a=Ds;if(a!==null)for(var s=0;s<a.length;s++){var u=t[a[s]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function oa(t,n){return t=vg(t),n=vg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var tu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},mi=[],fs=0,Df=0;function eu(){for(var t=fs,n=Df=fs=0;n<t;){var a=mi[n];mi[n++]=null;var s=mi[n];mi[n++]=null;var u=mi[n];mi[n++]=null;var f=mi[n];if(mi[n++]=null,s!==null&&u!==null){var _=s.pending;_===null?u.next=u:(u.next=_.next,_.next=u),s.pending=u}f!==0&&_g(a,u,f)}}function nu(t,n,a,s){mi[fs++]=t,mi[fs++]=n,mi[fs++]=a,mi[fs++]=s,Df|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function Uf(t,n,a,s){return nu(t,n,a,s),iu(t)}function Mr(t,n){return nu(t,null,null,n),iu(t)}function _g(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-On(a),t=f.hiddenUpdates,s=t[u],s===null?t[u]=[n]:s.push(n),n.lane=a|536870912),f):null}function iu(t){if(50<el)throw el=0,Yu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var hs={};function kS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,n,a,s){return new kS(t,n,a,s)}function Nf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function la(t,n){var a=t.alternate;return a===null?(a=Yn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function yg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function au(t,n,a,s,u,f){var _=0;if(s=t,typeof s=="function")Nf(s)&&(_=1);else if(typeof s=="string")_=_E(t,a,Gt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Vt:return t=Yn(31,a,n,u),t.elementType=Vt,t.lanes=f,t;case V:return Er(a.children,u,f,n);case et:_=8,u|=24;break;case lt:return t=Yn(12,a,n,u|2),t.elementType=lt,t.lanes=f,t;case ct:return t=Yn(13,a,n,u),t.elementType=ct,t.lanes=f,t;case K:return t=Yn(19,a,n,u),t.elementType=K,t.lanes=f,t;case re:case B:return t=u|32,t=Yn(30,a,n,t),t.elementType=B,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ft:_=10;break t;case ht:_=9;break t;case k:_=11;break t;case Mt:_=14;break t;case Tt:_=16,s=null;break t}_=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Yn(_,a,n,u),n.elementType=t,n.type=s,n.lanes=f,n}function Er(t,n,a,s){return t=Yn(7,t,s,n),t.lanes=a,t}function Lf(t,n,a){return t=Yn(6,t,null,n),t.lanes=a,t}function xg(t){var n=Yn(18,null,null,0);return n.stateNode=t,n}function Of(t,n,a){return n=Yn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Sg=new WeakMap;function gi(t,n){if(typeof t=="object"&&t!==null){var a=Sg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Rt(n)},Sg.set(t,n),n)}return{value:t,source:n,stack:Rt(n)}}var ds=[],ps=0,ru=null,Oo=0,vi=[],_i=0,Oa=null,Hi=1,Gi="";function ua(t,n){ds[ps++]=Oo,ds[ps++]=ru,ru=t,Oo=n}function Mg(t,n,a){vi[_i++]=Hi,vi[_i++]=Gi,vi[_i++]=Oa,Oa=t;var s=Hi;t=Gi;var u=32-On(s)-1;s&=~(1<<u),a+=1;var f=32-On(n)+u;if(30<f){var _=u-u%5;f=(s&(1<<_)-1).toString(32),s>>=_,u-=_,Hi=1<<32-On(n)+u|a<<u|s,Gi=f+t}else Hi=1<<f|a<<u|s,Gi=t}function su(t){t.return!==null&&(ua(t,1),Mg(t,1,0))}function zf(t){for(;t===ru;)ru=ds[--ps],ds[ps]=null,Oo=ds[--ps],ds[ps]=null;for(;t===Oa;)Oa=vi[--_i],vi[_i]=null,Gi=vi[--_i],vi[_i]=null,Hi=vi[--_i],vi[_i]=null}function Eg(t,n){vi[_i++]=Hi,vi[_i++]=Gi,vi[_i++]=Oa,Hi=n.id,Gi=n.overflow,Oa=t}var Mn=null,Ke=null,ve=!1,za=null,yi=!1,Pf=Error(r(519));function Pa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw zo(gi(n,t)),Pf}function Tg(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Dt]=t,n[Wt]=s,a){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(a=0;a<il.length;a++)Ee(il[a],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),Pm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),Bm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||q0(n.textContent,a)?(s.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),s.onScroll!=null&&Ee("scroll",n),s.onScrollEnd!=null&&Ee("scrollend",n),s.onClick!=null&&(n.onclick=Fi),n=!0):n=!1,n||Pa(t,!0)}function ou(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:yi=!1;return;case 27:case 3:yi=!0;return;default:Mn=Mn.return}}function ms(t){if(t!==Mn)return!1;if(!ve)return ou(t),ve=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||hd(t.type,t.memoizedProps)),a=!a),a&&Ke&&Pa(t),ou(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ke=c_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ke=c_(t)}else n===27?(n=Ke,Ja(t.type)?(t=Sd,Sd=null,Ke=t):Ke=n):Ke=Mn?Si(t.stateNode.nextSibling):null;return!0}function Tr(){Ke=Mn=null,ve=!1}function If(){var t=za;return t!==null&&(Zn===null?Zn=t:Zn.push.apply(Zn,t),za=null),t}function zo(t){za===null?za=[t]:za.push(t)}var Bf=Ot(null),br=null,ca=null;function Ia(t,n,a){se(Bf,n._currentValue),n._currentValue=a}function fa(t){t._currentValue=Bf.current,Ut(Bf)}function lu(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Ff(t,n,a,s){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=u;for(var O=0;O<n.length;O++)if(b.context===n[O]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),lu(f.return,a,t),s||(_=null);break t}f=b.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(r(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),lu(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),lu(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Ar(t,n,a,s){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(r(387));if(_=_.memoizedProps,_!==null){var b=u.type;ei(u.pendingProps.value,_.value)||(t!==null?t.push(b):t=[b])}}else if(u===je.current){if(_=u.alternate,_===null)throw Error(r(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Hs):t=[Hs])}u=u.return}return t!==null&&Ff(n,t,a,s),n.flags|=262144,t!==null}function uu(t){for(t=t.firstContext;t!==null;){if(!ei(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Rr(t){br=t,ca=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return bg(br,t)}function cu(t,n){return br===null&&Rr(t),bg(t,n)}function bg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ca===null){if(t===null)throw Error(r(308));ca=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ca=ca.next=n;return a}var qS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},YS=o.unstable_scheduleCallback,WS=o.unstable_NormalPriority,fn={$$typeof:ft,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Hf(){return{controller:new qS,data:new Map,refCount:0}}function Po(t){t.refCount--,t.refCount===0&&YS(WS,function(){t.controller.abort()})}function Ag(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Io=null;function jS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Bo=null,Gf=0,Cr=0,gs=null;function ZS(t,n){if(Bo===null){var a=Bo=[];Gf=0,Cr=id(),gs={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Gf++,n.then(Rg,Rg),n}function Rg(){if(--Gf===0&&(Io=null,Bo!==null)){gs!==null&&(gs.status="fulfilled");var t=Bo;Bo=null,Cr=0,gs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function KS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var Cg=xt.S;xt.S=function(t,n){if(x0=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&ZS(t,n),Io!==null)for(var a=Os;a!==null;)Ag(a,Io),a=a.next;if(a=t.types,a!==null){for(var s=Os;s!==null;)Ag(s,a),s=s.next;if(Cr!==0){s=Io,s===null&&(s=Io=[]);for(var u=0;u<a.length;u++){var f=a[u];s.indexOf(f)===-1&&s.push(f)}}}Cg!==null&&Cg(t,n)};var wr=Ot(null);function Vf(){var t=wr.current;return t!==null?t:We.pooledCache}function fu(t,n){n===null?se(wr,wr.current):se(wr,n.pool)}function wg(){var t=Vf();return t===null?null:{parent:fn._currentValue,pool:t}}var vs=Error(r(460)),Xf=Error(r(474)),hu=Error(r(542)),du={then:function(){}};function Dg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Ug(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Fi,Fi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Lg(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Fi,Fi);else{if(t=We,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Lg(t),t}throw Ur=n,vs}}function Dr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ur=a,vs):a}}var Ur=null;function Ng(){if(Ur===null)throw Error(r(459));var t=Ur;return Ur=null,t}function Lg(t){if(t===vs||t===hu)throw Error(r(483))}var _s=null,Fo=0;function pu(t){var n=Fo;return Fo+=1,_s===null&&(_s=[]),Ug(_s,t,n)}function Ba(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function mu(t,n){throw n.$$typeof===G?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Og(t){function n(j,H){if(t){var tt=j.deletions;tt===null?(j.deletions=[H],j.flags|=16):tt.push(H)}}function a(j,H){if(!t)return null;for(;H!==null;)n(j,H),H=H.sibling;return null}function s(j){for(var H=new Map;j!==null;)j.key===null?H.set(j.index,j):H.set(j.key,j),j=j.sibling;return H}function u(j,H){return j=la(j,H),j.index=0,j.sibling=null,j}function f(j,H,tt){return j.index=tt,t?(tt=j.alternate,tt!==null?(tt=tt.index,tt<H?(j.flags|=2,H):tt):(j.flags|=134217730,H)):(j.flags|=1048576,H)}function _(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function b(j,H,tt,mt){return H===null||H.tag!==6?(H=Lf(tt,j.mode,mt),H.return=j,H):(H=u(H,tt),H.return=j,H)}function O(j,H,tt,mt){var Xt=tt.type;return Xt===V?(j=rt(j,H,tt.props.children,mt,tt.key),Ba(j,tt),j):H!==null&&(H.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===Tt&&Dr(Xt)===H.type)?(H=u(H,tt.props),Ba(H,tt),H.return=j,H):(H=au(tt.type,tt.key,tt.props,null,j.mode,mt),Ba(H,tt),H.return=j,H)}function Z(j,H,tt,mt){return H===null||H.tag!==4||H.stateNode.containerInfo!==tt.containerInfo||H.stateNode.implementation!==tt.implementation?(H=Of(tt,j.mode,mt),H.return=j,H):(H=u(H,tt.children||[]),H.return=j,H)}function rt(j,H,tt,mt,Xt){return H===null||H.tag!==7?(H=Er(tt,j.mode,mt,Xt),H.return=j,H):(H=u(H,tt),H.return=j,H)}function vt(j,H,tt){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=Lf(""+H,j.mode,tt),H.return=j,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case w:return tt=au(H.type,H.key,H.props,null,j.mode,tt),Ba(tt,H),tt.return=j,tt;case C:return H=Of(H,j.mode,tt),H.return=j,H;case Tt:return H=Dr(H),vt(j,H,tt)}if(yt(H)||at(H))return H=Er(H,j.mode,tt,null),H.return=j,H;if(typeof H.then=="function")return vt(j,pu(H),tt);if(H.$$typeof===ft)return vt(j,cu(j,H),tt);mu(j,H)}return null}function W(j,H,tt,mt){var Xt=H!==null?H.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Xt!==null?null:b(j,H,""+tt,mt);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case w:return tt.key===Xt?O(j,H,tt,mt):null;case C:return tt.key===Xt?Z(j,H,tt,mt):null;case Tt:return tt=Dr(tt),W(j,H,tt,mt)}if(yt(tt)||at(tt))return Xt!==null?null:rt(j,H,tt,mt,null);if(typeof tt.then=="function")return W(j,H,pu(tt),mt);if(tt.$$typeof===ft)return W(j,H,cu(j,tt),mt);mu(j,tt)}return null}function nt(j,H,tt,mt,Xt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return j=j.get(tt)||null,b(H,j,""+mt,Xt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case w:return j=j.get(mt.key===null?tt:mt.key)||null,O(H,j,mt,Xt);case C:return j=j.get(mt.key===null?tt:mt.key)||null,Z(H,j,mt,Xt);case Tt:return mt=Dr(mt),nt(j,H,tt,mt,Xt)}if(yt(mt)||at(mt))return j=j.get(tt)||null,rt(H,j,mt,Xt,null);if(typeof mt.then=="function")return nt(j,H,tt,pu(mt),Xt);if(mt.$$typeof===ft)return nt(j,H,tt,cu(H,mt),Xt);mu(H,mt)}return null}function Lt(j,H,tt,mt){for(var Xt=null,Re=null,te=H,oe=H=0,pn=null;te!==null&&oe<tt.length;oe++){te.index>oe?(pn=te,te=null):pn=te.sibling;var Ce=W(j,te,tt[oe],mt);if(Ce===null){te===null&&(te=pn);break}t&&te&&Ce.alternate===null&&n(j,te),H=f(Ce,H,oe),Re===null?Xt=Ce:Re.sibling=Ce,Re=Ce,te=pn}if(oe===tt.length)return a(j,te),ve&&ua(j,oe),Xt;if(te===null){for(;oe<tt.length;oe++)te=vt(j,tt[oe],mt),te!==null&&(H=f(te,H,oe),Re===null?Xt=te:Re.sibling=te,Re=te);return ve&&ua(j,oe),Xt}for(te=s(te);oe<tt.length;oe++)pn=nt(te,j,oe,tt[oe],mt),pn!==null&&(t&&(Ce=pn.alternate,Ce!==null&&te.delete(Ce.key===null?oe:Ce.key)),H=f(pn,H,oe),Re===null?Xt=pn:Re.sibling=pn,Re=pn);return t&&te.forEach(function(ir){return n(j,ir)}),ve&&ua(j,oe),Xt}function jt(j,H,tt,mt){if(tt==null)throw Error(r(151));for(var Xt=null,Re=null,te=H,oe=H=0,pn=null,Ce=tt.next();te!==null&&!Ce.done;oe++,Ce=tt.next()){te.index>oe?(pn=te,te=null):pn=te.sibling;var ir=W(j,te,Ce.value,mt);if(ir===null){te===null&&(te=pn);break}t&&te&&ir.alternate===null&&n(j,te),H=f(ir,H,oe),Re===null?Xt=ir:Re.sibling=ir,Re=ir,te=pn}if(Ce.done)return a(j,te),ve&&ua(j,oe),Xt;if(te===null){for(;!Ce.done;oe++,Ce=tt.next())Ce=vt(j,Ce.value,mt),Ce!==null&&(H=f(Ce,H,oe),Re===null?Xt=Ce:Re.sibling=Ce,Re=Ce);return ve&&ua(j,oe),Xt}for(te=s(te);!Ce.done;oe++,Ce=tt.next())Ce=nt(te,j,oe,Ce.value,mt),Ce!==null&&(t&&(pn=Ce.alternate,pn!==null&&te.delete(pn.key===null?oe:pn.key)),H=f(Ce,H,oe),Re===null?Xt=Ce:Re.sibling=Ce,Re=Ce);return t&&te.forEach(function(DE){return n(j,DE)}),ve&&ua(j,oe),Xt}function de(j,H,tt,mt){if(typeof tt=="object"&&tt!==null&&tt.type===V&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case w:t:{for(var Xt=tt.key;H!==null;){if(H.key===Xt){if(Xt=tt.type,Xt===V){if(H.tag===7){a(j,H.sibling),mt=u(H,tt.props.children),Ba(mt,tt),mt.return=j,j=mt;break t}}else if(H.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===Tt&&Dr(Xt)===H.type){a(j,H.sibling),mt=u(H,tt.props),Ba(mt,tt),mt.return=j,j=mt;break t}a(j,H);break}else n(j,H);H=H.sibling}tt.type===V?(mt=Er(tt.props.children,j.mode,mt,tt.key),Ba(mt,tt),mt.return=j,j=mt):(mt=au(tt.type,tt.key,tt.props,null,j.mode,mt),Ba(mt,tt),mt.return=j,j=mt)}return _(j);case C:t:{for(Xt=tt.key;H!==null;){if(H.key===Xt)if(H.tag===4&&H.stateNode.containerInfo===tt.containerInfo&&H.stateNode.implementation===tt.implementation){a(j,H.sibling),mt=u(H,tt.children||[]),mt.return=j,j=mt;break t}else{a(j,H);break}else n(j,H);H=H.sibling}mt=Of(tt,j.mode,mt),mt.return=j,j=mt}return _(j);case Tt:return tt=Dr(tt),de(j,H,tt,mt)}if(yt(tt))return Lt(j,H,tt,mt);if(at(tt)){if(Xt=at(tt),typeof Xt!="function")throw Error(r(150));return tt=Xt.call(tt),jt(j,H,tt,mt)}if(typeof tt.then=="function")return de(j,H,pu(tt),mt);if(tt.$$typeof===ft)return de(j,H,cu(j,tt),mt);mu(j,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,H!==null&&H.tag===6?(a(j,H.sibling),mt=u(H,tt),mt.return=j,j=mt):(a(j,H),mt=Lf(tt,j.mode,mt),mt.return=j,j=mt),_(j)):a(j,H)}return function(j,H,tt,mt){try{Fo=0;var Xt=de(j,H,tt,mt);return _s=null,Xt}catch(te){if(te===vs||te===hu)throw te;var Re=Yn(29,te,null,j.mode);return Re.lanes=mt,Re.return=j,Re}}}var Nr=Og(!0),zg=Og(!1),Fa=!1;function kf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function qf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ha(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ga(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(ze&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=iu(t),_g(t,null,a),n}return nu(t,s,n,a),iu(t)}function Ho(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Q(t,a)}}function Yf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Wf=!1;function Go(){if(Wf){var t=gs;if(t!==null)throw t}}function Vo(t,n,a,s){Wf=!1;var u=t.updateQueue;Fa=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var O=b,Z=O.next;O.next=null,_===null?f=Z:_.next=Z,_=O;var rt=t.alternate;rt!==null&&(rt=rt.updateQueue,b=rt.lastBaseUpdate,b!==_&&(b===null?rt.firstBaseUpdate=Z:b.next=Z,rt.lastBaseUpdate=O))}if(f!==null){var vt=u.baseState;_=0,rt=Z=O=null,b=f;do{var W=b.lane&-536870913,nt=W!==b.lane;if(nt?(Ae&W)===W:(s&W)===W){W!==0&&W===Cr&&(Wf=!0),rt!==null&&(rt=rt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Lt=t,jt=b;W=n;var de=a;switch(jt.tag){case 1:if(Lt=jt.payload,typeof Lt=="function"){vt=Lt.call(de,vt,W);break t}vt=Lt;break t;case 3:Lt.flags=Lt.flags&-65537|128;case 0:if(Lt=jt.payload,W=typeof Lt=="function"?Lt.call(de,vt,W):Lt,W==null)break t;vt=I({},vt,W);break t;case 2:Fa=!0}}W=b.callback,W!==null&&(t.flags|=64,nt&&(t.flags|=8192),nt=u.callbacks,nt===null?u.callbacks=[W]:nt.push(W))}else nt={lane:W,tag:b.tag,payload:b.payload,callback:b.callback,next:null},rt===null?(Z=rt=nt,O=vt):rt=rt.next=nt,_|=W;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;nt=b,b=nt.next,nt.next=null,u.lastBaseUpdate=nt,u.shared.pending=null}}while(!0);rt===null&&(O=vt),u.baseState=O,u.firstBaseUpdate=Z,u.lastBaseUpdate=rt,f===null&&(u.shared.lanes=0),ja|=_,t.lanes=_,t.memoizedState=vt}}function Pg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Ig(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Pg(a[t],n)}var Va=Ot(null),gu=Ot(0);function Bg(t,n){t=ga,se(gu,t),se(Va,n),ga=t|n.baseLanes}function jf(){se(gu,ga),se(Va,Va.current)}function Zf(){ga=gu.current,Ut(Va),Ut(gu)}var Cn=Ot(null),Pn=null;function Xa(t){var n=t.alternate;se(wn,wn.current&1),se(Cn,t),Pn===null&&(n===null||Va.current!==null||n.memoizedState!==null)&&(Pn=t)}function Kf(t){se(wn,wn.current),se(Cn,t),Pn===null&&(Pn=t)}function Fg(t){t.tag===22?(se(wn,wn.current),se(Cn,t),Pn===null&&(Pn=t)):ka()}function ka(){se(wn,wn.current),se(Cn,Cn.current)}function ni(t){Ut(Cn),Pn===t&&(Pn=null),Ut(wn)}var wn=Ot(0);function Xo(t,n){se(Cn,Cn.current),se(wn,n)}function Qf(t){Ut(wn),Ut(Cn),Pn===t&&(Pn=null)}function vu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||yd(a)||xd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ha=0,he=null,Xe=null,hn=null,_u=!1,ys=!1,Lr=!1,yu=0,ko=0,xs=null,QS=0;function an(){throw Error(r(321))}function Jf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ei(t[a],n[a]))return!1;return!0}function $f(t,n,a,s,u,f){return ha=f,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,xt.H=t===null||t.memoizedState===null?Mv:Ev,Lr=!1,f=a(s,u),Lr=!1,ys&&(f=Gg(n,a,s,u)),Hg(t),f}function Hg(t){xt.H=Au;var n=Xe!==null&&Xe.next!==null;if(ha=0,hn=Xe=he=null,_u=!1,ko=0,xs=null,n)throw Error(r(300));t===null||dn||(t=t.dependencies,t!==null&&uu(t)&&(dn=!0))}function Gg(t,n,a,s){he=t;var u=0;do{if(ys&&(xs=null),ko=0,ys=!1,25<=u)throw Error(r(301));if(u+=1,hn=Xe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}xt.H=rM,f=n(a,s)}while(ys);return f}function JS(){var t=xt.H,n=t.useState()[0];return n=typeof n.then=="function"?qo(n):n,t=t.useState()[0],(Xe!==null?Xe.memoizedState:null)!==t&&(he.flags|=1024),n}function th(){var t=yu!==0;return yu=0,t}function eh(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function nh(t){if(_u){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}_u=!1}ha=0,hn=Xe=he=null,ys=!1,ko=yu=0,xs=null}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?he.memoizedState=hn=t:hn=hn.next=t,hn}function ln(){if(Xe===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=Xe.next;var n=hn===null?he.memoizedState:hn.next;if(n!==null)hn=n,Xe=t;else{if(t===null)throw he.alternate===null?Error(r(467)):Error(r(310));Xe=t,t={memoizedState:Xe.memoizedState,baseState:Xe.baseState,baseQueue:Xe.baseQueue,queue:Xe.queue,next:null},hn===null?he.memoizedState=hn=t:hn=hn.next=t}return hn}function xu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function qo(t){var n=ko;return ko+=1,xs===null&&(xs=[]),t=Ug(xs,t,n),n=he,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,xt.H=n===null||n.memoizedState===null?Mv:Ev),t}function Su(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return qo(t);if(t.$$typeof===dt)return;if(t.$$typeof===ft)return Rn(t)}throw Error(r(438,String(t)))}function ih(t){var n=null,a=he.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=he.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=xu(),he.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=Se;return n.index++,a}function da(t,n){return typeof n=="function"?n(t):n}function Mu(t){var n=ln();return ah(n,Xe,t)}function ah(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=t.baseQueue,f=s.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,s.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var b=_=null,O=null,Z=n,rt=!1;do{var vt=Z.lane&-536870913;if(vt!==Z.lane?(Ae&vt)===vt:(ha&vt)===vt){var W=Z.revertLane;if(W===0)O!==null&&(O=O.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),vt===Cr&&(rt=!0);else if((ha&W)===W){Z=Z.next,W===Cr&&(rt=!0);continue}else vt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},O===null?(b=O=vt,_=f):O=O.next=vt,he.lanes|=W,ja|=W;vt=Z.action,Lr&&a(f,vt),f=Z.hasEagerState?Z.eagerState:a(f,vt)}else W={lane:vt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},O===null?(b=O=W,_=f):O=O.next=W,he.lanes|=vt,ja|=vt;Z=Z.next}while(Z!==null&&Z!==n);if(O===null?_=f:O.next=b,!ei(f,t.memoizedState)&&(dn=!0,rt&&(a=gs,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=O,s.lastRenderedState=f}return u===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function rh(t){var n=ln(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=t(f,_.action),_=_.next;while(_!==u);ei(f,n.memoizedState)||(dn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function Vg(t,n,a){var s=he,u=ln(),f=ve;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var _=!ei((Xe||u).memoizedState,a);if(_&&(u.memoizedState=a,dn=!0),u=u.queue,lh(qg.bind(null,s,u,t),[t]),t=u.getSnapshot!==n||_||hn!==null&&(hn.memoizedState.tag&1)!==0,Ss(t?9:8,{destroy:void 0},kg.bind(null,s,u,a,n),null),t){if(s.flags|=2048,We===null)throw Error(r(349));f||(ha&127)!==0||Xg(s,n,a)}return a}function Xg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=he.updateQueue,n===null?(n=xu(),he.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function kg(t,n,a,s){n.value=a,n.getSnapshot=s,Yg(n)&&Wg(t)}function qg(t,n,a){return a(function(){Yg(n)&&Wg(t)})}function Yg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ei(t,a)}catch{return!0}}function Wg(t){var n=Mr(t,2);n!==null&&Kn(n,t,2)}function sh(t){var n=Gn();if(typeof t=="function"){var a=t;if(t=a(),Lr){vn(!0);try{a()}finally{vn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:t},n}function jg(t,n,a,s){return t.baseState=a,ah(t,Xe,typeof s=="function"?s:da)}function $S(t,n,a,s,u){if(bu(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};xt.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,Zg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Zg(t,n){var a=n.action,s=n.payload,u=t.state;if(n.isTransition){var f=xt.T,_={};_.types=f!==null?f.types:null,xt.T=_;try{var b=a(u,s),O=xt.S;O!==null&&O(_,b),Kg(t,n,b)}catch(Z){oh(t,n,Z)}finally{f!==null&&_.types!==null&&(f.types=_.types),xt.T=f}}else try{f=a(u,s),Kg(t,n,f)}catch(Z){oh(t,n,Z)}}function Kg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){Qg(t,n,s)},function(s){return oh(t,n,s)}):Qg(t,n,a)}function Qg(t,n,a){n.status="fulfilled",n.value=a,Jg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Zg(t,a)))}function oh(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Jg(n),n=n.next;while(n!==s)}t.action=null}function Jg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function $g(t,n){return n}function tv(t,n){if(ve){var a=We.formState;if(a!==null){t:{var s=he;if(ve){if(Ke){e:{for(var u=Ke,f=yi;u.nodeType!==8;){if(!f){u=null;break e}if(u=Si(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ke=Si(u.nextSibling),s=u.data==="F!";break t}}Pa(s)}s=!1}s&&(n=a[0])}}return a=Gn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$g,lastRenderedState:n},a.queue=s,a=yv.bind(null,he,s),s.dispatch=a,s=sh(!1),f=dh.bind(null,he,!1,s.queue),s=Gn(),u={state:n,dispatch:null,action:t,pending:null},s.queue=u,a=$S.bind(null,he,u,f,a),u.dispatch=a,s.memoizedState=t,[n,a,!1]}function ev(t){var n=ln();return nv(n,Xe,t)}function nv(t,n,a){if(n=ah(t,n,$g)[0],t=Mu(da)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=qo(n)}catch(_){throw _===vs?hu:_}else s=n;n=ln();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(he.flags|=2048,Ss(9,{destroy:void 0},tM.bind(null,u,a),null)),[s,f,t]}function tM(t,n){t.action=n}function iv(t){var n=ln(),a=Xe;if(a!==null)return nv(n,a,t);ln(),n=n.memoizedState,a=ln();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Ss(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=he.updateQueue,n===null&&(n=xu(),he.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function av(){return ln().memoizedState}function Eu(t,n,a,s){var u=Gn();he.flags|=t,u.memoizedState=Ss(1|n,{destroy:void 0},a,s===void 0?null:s)}function Tu(t,n,a,s){var u=ln();s=s===void 0?null:s;var f=u.memoizedState.inst;Xe!==null&&s!==null&&Jf(s,Xe.memoizedState.deps)?u.memoizedState=Ss(n,f,a,s):(he.flags|=t,u.memoizedState=Ss(1|n,f,a,s))}function rv(t,n){Eu(8390656,8,t,n)}function lh(t,n){Tu(2048,8,t,n)}function eM(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=xu(),he.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function sv(t){var n=ln().memoizedState;return eM({ref:n,nextImpl:t}),function(){if((ze&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function ov(t,n){return Tu(4,2,t,n)}function lv(t,n){return Tu(4,4,t,n)}function uv(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function cv(t,n,a){a=a!=null?a.concat([t]):null,Tu(4,4,uv.bind(null,n,t),a)}function uh(){}function fv(t,n){var a=ln();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Jf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function hv(t,n){var a=ln();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Jf(n,s[1]))return s[0];if(s=t(),Lr){vn(!0);try{t()}finally{vn(!1)}}return a.memoizedState=[s,n],s}function ch(t,n,a){return a===void 0||(ha&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=M0(),he.lanes|=t,ja|=t,a)}function dv(t,n,a,s){return ei(a,n)?a:Va.current!==null?(t=ch(t,a,s),ei(t,n)||(dn=!0),t):(ha&106)===0||(ha&1073741824)!==0&&(Ae&261930)===0?(dn=!0,t.memoizedState=a):(t=M0(),he.lanes|=t,ja|=t,n)}function pv(t,n,a,s,u){var f=zt.p;zt.p=f!==0&&8>f?f:8;var _=xt.T,b={};b.types=_!==null?_.types:null,xt.T=b,dh(t,!1,n,a);try{var O=u(),Z=xt.S;if(Z!==null&&Z(b,O),O!==null&&typeof O=="object"&&typeof O.then=="function"){var rt=KS(O,s);Yo(t,n,rt,si(t))}else Yo(t,n,s,si(t))}catch(vt){Yo(t,n,{then:function(){},status:"rejected",reason:vt},si())}finally{zt.p=f,_!==null&&b.types!==null&&(_.types=b.types),xt.T=_}}function nM(){}function fh(t,n,a,s){if(t.tag!==5)throw Error(r(476));var u=mv(t).queue;pv(t,u,n,z,a===null?nM:function(){return gv(t),a(s)})}function mv(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:z,baseState:z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:z},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function gv(t){var n=mv(t);n.next===null&&(n=t.alternate.memoizedState),Yo(t,n.next.queue,{},si())}function hh(){return Rn(Hs)}function vv(){return ln().memoizedState}function _v(){return ln().memoizedState}function iM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=si();t=Ha(a);var s=Ga(n,t,a);s!==null&&(Kn(s,n,a),Ho(s,n,a)),n={cache:Hf()},t.payload=n;return}n=n.return}}function aM(t,n,a){var s=si();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},bu(t)?xv(n,a):(a=Uf(t,n,a,s),a!==null&&(Kn(a,t,s),Sv(a,n,s)))}function yv(t,n,a){var s=si();Yo(t,n,a,s)}function Yo(t,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(bu(t))xv(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,b=f(_,a);if(u.hasEagerState=!0,u.eagerState=b,ei(b,_))return nu(t,n,u,0),We===null&&eu(),!1}catch{}if(a=Uf(t,n,u,s),a!==null)return Kn(a,t,s),Sv(a,n,s),!0}return!1}function dh(t,n,a,s){if(s={lane:2,revertLane:id(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},bu(t)){if(n)throw Error(r(479))}else n=Uf(t,a,s,2),n!==null&&Kn(n,t,2)}function bu(t){var n=t.alternate;return t===he||n!==null&&n===he}function xv(t,n){ys=_u=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Sv(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Q(t,a)}}var Au={readContext:Rn,use:Su,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},Mv={readContext:Rn,use:Su,useCallback:function(t,n){return Gn().memoizedState=[t,n===void 0?null:n],t},useContext:Rn,useEffect:rv,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Eu(4194308,4,uv.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Eu(4194308,4,t,n)},useInsertionEffect:function(t,n){Eu(4,2,t,n)},useMemo:function(t,n){var a=Gn();n=n===void 0?null:n;var s=t();if(Lr){vn(!0);try{t()}finally{vn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Gn();if(a!==void 0){var u=a(n);if(Lr){vn(!0);try{a(n)}finally{vn(!1)}}}else u=n;return s.memoizedState=s.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},s.queue=t,t=t.dispatch=aM.bind(null,he,t),[s.memoizedState,t]},useRef:function(t){var n=Gn();return t={current:t},n.memoizedState=t},useState:function(t){t=sh(t);var n=t.queue,a=yv.bind(null,he,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:uh,useDeferredValue:function(t,n){var a=Gn();return ch(a,t,n)},useTransition:function(){var t=sh(!1);return t=pv.bind(null,he,t.queue,!0,!1),Gn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=he,u=Gn();if(ve){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),We===null)throw Error(r(349));(Ae&127)!==0||Xg(s,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,rv(qg.bind(null,s,f,t),[t]),s.flags|=2048,Ss(9,{destroy:void 0},kg.bind(null,s,f,a,n),null),a},useId:function(){var t=Gn(),n=We.identifierPrefix;if(ve){var a=Gi,s=Hi;a=(s&~(1<<32-On(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=yu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=QS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:hh,useFormState:tv,useActionState:tv,useOptimistic:function(t){var n=Gn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=dh.bind(null,he,!0,a),a.dispatch=n,[t,n]},useMemoCache:ih,useCacheRefresh:function(){return Gn().memoizedState=iM.bind(null,he)},useEffectEvent:function(t){var n=Gn(),a={impl:t};return n.memoizedState=a,function(){if((ze&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Ev={readContext:Rn,use:Su,useCallback:fv,useContext:Rn,useEffect:lh,useImperativeHandle:cv,useInsertionEffect:ov,useLayoutEffect:lv,useMemo:hv,useReducer:Mu,useRef:av,useState:function(){return Mu(da)},useDebugValue:uh,useDeferredValue:function(t,n){var a=ln();return dv(a,Xe.memoizedState,t,n)},useTransition:function(){var t=Mu(da)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:qo(t),n]},useSyncExternalStore:Vg,useId:vv,useHostTransitionStatus:hh,useFormState:ev,useActionState:ev,useOptimistic:function(t,n){var a=ln();return jg(a,Xe,t,n)},useMemoCache:ih,useCacheRefresh:_v,useEffectEvent:sv},rM={readContext:Rn,use:Su,useCallback:fv,useContext:Rn,useEffect:lh,useImperativeHandle:cv,useInsertionEffect:ov,useLayoutEffect:lv,useMemo:hv,useReducer:rh,useRef:av,useState:function(){return rh(da)},useDebugValue:uh,useDeferredValue:function(t,n){var a=ln();return Xe===null?ch(a,t,n):dv(a,Xe.memoizedState,t,n)},useTransition:function(){var t=rh(da)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:qo(t),n]},useSyncExternalStore:Vg,useId:vv,useHostTransitionStatus:hh,useFormState:iv,useActionState:iv,useOptimistic:function(t,n){var a=ln();return Xe!==null?jg(a,Xe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:ih,useCacheRefresh:_v,useEffectEvent:sv};function ph(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:I({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var mh={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=si(),u=Ha(s);u.payload=n,a!=null&&(u.callback=a),n=Ga(t,u,s),n!==null&&(Kn(n,t,s),Ho(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=si(),u=Ha(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ga(t,u,s),n!==null&&(Kn(n,t,s),Ho(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=si(),s=Ha(a);s.tag=2,n!=null&&(s.callback=n),n=Ga(t,s,a),n!==null&&(Kn(n,t,a),Ho(n,t,a))}};function Tv(t,n,a,s,u,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,f,_):n.prototype&&n.prototype.isPureReactComponent?!No(a,s)||!No(u,f):!0}function bv(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&mh.enqueueReplaceState(n,n.state,null)}function Or(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=I({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function Av(t){tu(t)}function Rv(t){console.error(t)}function Cv(t){tu(t)}function Ru(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function wv(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function gh(t,n,a){return a=Ha(a),a.tag=3,a.payload={element:null},a.callback=function(){Ru(t,n)},a}function Dv(t){return t=Ha(t),t.tag=3,t}function Uv(t,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=s.value;t.payload=function(){return u(f)},t.callback=function(){wv(n,a,s)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){wv(n,a,s),typeof u!="function"&&(Za===null?Za=new Set([this]):Za.add(this));var b=s.stack;this.componentDidCatch(s.value,{componentStack:b!==null?b:""})})}function sM(t,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Ar(n,a,u,!0),a=Cn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Pn===null?ju():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===du?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),td(t,s,u)),!1;case 22:return a.flags|=65536,s===du?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),td(t,s,u)),!1}throw Error(r(435,a.tag))}return td(t,s,u),ju(),!1}if(ve)return n=Cn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==Pf&&(t=Error(r(422),{cause:s}),zo(gi(t,a)))):(s!==Pf&&(n=Error(r(423),{cause:s}),zo(gi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,s=gi(s,a),u=gh(t.stateNode,s,u),Yf(t,u),rn!==4&&(rn=2)),!1;var f=Error(r(520),{cause:s});if(f=gi(f,a),tl===null?tl=[f]:tl.push(f),rn!==4&&(rn=2),n===null)return!0;s=gi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=gh(a.stateNode,s,t),Yf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Za===null||!Za.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Dv(u),Uv(u,t,a,s),Yf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var vh=Error(r(461)),dn=!1;function yn(t,n,a,s){n.child=t===null?zg(n,null,a,s):Nr(n,t.child,a,s)}function Nv(t,n,a,s,u){a=a.render;var f=n.ref;if("ref"in s){var _={};for(var b in s)b!=="ref"&&(_[b]=s[b])}else _=s;return Rr(n),s=$f(t,n,a,_,f,u),b=th(),t!==null&&!dn?(eh(t,n,u),pa(t,n,u)):(ve&&b&&su(n),n.flags|=1,yn(t,n,s,u),n.child)}function Lv(t,n,a,s,u){if(t===null){var f=a.type;return typeof f=="function"&&!Nf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Ov(t,n,f,s,u)):(t=au(a.type,null,s,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!bh(t,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:No,a(_,s)&&t.ref===n.ref)return pa(t,n,u)}return n.flags|=1,t=la(f,s),t.ref=n.ref,t.return=n,n.child=t}function Ov(t,n,a,s,u){if(t!==null){var f=t.memoizedProps;if(No(f,s)&&t.ref===n.ref)if(dn=!1,n.pendingProps=s=f,bh(t,u))(t.flags&131072)!==0&&(dn=!0);else return n.lanes=t.lanes,pa(t,n,u)}return _h(t,n,a,s,u)}function zv(t,n,a,s){var u=s.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(s=n.child=t.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~f}else s=0,n.child=null;return Pv(t,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&fu(n,f!==null?f.cachePool:null),f!==null?Bg(n,f):jf(),Fg(n);else return s=n.lanes=536870912,Pv(t,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(fu(n,f.cachePool),Bg(n,f),ka(),n.memoizedState=null):(t!==null&&fu(n,null),jf(),ka());return yn(t,n,u,a),n.child}function Wo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Pv(t,n,a,s,u){var f=Vf();return f=f===null?null:{parent:fn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&fu(n,null),jf(),Fg(n),t!==null&&Ar(t,n,s,!0),n.childLanes=u,null}function Cu(t,n){return n=wu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Iv(t,n,a){return Nr(n,t.child,null,a),t=Cu(n,n.pendingProps),t.flags|=2,ni(n),n.memoizedState=null,t}function oM(t,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ve){if(s.mode==="hidden")return t=Cu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Wo(null,t);if(Kf(n),(t=Ke)?(t=u_(t,yi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=xg(t),a.return=n,n.child=a,Mn=n,Ke=null)):t=null,t===null)throw Pa(n);return n.lanes=536870912,null}return Cu(n,s)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(Kf(n),u)if(n.flags&256)n.flags&=-257,n=Iv(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(dn||Ar(t,n,a,!1),u=(a&t.childLanes)!==0,dn||u){if(Va.current===null){if(s=We,s!==null&&(_=ot(s,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Mr(t,_),Kn(s,t,_),vh;ju()}n=Iv(t,n,a)}else t=f.treeContext,Ke=Si(_.nextSibling),Mn=n,ve=!0,za=null,yi=!1,t!==null&&Eg(n,t),n=Cu(n,s),n.flags|=134221824;return n}return t=la(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ms(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function _h(t,n,a,s,u){return Rr(n),a=$f(t,n,a,s,void 0,u),s=th(),t!==null&&!dn?(eh(t,n,u),pa(t,n,u)):(ve&&s&&su(n),n.flags|=1,yn(t,n,a,u),n.child)}function Bv(t,n,a,s,u,f){return Rr(n),n.updateQueue=null,a=Gg(n,s,a,u),Hg(t),s=th(),t!==null&&!dn?(eh(t,n,f),pa(t,n,f)):(ve&&s&&su(n),n.flags|=1,yn(t,n,a,f),n.child)}function Fv(t,n,a,s,u){if(Rr(n),n.stateNode===null){var f=hs,_=a.contextType;typeof _=="object"&&_!==null&&(f=Rn(_)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=mh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},kf(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?Rn(_):hs,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(ph(n,a,_,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&mh.enqueueReplaceState(f,f.state,null),Vo(n,s,f,u),Go(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){f=n.stateNode;var b=n.memoizedProps,O=Or(a,b);f.props=O;var Z=f.context,rt=a.contextType;_=hs,typeof rt=="object"&&rt!==null&&(_=Rn(rt));var vt=a.getDerivedStateFromProps;rt=typeof vt=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,rt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||Z!==_)&&bv(n,f,s,_),Fa=!1;var W=n.memoizedState;f.state=W,Vo(n,s,f,u),Go(),Z=n.memoizedState,b||W!==Z||Fa?(typeof vt=="function"&&(ph(n,a,vt,s),Z=n.memoizedState),(O=Fa||Tv(n,a,O,s,W,Z,_))?(rt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Z),f.props=s,f.state=Z,f.context=_,s=O):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,qf(t,n),_=n.memoizedProps,rt=Or(a,_),f.props=rt,vt=n.pendingProps,W=f.context,Z=a.contextType,O=hs,typeof Z=="object"&&Z!==null&&(O=Rn(Z)),b=a.getDerivedStateFromProps,(Z=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==vt||W!==O)&&bv(n,f,s,O),Fa=!1,W=n.memoizedState,f.state=W,Vo(n,s,f,u),Go();var nt=n.memoizedState;_!==vt||W!==nt||Fa||t!==null&&t.dependencies!==null&&uu(t.dependencies)?(typeof b=="function"&&(ph(n,a,b,s),nt=n.memoizedState),(rt=Fa||Tv(n,a,rt,s,W,nt,O)||t!==null&&t.dependencies!==null&&uu(t.dependencies))?(Z||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,nt,O),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,nt,O)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=nt),f.props=s,f.state=nt,f.context=O,s=rt):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),s=!1)}return f=s,Ms(t,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&s?(n.child=Nr(n,t.child,null,u),n.child=Nr(n,null,a,u)):yn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=pa(t,n,u),t}function Hv(t,n,a,s){return Tr(),n.flags|=256,yn(t,n,a,s),n.child}var yh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function xh(t){return{baseLanes:t,cachePool:wg()}}function Sh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ri),t}function Gv(t,n,a){var s=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(wn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(ve){if(u?Xa(n):ka(),(t=Ke)?(t=u_(t,yi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=xg(t),a.return=n,n.child=a,Mn=n,Ke=null)):t=null,t===null)throw Pa(n);return xd(t)?n.lanes=32:n.lanes=536870912,null}return f=s.children,s=s.fallback,u?(ka(),u=n.mode,f=wu({mode:"hidden",children:f},u),s=Er(s,u,a,null),f.return=n,s.return=n,f.sibling=s,n.child=f,s=n.child,s.memoizedState=xh(a),s.childLanes=Sh(t,_,a),n.memoizedState=yh,Wo(null,s)):(Xa(n),Mh(n,f))}var b=t.memoizedState;if(b!==null){var O=b.dehydrated;if(O!==null)return lM(t,n,f,_,s,O,b,a)}return u?(ka(),u=s.fallback,f=n.mode,b=t.child,O=b.sibling,s=la(b,{mode:"hidden",children:s.children}),s.subtreeFlags=b.subtreeFlags&1206910976,O!==null?u=la(O,u):(u=Er(u,f,a,null),u.flags|=2),u.return=n,s.return=n,s.sibling=u,n.child=s,Wo(null,s),s=n.child,u=t.child.memoizedState,u===null?u=xh(a):(f=u.cachePool,f!==null?(b=fn._currentValue,f=f.parent!==b?{parent:b,pool:b}:f):f=wg(),u={baseLanes:u.baseLanes|a,cachePool:f}),s.memoizedState=u,s.childLanes=Sh(t,_,a),n.memoizedState=yh,Wo(t.child,s)):(Xa(n),a=t.child,t=a.sibling,a=la(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function Mh(t,n){return n=wu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function wu(t,n){return t=Yn(22,t,null,n),t.lanes=0,t}function Du(t,n,a){return Nr(n,t.child,null,a),t=Mh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function lM(t,n,a,s,u,f,_,b){if(a)return n.flags&256?(Xa(n),n.flags&=-257,Du(t,n,b)):n.memoizedState!==null?(ka(),n.child=t.child,n.flags|=128,null):(ka(),f=u.fallback,_=n.mode,u=wu({mode:"visible",children:u.children},_),f=Er(f,_,b,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Nr(n,t.child,null,b),u=n.child,u.memoizedState=xh(b),u.childLanes=Sh(t,s,b),n.memoizedState=yh,Wo(null,u));if(Xa(n),xd(f)){if(s=f.nextSibling&&f.nextSibling.dataset,s)var O=s.dgst;return s=O,s!==""&&(u=Error(r(419)),u.stack="",u.digest=s,zo({value:u,source:null,stack:null})),Du(t,n,b)}if(dn||Ar(t,n,b,!1),s=(b&t.childLanes)!==0,dn||s){if(Va.current!==null)return Du(t,n,b);if(s=We,s!==null&&(u=ot(s,b),u!==0&&u!==_.retryLane))throw _.retryLane=u,Mr(t,u),Kn(s,t,u),vh;return yd(f)||ju(),Du(t,n,b)}return yd(f)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Ke=Si(f.nextSibling),Mn=n,ve=!0,za=null,yi=!1,t!==null&&Eg(n,t),n=Mh(n,u.children),n.flags|=134221824,n)}function Vv(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),lu(t.return,n,a)}function Xv(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&vu(a)===null&&(n=t),t=t.sibling}return n}function Uu(t,n,a,s,u,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=s,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function Eh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Th(t,n,a){var s=n.pendingProps,u=s.revealOrder,f=s.tail;s=s.children;var _=wn.current;if(n.flags&128)return Xo(n,_),null;var b=(_&2)!==0;if(b?(_=_&1|2,n.flags|=128):_&=1,Xo(n,_),u==="backwards"&&t!==null?(Eh(t),yn(t,n,s,a),Eh(t)):yn(t,n,s,a),s=ve?Oo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Vv(t,a,n);else if(t.tag===19)Vv(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=Xv(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Eh(n)),Uu(n,!0,u,null,f,s);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&vu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Uu(n,!0,a,null,f,s);break;case"together":Uu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=Xv(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Uu(n,!1,u,a,f,s)}return n.child}function kv(t,n,a){var s=n.pendingProps;return Ia(n,n.type,s.value),yn(t,n,s.children,a),n.child}function pa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ja|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ar(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=la(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=la(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function bh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&uu(t)))}function uM(t,n,a){switch(n.tag){case 3:U(n,n.stateNode.containerInfo),Ia(n,fn,t.memoizedState.cache),Tr();break;case 27:case 5:it(n);break;case 4:U(n,n.stateNode.containerInfo);break;case 10:Ia(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Kf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Xa(n),n.flags|=128,null;s=Ar(t,n,a,!1);var u=n.child.childLanes;return s||(a&u)!==0?Gv(t,n,a):(Xa(n),t=pa(t,n,a),t!==null?t.sibling:null)}Xa(n);break;case 19:if(n.flags&128)return Th(t,n,a);if(u=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Ar(t,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return Th(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Xo(n,wn.current),s)break;return null;case 22:return n.lanes=0,zv(t,n,a,n.pendingProps);case 24:Ia(n,fn,t.memoizedState.cache)}return pa(t,n,a)}function qv(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)dn=!0;else{if(!bh(t,a)&&(n.flags&128)===0)return dn=!1,uM(t,n,a);dn=(t.flags&131072)!==0}else dn=!1,ve&&(n.flags&1048576)!==0&&Mg(n,Oo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Dr(n.elementType),n.type=t,typeof t=="function")Nf(t)?(s=Or(t,s),n.tag=1,n=Fv(null,n,t,s,a)):(n.tag=0,n=_h(null,n,t,s,a));else{if(t!=null){var u=t.$$typeof;if(u===k){n.tag=11,n=Nv(null,n,t,s,a);break t}else if(u===Mt){n.tag=14,n=Lv(null,n,t,s,a);break t}else if(u===ft){n.tag=10,n.type=t,n=kv(null,n,a);break t}}throw n=_t(t)||t,Error(r(306,n,""))}}return n;case 0:return _h(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=Or(s,n.pendingProps),Fv(t,n,s,u,a);case 3:t:{if(U(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;u=f.element,qf(t,n),Vo(n,s,null,a);var _=n.memoizedState;if(s=_.cache,Ia(n,fn,s),s!==f.cache&&Ff(n,[fn],a,!0),Go(),s=_.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Hv(t,n,s,a);break t}else if(s!==u){u=gi(Error(r(424)),n),zo(u),n=Hv(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ke=Si(t.firstChild),Mn=n,ve=!0,za=null,yi=!0,a=zg(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Tr(),s===u){n=pa(t,n,a);break t}yn(t,n,s,a)}n=n.child}return n;case 26:return Ms(t,n),t===null?(a=g_(n.type,null,n.pendingProps,null))?n.memoizedState=a:ve||(n.stateNode=Z0(n.type,n.pendingProps,Ye.current,n)):n.memoizedState=g_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return it(n),t===null&&ve&&(s=n.stateNode=h_(n.type,n.pendingProps,Ye.current),Mn=n,yi=!0,u=Ke,Ja(n.type)?(Sd=u,Ke=Si(s.firstChild)):Ke=u),yn(t,n,n.pendingProps.children,a),Ms(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ve&&((u=s=Ke)&&(s=iE(s,n.type,n.pendingProps,yi),s!==null?(n.stateNode=s,Mn=n,Ke=Si(s.firstChild),yi=!1,u=!0):u=!1),u||Pa(n)),it(n),u=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,s=f.children,hd(u,f)?s=null:_!==null&&hd(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=$f(t,n,JS,null,null,a),Hs._currentValue=u),Ms(t,n),yn(t,n,s,a),n.child;case 6:return t===null&&ve&&((t=a=Ke)&&(a=aE(a,n.pendingProps,yi),a!==null?(n.stateNode=a,Mn=n,Ke=null,t=!0):t=!1),t||Pa(n)),null;case 13:return Gv(t,n,a);case 4:return U(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Nr(n,null,s,a):yn(t,n,s,a),n.child;case 11:return Nv(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Ms(t,n),yn(t,n,s,a),n.child;case 8:return yn(t,n,n.pendingProps.children,a),n.child;case 12:return yn(t,n,n.pendingProps.children,a),n.child;case 10:return kv(t,n,a);case 9:return u=n.type._context,s=n.pendingProps.children,Rr(n),u=Rn(u),s=s(u),n.flags|=1,yn(t,n,s,a),n.child;case 14:return Lv(t,n,n.type,n.pendingProps,a);case 15:return Ov(t,n,n.type,n.pendingProps,a);case 19:return Th(t,n,a);case 31:return oM(t,n,a);case 22:return zv(t,n,a,n.pendingProps);case 24:return Rr(n),s=Rn(fn),t===null?(u=Vf(),u===null&&(u=We,f=Hf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:s,cache:u},kf(n),Ia(n,fn,u)):((t.lanes&a)!==0&&(qf(t,n),Vo(n,null,null,a),Go()),u=t.memoizedState,f=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ia(n,fn,s)):(s=f.cache,Ia(n,fn,s),s!==u.cache&&Ff(n,[fn],a,!0))),yn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:ve&&su(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Ms(t,n),yn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ma(t){t.flags|=4}function Ah(t,n,a,s,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?x_(n,s):x_(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(A0())t.flags|=8192;else throw Ur=du,Xf}else t.flags&=-16777217}function Yv(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!S_(n))if(A0())t.flags|=8192;else throw Ur=du,Xf}function Nu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?kl():536870912,t.lanes|=n,Rs|=n)}function jo(t,n){if(!ve)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&1206910976,s|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function cM(t,n,a){var s=n.pendingProps;switch(zf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),fa(fn),A(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ms(n)?ma(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,If())),Qe(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(ma(n),f!==null?(Qe(n),Yv(n,f)):(Qe(n),Ah(n,u,null,s,a))):f?f!==t.memoizedState?(ma(n),Qe(n),Yv(n,f)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&ma(n),Qe(n),Ah(n,u,t,s,a)),null;case 27:if(gt(n),a=Ye.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ma(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=Gt.current,ms(n)?Tg(n):(t=h_(u,s,a),n.stateNode=t,ma(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ma(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(f=Gt.current,ms(n))Tg(n);else{var _=rl(Ye.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?_.createElement("select",{is:s.is}):_.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?_.createElement(u,{is:s.is}):_.createElement(u)}}f[Dt]=n,f[Wt]=s;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(Un(f,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&ma(n)}}return Qe(n),n.subtreeFlags&=-33554433,Ah(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&ma(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=Ye.current,ms(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,u=Mn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}t[Dt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||q0(t.nodeValue,a)),t||Pa(n,!0)}else t=rl(t).createTextNode(s),t[Dt]=n,n.stateNode=t}return Qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=ms(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Dt]=n}else Tr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else a=If(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ni(n),n):(ni(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Qe(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=ms(n),s!==null&&s.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Dt]=n}else Tr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),u=!1}else u=If(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ni(n),n):(ni(n),null)}return ni(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==u&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Nu(n,n.updateQueue),Qe(n),null);case 4:return A(),t===null&&od(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return fa(n.type),Qe(n),null;case 19:if(Qf(n),s=n.memoizedState,s===null)return Qe(n),null;if(u=(n.flags&128)!==0,f=s.rendering,f===null)if(u)jo(s,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=vu(t),f!==null){for(n.flags|=128,jo(s,!1),t=f.updateQueue,n.updateQueue=t,Nu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)yg(a,t),a=a.sibling;return Xo(n,wn.current&1|2),ve&&ua(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&X()>ku&&(n.flags|=128,u=!0,jo(s,!1),n.lanes=4194304)}else{if(!u)if(t=vu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Nu(n,t),jo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!f.alternate&&!ve)return Qe(n),null}else 2*X()-s.renderingStartTime>ku&&a!==536870912&&(n.flags|=128,u=!0,jo(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(t=s.last,t!==null?t.sibling=f:n.child=f,s.last=f)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=X(),t.sibling=null,f=wn.current,f=u?f&1|2:f&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||ve?Xo(n,f):(a=f,se(Cn,n),se(wn,a),Pn===null&&(Pn=n)),ve&&ua(n,s.treeForkCount),t}return Qe(n),null;case 22:case 23:return ni(n),Zf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&Nu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Ut(wr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),fa(fn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(r(156,n.tag))}function fM(t,n){switch(zf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return fa(fn),A(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(ni(n),n.alternate===null)throw Error(r(340));Tr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ni(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Tr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Qf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return A(),null;case 10:return fa(n.type),null;case 22:case 23:return ni(n),Zf(),t!==null&&Ut(wr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return fa(fn),null;case 25:return null;default:return null}}function Wv(t,n){switch(zf(n),n.tag){case 3:fa(fn),A();break;case 26:case 27:case 5:gt(n);break;case 4:A();break;case 31:n.memoizedState!==null&&ni(n);break;case 13:ni(n);break;case 19:Qf(n);break;case 10:fa(n.type);break;case 22:case 23:ni(n),Zf(),t!==null&&Ut(wr);break;case 24:fa(fn)}}function Zo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&t)===t){s=void 0;var f=a.create,_=a.inst;s=f(),_.destroy=s}a=a.next}while(a!==u)}}catch(b){Fe(n,n.return,b)}}function qa(t,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var f=u.next;s=f;do{if((s.tag&t)===t){var _=s.inst,b=_.destroy;if(b!==void 0){_.destroy=void 0,u=n;var O=a,Z=b;try{Z()}catch(rt){Fe(u,O,rt)}}}s=s.next}while(s!==f)}}catch(rt){Fe(n,n.return,rt)}}function jv(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Ig(n,a)}catch(s){Fe(t,t.return,s)}}}function Zv(t,n,a){a.props=Or(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Fe(t,n,s)}}function Vi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var u=t.stateNode,f=sa(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=n_(f)),s=u.ref;break;case 7:if(t.stateNode===null){var _=new oi(t);m(t.child,!1,eE,_,void 0,void 0),t.stateNode=_}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(b){Fe(t,n,b)}}function Dn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){Fe(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Fe(t,n,u)}else a.current=null}function Lu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)l_(t.stateNode,n[a])}function Kv(t){for(var n=t.return;n!==null&&(Ch(n)&&l_(t.stateNode,n.stateNode),!Rh(n));)n=n.return}function Ko(t){for(var n=t.return;n!==null&&(Ch(n)&&nE(t.stateNode,n.stateNode),!Rh(n));)n=n.return}function Rh(t){return t.tag===5||t.tag===3||t.tag===27}function Ch(t){return t&&t.tag===7&&t.stateNode!==null}function wh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){Fe(t,t.return,u)}}function Dh(t,n,a){try{var s=t.stateNode;IM(s,t.type,a,n),s[Wt]=n}catch(u){Fe(t,t.return,u)}}function Qv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ja(t.type)||t.tag===4}function Uh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Qv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Nh(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Fi)),Lu(t,s),Ue=!0;else if(u!==4&&(u===27&&(Lu(t,s),s=null,Ja(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Nh(t,n,a,s),t=t.sibling;t!==null;)Nh(t,n,a,s),t=t.sibling}function Ou(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Lu(t,s),Ue=!0;else if(u!==4&&(u===27&&(Lu(t,s),s=null,Ja(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Ou(t,n,a,s),t=t.sibling;t!==null;)Ou(t,n,a,s),t=t.sibling}function Jv(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Un(n,s,a),n[Dt]=t,n[Wt]=a}catch(f){Fe(t,t.return,f)}}var zu=!1,ii=null;function $v(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(zu=!0)}var Xi=null;function t0(){var t=Xi;return Xi=null,t}var Wn=0;function Es(t,n,a,s,u){return Wn=0,e0(t.child,n,a,s,u)}function e0(t,n,a,s,u){for(var f=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(s!==null){var b=md(_);s.push(b),b.view&&(f=!0)}else f||md(_).view&&(f=!0);zu=!0,t_(_,Wn===0?n:n+"_"+Wn,a),Wn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||e0(t.child,n,a,s,u)&&(f=!0));t=t.sibling}return f}function ki(t,n){for(;t!==null;)t.tag===5?e_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ki(t.child,n)),t=t.sibling}function Pu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Pu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=oa(n.default,n.share),n!=="none"&&(Es(t,a,n,null,!1)||ki(t.child,!1))}t=t.sibling}}function Lh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,u=sa(s,a),f=oa(s.default,a.paired?s.share:s.enter);f!=="none"?Es(t,u,f,null,!1)?(Pu(t),a.paired||n||Us(t,s.onEnter)):ki(t.child,!1):Pu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Lh(t,n),t=t.sibling;else Pu(t)}function Oh(t){if(ii!==null&&ii.size!==0){var n=ii;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var u=n.get(s);if(u!==void 0){var f=oa(a.default,a.share);if(f!=="none"&&(Es(t,s,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Us(t,a.onShare)):ki(t.child,!1)),n.delete(s),n.size===0)break}}}Oh(t)}t=t.sibling}}}function zh(t){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode),s=ii!==null?ii.get(a):void 0,u=oa(n.default,s!==void 0?n.share:n.exit);u!=="none"&&(Es(t,a,u,null,!1)?s!==void 0?(u=t.stateNode,s.paired=u,u.paired=s,ii.delete(a),Us(t,n.onShare)):Us(t,n.onExit):ki(t.child,!1)),ii!==null&&Oh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)zh(t),t=t.sibling;else ii!==null&&Oh(t)}function n0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode);n=oa(n.default,n.update),t.flags&=-5,n!=="none"&&Es(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&n0(t);t=t.sibling}}function Ph(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ki(t.child,!1))}Ph(t)}t=t.sibling}}function Iu(t){if(t.tag===30)t.stateNode.paired=null,ki(t.child,!1),Ph(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Iu(t),t=t.sibling;else Ph(t)}function i0(t){for(t=t.child;t!==null;)t.tag===30?ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&i0(t),t=t.sibling}function Ih(t,n,a,s,u,f,_){for(var b=!1;n!==null;){if(n.tag===5){var O=n.stateNode;if(f!==null&&Wn<f.length){var Z=f[Wn],rt=md(O);(Z.view||rt.view)&&(b=!0);var vt;if(vt=(t.flags&4)===0)if(rt.clip)vt=!0;else{vt=Z.rect;var W=rt.rect;vt=vt.y!==W.y||vt.x!==W.x||vt.height!==W.height||vt.width!==W.width}vt&&(t.flags|=4),rt.abs?rt=!Z.abs:(Z=Z.rect,rt=rt.rect,rt=Z.height!==rt.height||Z.width!==rt.width),rt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&t_(O,Wn===0?a:a+"_"+Wn,u),b&&(t.flags&4)!==0||(Xi===null&&(Xi=[]),Xi.push(O,Wn===0?s:s+"_"+Wn,n.memoizedProps)),Wn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:Ih(t,n.child,a,s,u,f,_)&&(b=!0));n=n.sibling}return b}function a0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,u=sa(a,s),f=oa(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,s=t;var b=t.child;Wn=0,u=Ih(s,b,u,u,f,_,!1),(t.flags&4)!==0&&u&&Us(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&a0(t);t=t.sibling}}var En=!1,Ie=!1,qi=!1,Bh=!1,r0=typeof WeakSet=="function"?WeakSet:Set,Tn=null,Yi=!1,Qo=!1,Bu=!1,Fh=!1;function hM(t,n,a){if(t=t.containerInfo,cd=Gs,t=ug(t),bf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var u=s.getSelection&&s.getSelection();if(u&&u.rangeCount!==0){s=u.anchorNode;var f=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{s.nodeType,_.nodeType}catch{s=null;break t}var b=0,O=-1,Z=-1,rt=0,vt=0,W=t,nt=null;e:for(;;){for(var Lt;W!==s||f!==0&&W.nodeType!==3||(O=b+f),W!==_||u!==0&&W.nodeType!==3||(Z=b+u),W.nodeType===3&&(b+=W.nodeValue.length),(Lt=W.firstChild)!==null;)nt=W,W=Lt;for(;;){if(W===t)break e;if(nt===s&&++rt===f&&(O=b),nt===_&&++vt===u&&(Z=b),(Lt=W.nextSibling)!==null)break;W=nt,nt=W.parentNode}W=Lt}s=O===-1||Z===-1?null:{start:O,end:Z}}else s=null}s=s||{start:0,end:0}}else s=null;for(fd={focusedElem:t,selectionRange:s},Gs=!1,a=(a&335544064)===a,Tn=n,n=a?9270:1024;Tn!==null;){if(t=Tn,a&&(s=t.deletions,s!==null))for(f=0;f<s.length;f++)a&&zh(s[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&$v(t),Fu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&zh(s),Fu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&$v(t),Fu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Tn=s):(a&&n0(t),Fu(a))}}ii=null}function Fu(t){for(;Tn!==null;){var n=Tn,a=t,s=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&s!==null){a=void 0,u=s.memoizedProps,s=s.memoizedState;var f=n.stateNode;try{var _=Or(n.type,u);a=f.getSnapshotBeforeUpdate(_,s),f.__reactInternalSnapshotBeforeUpdate=a}catch(b){Fe(n,n.return,b)}}break;case 3:if((u&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)_d(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":_d(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=sa(s.memoizedProps,s.stateNode),u=n.memoizedProps,u=oa(u.default,u.update),u!=="none"&&Es(s,a,u,s.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Tn=s;break}Tn=n.return}}function s0(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Wi(t,a),s&4&&Zo(5,a);break;case 1:if(Wi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Fe(a,a.return,_)}else{var u=Or(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Fe(a,a.return,_)}}s&64&&jv(a),s&512&&Vi(a,a.return);break;case 3:if(Wi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Ig(t,n)}catch(_){Fe(a,a.return,_)}}break;case 27:n===null&&s&4&&Jv(a);case 26:case 5:Wi(t,a),n===null&&s&4&&wh(a),s&512&&Vi(a,a.return);break;case 12:Wi(t,a);break;case 31:Wi(t,a),s&4&&c0(t,a);break;case 13:Wi(t,a),s&4&&f0(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=TM.bind(null,a),rE(t,a))));break;case 22:if(s=a.memoizedState!==null||En,!s){var f=n!==null&&n.memoizedState!==null||Ie;n=En,u=Ie,En=s,(Ie=f)&&!u?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ci(t,a,s)):Wi(t,a),En=n,Ie=u}break;case 30:Wi(t,a),s&512&&Vi(a,a.return);break;case 7:s&512&&Vi(a,a.return);default:Wi(t,a)}}function Hh(t,n){for(t=t.child;t!==null;)o0(t,n),t=t.sibling}function o0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,_=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(O){Fe(t,t.return,O)}Gh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ue=!0}catch(O){Fe(t,t.return,O)}break;case 18:try{var b=t.stateNode;n?$0(b,!0):$0(t.stateNode,!1)}catch(O){Fe(t,t.return,O)}break;case 22:case 23:t.memoizedState===null&&Hh(t,n);break;default:Hh(t,n)}}function Gh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:o0(a,s);break t;case 22:a.memoizedState===null&&Gh(a,s);break t;default:Gh(a,s)}}t=t.sibling}}function l0(t){var n=t.alternate;n!==null&&(t.alternate=null,l0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ne(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,jn=!1;function Ai(t,n,a){for(a=a.child;a!==null;)u0(t,n,a),a=a.sibling}function u0(t,n,a){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(be,a)}catch{}switch(a.tag){case 26:Ie||Dn(a,n),Ai(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ie&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ie||Dn(a,n),Ko(a);var s=$e,u=jn;Ja(a.type)&&($e=a.stateNode,jn=!1),Ai(t,n,a),d_(a.stateNode,a.type,a.memoizedProps),$e=s,jn=u;break;case 5:Ie||Dn(a,n),Ko(a);case 6:if(a.tag===6&&Ko(a),s=$e,u=jn,$e=null,Ai(t,n,a),$e=s,jn=u,$e!==null)if(jn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),Ue=!0}catch(f){Fe(a,n,f)}else try{$e.removeChild(a.stateNode),Ue=!0}catch(f){Fe(a,n,f)}break;case 18:$e!==null&&(jn?(t=$e,J0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Vs(t)):J0($e,a.stateNode));break;case 4:s=$e,u=jn,$e=a.stateNode.containerInfo,jn=!0,Ai(t,n,a),$e=s,jn=u;break;case 0:case 11:case 14:case 15:qa(2,a,n),Ie||qa(4,a,n),Ai(t,n,a);break;case 1:Ie||(Dn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&Zv(a,n,s)),Ai(t,n,a);break;case 21:Ai(t,n,a);break;case 22:Ie=(s=Ie)||a.memoizedState!==null,Ai(t,n,a),Ie=s;break;case 30:Dn(a,n),Ai(t,n,a);break;case 7:Ie||Dn(a,n),Ai(t,n,a);break;default:Ai(t,n,a)}}function c0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Vs(t)}catch(a){Fe(n,n.return,a)}}}function f0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Vs(t)}catch(a){Fe(n,n.return,a)}}function dM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new r0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new r0),n;default:throw Error(r(435,t.tag))}}function Hu(t,n){var a=dM(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=bM.bind(null,t,s);s.then(u,u)}})}function Vn(t,n,a){var s=n.deletions;if(s!==null)for(var u=0;u<s.length;u++){var f=s[u],_=t,b=n,O=b;t:for(;O!==null;){switch(O.tag){case 27:if(Ja(O.type)){$e=O.stateNode,jn=!1;break t}break;case 5:$e=O.stateNode,jn=!1;break t;case 3:case 4:$e=O.stateNode.containerInfo,jn=!0;break t}O=O.return}if($e===null)throw Error(r(160));u0(_,b,f),$e=null,jn=!1,_=f.alternate,_!==null&&(_.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)h0(n,t,a),n=n.sibling}var Ri=null;function h0(t,n,a){var s=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var f=0;f<s.length;f++){var _=s[f];_.ref.impl=_.nextImpl}Vn(n,t,a),Xn(t),u&4&&(qa(3,t,t.return),Zo(3,t),qa(5,t,t.return));break;case 1:Vn(n,t,a),Xn(t),u&512&&(Ie||s===null||Dn(s,s.return)),u&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ri,Vn(n,t,a),Xn(t),u&512&&(Ie||s===null||Dn(s,s.return)),u&4)if(u=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=Z0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":s=u.getElementsByTagName("title")[0],(!s||s[Le]||s[Dt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=u.createElement(n),u.head.insertBefore(s,u.querySelector("head > title"))),Un(s,n,a),s[Dt]=t,De(s),n=s;break t;case"link":if(f=y_("link","href",u).get(n+(a.href||""))){for(_=0;_<f.length;_++)if(s=f[_],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(_,1);break e}}s=u.createElement(n),Un(s,n,a),u.head.appendChild(s);break;case"meta":if(f=y_("meta","content",u).get(n+(a.content||""))){for(_=0;_<f.length;_++)if(s=f[_],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(_,1);break e}}s=u.createElement(n),Un(s,n,a),u.head.appendChild(s);break;default:throw Error(r(468,n))}s[Dt]=t,De(s),n=s}t.stateNode=n}else En||bd(f,t.type,t.stateNode);else t.stateNode=__(f,a,t.memoizedProps);else u!==a?(u===null?(n=s.stateNode,n===null||Ie||n.parentNode.removeChild(n)):u.count--,a===null?En||bd(f,t.type,t.stateNode):__(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Dh(t,t.memoizedProps,s.memoizedProps);break;case 27:Vn(n,t,a),Xn(t),u&512&&(Ie||s===null||Dn(s,s.return)),s!==null&&u&4&&Dh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(f=qi,qi=!1,Vn(n,t,a),qi=f,Xn(t),u&512&&(Ie||s===null||Dn(s,s.return)),t.flags&32){n=t.stateNode;try{rs(n,""),Ue=!0}catch(rt){Fe(t,t.return,rt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,Dh(t,n,s!==null?s.memoizedProps:n)),u&1024&&(Bh=!0);break;case 6:if(Vn(n,t,a),Xn(t),u&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ue=!0}catch(rt){Fe(t,t.return,rt)}}break;case 3:if(Ue=!1,ec=null,f=Ri,Ri=sl(n.containerInfo),Vn(n,t,a),Ri=f,Xn(t),u&4&&s!==null&&s.memoizedState.isDehydrated)try{Vs(n.containerInfo)}catch(rt){Fe(t,t.return,rt)}Bh&&(Bh=!1,d0(t)),Ue=!1;break;case 4:u=qi,qi=En,s=Lm(),f=Ri,Ri=sl(t.stateNode.containerInfo),Vn(n,t,a),Xn(t),Ri=f,Ue&&Qo&&(Bu=!0),Ue=s,qi=u;break;case 12:Vn(n,t,a),Xn(t);break;case 31:Vn(n,t,a),Xn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Hu(t,n)));break;case 13:Vn(n,t,a),Xn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Xu=X()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Hu(t,n)));break;case 22:f=t.memoizedState!==null,_=s!==null&&s.memoizedState!==null;var b=En,O=Ie,Z=qi;En=b||f,qi=Z||f,Ie=O||_,Vn(n,t,a),Ie=O,qi=Z,En=b,Xn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||s===null||_||En||Ie||(n=_||Ie,a=En,s=Ie,En=f||En,Ie=n,Ya(t,2),En=a,Ie=s),!f&&qi||Hh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Hu(t,a))));break;case 19:Vn(n,t,a),Xn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Hu(t,n)));break;case 30:u&512&&(Ie||s===null||Dn(s,s.return)),u=Lm(),f=Qo,_=(a&335544064)===a,b=t.memoizedProps,Qo=_&&oa(b.default,b.update)!=="none",Vn(n,t,a),Xn(t),_&&s!==null&&Ue&&(t.flags|=4),Qo=f,Ue=u;break;case 21:break;case 7:u&512&&(Ie||s===null||Dn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Vn(n,t,a),Xn(t)}}function Xn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(Qv(s)){a=s;break}s=s.return}s=null;for(var u=t.return;u!==null;){if(Ch(u)){var f=u.stateNode;s===null?s=[f]:s.push(f)}if(Rh(u))break;u=u.return}var _=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var b=a.stateNode,O=Uh(t);Ou(t,O,b,_);break;case 5:var Z=a.stateNode;a.flags&32&&(rs(Z,""),a.flags&=-33);var rt=Uh(t);Ou(t,rt,Z,_);break;case 3:case 4:var vt=a.stateNode.containerInfo,W=Uh(t);Nh(t,W,vt,_);break;default:throw Error(r(161))}}catch(nt){Fe(t,t.return,nt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function d0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;d0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gs=!0,n.reset(),Gs=!1),t=t.sibling}}function Ts(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)p0(n,t),n=n.sibling;else a0(n)}function p0(t,n){var a=t.alternate;if(a===null)Lh(t,!1);else switch(t.tag){case 3:if(Fh=Yi=!1,t0(),Ts(n,t),!Yi&&!Bu){if(t=Xi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var u=t[s+1];e_(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Fh=!0}Xi=null;break;case 5:Ts(n,t);break;case 4:s=Yi,Yi=!1,Ts(n,t),Yi&&(Bu=!0),Yi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Lh(t,!1):Ts(n,t));break;case 30:s=Yi,u=t0(),Yi=!1,Ts(n,t),Yi&&(t.flags|=4);var f=t.memoizedProps,_=t.stateNode;n=sa(f,_),_=sa(a.memoizedProps,_);var b=oa(f.default,f.update);b==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Wn=0,n=Ih(t,a,n,_,b,f,!0),Wn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Us(t,t.memoizedProps.onUpdate),Xi=u):u!==null&&(u.push.apply(u,Xi),Xi=u),Yi=(t.flags&32)!==0?!0:s;break;default:Ts(n,t)}}function Wi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)s0(t,n.alternate,n),n=n.sibling}function Ya(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:qa(4,a,a.return),Ya(a,s);break;case 1:Dn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Zv(a,a.return,u),Ya(a,s);break;case 27:(s&2)!==0&&d_(a.stateNode,a.type,a.memoizedProps);case 5:Dn(a,a.return),a.tag!==5&&a.tag!==27||Ko(a),Ya(a,s);break;case 6:Ko(a);break;case 26:Dn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Ie||u.parentNode.removeChild(u),Ya(a,s);break;case 22:a.memoizedState===null&&Ya(a,s);break;case 30:Dn(a,a.return),Ya(a,s);break;case 7:Dn(a,a.return);default:Ya(a,s)}t=t.sibling}}function Ci(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,u=t,f=n,_=f.flags,b=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Ci(u,f,a),Zo(4,f);break;case 1:if(Ci(u,f,a),s=f,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(rt){Fe(s,s.return,rt)}if(s=f,u=s.updateQueue,u!==null){var O=s.stateNode;try{var Z=u.shared.hiddenCallbacks;if(Z!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Z.length;u++)Pg(Z[u],O)}catch(rt){Fe(s,s.return,rt)}}b&&_&64&&jv(f),Vi(f,f.return);break;case 27:(a&2)!==0&&Jv(f);case 5:f.tag!==5&&f.tag!==27||Kv(f),Ci(u,f,a),b&&s===null&&_&4&&wh(f),Vi(f,f.return);break;case 6:Kv(f);break;case 26:O=f.stateNode,f.memoizedState!==null||O===null||En||bd(sl(O.ownerDocument),f.type,O),Ci(u,f,a),b&&s===null&&_&4&&wh(f),Vi(f,f.return);break;case 12:Ci(u,f,a);break;case 31:Ci(u,f,a),b&&_&4&&c0(u,f);break;case 13:Ci(u,f,a),b&&_&4&&f0(u,f);break;case 22:f.memoizedState===null&&Ci(u,f,a),Vi(f,f.return);break;case 30:Ci(u,f,a),Vi(f,f.return);break;case 7:Vi(f,f.return);default:Ci(u,f,a)}n=n.sibling}}function Vh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Po(a))}function Xh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Po(t))}function xi(t,n,a,s){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)m0(t,n,a,s),n=n.sibling;else u&&i0(n)}function m0(t,n,a,s){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Iu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:xi(t,n,a,s),f&2048&&Zo(9,n);break;case 1:xi(t,n,a,s);break;case 3:xi(t,n,a,s),u&&Fh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Po(f)));break;case 12:if(f&2048){xi(t,n,a,s),f=n.stateNode;try{var _=n.memoizedProps,b=_.id,O=_.onPostCommit;typeof O=="function"&&O(b,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(Z){Fe(n,n.return,Z)}}else xi(t,n,a,s);break;case 31:xi(t,n,a,s);break;case 13:xi(t,n,a,s);break;case 23:break;case 22:_=n.stateNode,b=n.alternate,n.memoizedState!==null?(u&&b!==null&&b.memoizedState===null&&Iu(b),_._visibility&2?xi(t,n,a,s):Jo(t,n)):(u&&b!==null&&b.memoizedState!==null&&Iu(n),_._visibility&2?xi(t,n,a,s):(_._visibility|=2,bs(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Vh(b,n);break;case 24:xi(t,n,a,s),f&2048&&Xh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(ki(f.child,!0),ki(n.child,!0))),xi(t,n,a,s);break;default:xi(t,n,a,s)}}function bs(t,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,b=a,O=s,Z=_.flags;switch(_.tag){case 0:case 11:case 15:bs(f,_,b,O,u),Zo(8,_);break;case 23:break;case 22:var rt=_.stateNode;_.memoizedState!==null?rt._visibility&2?bs(f,_,b,O,u):Jo(f,_):(rt._visibility|=2,bs(f,_,b,O,u)),u&&Z&2048&&Vh(_.alternate,_);break;case 24:bs(f,_,b,O,u),u&&Z&2048&&Xh(_.alternate,_);break;default:bs(f,_,b,O,u)}n=n.sibling}}function Jo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,u=s.flags;switch(s.tag){case 22:Jo(a,s),u&2048&&Vh(s.alternate,s);break;case 24:Jo(a,s),u&2048&&Xh(s.alternate,s);break;default:Jo(a,s)}n=n.sibling}}var zr=8192;function Pr(t,n,a){if(t.subtreeFlags&zr)for(t=t.child;t!==null;)g0(t,n,a),t=t.sibling}function g0(t,n,a){switch(t.tag){case 26:Pr(t,n,a),t.flags&zr&&(t.memoizedState!==null?yE(a,Ri,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&E_(a,t)));break;case 5:Pr(t,n,a),t.flags&zr&&(t=t.stateNode,(n&335544128)===n&&E_(a,t));break;case 3:case 4:var s=Ri;Ri=sl(t.stateNode.containerInfo),Pr(t,n,a),Ri=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=zr,zr=16777216,Pr(t,n,a),zr=s):Pr(t,n,a));break;case 30:if((t.flags&zr)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var u=t.stateNode;u.paired=null,ii===null&&(ii=new Map),ii.set(s,u)}Pr(t,n,a);break;default:Pr(t,n,a)}}function v0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function $o(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,y0(s,t)}v0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)_0(t),t=t.sibling}function _0(t){switch(t.tag){case 0:case 11:case 15:$o(t),t.flags&2048&&qa(9,t,t.return);break;case 3:$o(t);break;case 12:$o(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Gu(t)):$o(t);break;default:$o(t)}}function Gu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,y0(s,t)}v0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:qa(8,n,n.return),Gu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Gu(n));break;default:Gu(n)}t=t.sibling}}function y0(t,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Po(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Tn=s;else t:for(a=t;Tn!==null;){s=Tn;var u=s.sibling,f=s.return;if(l0(s),s===a){Tn=null;break t}if(u!==null){u.return=f,Tn=u;break t}Tn=f}}}var pM={getCacheForType:function(t){var n=Rn(fn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Rn(fn).controller.signal}},mM=typeof WeakMap=="function"?WeakMap:Map,ze=0,We=null,Me=null,Ae=0,Be=0,ai=null,Wa=!1,As=!1,kh=!1,ga=0,rn=0,ja=0,Ir=0,Vu=0,ri=0,Rs=0,tl=null,Zn=null,qh=!1,Xu=0,x0=0,ku=1/0,qu=null,Za=null,en=0,wi=null,Br=null,ji=0,Yh=0,Wh=null,S0=null,Cs=null,ws=null,Ds=null,el=0,Yu=null;function si(){return(ze&2)!==0&&Ae!==0?Ae&-Ae:xt.T!==null?id():At()}function M0(){if(ri===0)if((Ae&536870912)===0||ve){var t=ia;ia<<=1,(ia&3932160)===0&&(ia=262144),ri=t}else ri=536870912;return t=Cn.current,t!==null&&(t.flags|=32),ri}function Us(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=n_(sa(t.memoizedProps,a))),ws===null&&(ws=[]),ws.push(n.bind(null,s))}}function Kn(t,n,a){(t===We&&(Be===2||Be===9)||t.cancelPendingCommit!==null)&&(Ns(t,0),Ka(t,Ae,ri,!1)),yr(t,a),((ze&2)===0||t!==We)&&(t===We&&((ze&2)===0&&(Ir|=a),rn===4&&Ka(t,Ae,ri,!1)),Zi(t))}function E0(t,n,a){if((ze&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Da(t,n),u=s?_M(t,n):Zh(t,n,!0),f=s;do{if(u===0){As&&!s&&Ka(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!gM(a)){u=Zh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var b=t;u=tl;var O=b.current.memoizedState.isDehydrated;if(O&&(Ns(b,_).flags|=256),_=Zh(b,_,!1),_!==2&&_!==6){if(kh&&!O){b.errorRecoveryDisabledLanes|=f,Ir|=f,u=4;break t}f=Zn,Zn=u,f!==null&&(Zn===null?Zn=f:Zn.push.apply(Zn,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){Ns(t,0),Ka(t,n,0,!0);break}t:{switch(s=t,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ka(s,n,ri,!Wa);break t;case 2:Zn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Xu+300-X(),10<u)){if(Ka(s,n,ri,!Wa),_r(s,0,!0)!==0)break t;ji=n,s.timeoutHandle=pd(T0.bind(null,s,a,Zn,qu,qh,n,ri,Ir,Rs,Wa,f,"Throttled",-0,0),u);break t}T0(s,a,Zn,qu,qh,n,ri,Ir,Rs,Wa,f,null,-0,0)}}break}while(!0);Zi(t)}function T0(t,n,a,s,u,f,_,b,O,Z,rt,vt,W,nt){t.timeoutHandle=-1;var Lt=n.subtreeFlags,jt=(f&335544064)===f;if(vt=null,(jt||Lt&8192||(Lt&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},ii=null,g0(n,f,vt),jt&&(Lt=vt,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Lt.count++,Lt.waitingForViewTransition=!0,Lt=ul.bind(Lt),jt.finished.then(Lt,Lt))),Lt=(f&62914560)===f?Xu-X():(f&4194048)===f?x0-X():0,Lt=xE(vt,Lt),Lt!==null)){ji=f,t.cancelPendingCommit=Lt(N0.bind(null,t,n,f,a,s,u,_,b,O,Z,rt,vt,null,W,nt)),Ka(t,f,_,!Z);return}N0(t,n,f,a,s,u,_,b,O,Z,rt,vt)}function gM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],f=u.getSnapshot;u=u.value;try{if(!ei(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ka(t,n,a,s){n=Xl(t,n),n&=~Vu,n&=~Ir,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var u=n;0<u;){var f=31-On(u),_=1<<f;s[f]=-1,u&=~_}a!==0&&R(t,a,n)}function Wu(){return(ze&6)===0?(nl(0),!1):!0}function jh(){if(Me!==null){if(Be===0)var t=Me.return;else t=Me,ca=br=null,nh(t),_s=null,Fo=0,t=Me;for(;t!==null;)Wv(t.alternate,t),t=t.return;Me=null}}function Ns(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,HM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ji=0,jh(),We=t,Me=a=la(t.current,null),Ae=n,Be=0,ai=null,Wa=!1,As=Da(t,n),kh=!1,Rs=ri=Vu=Ir=ja=rn=0,Zn=tl=null,qh=!1,ga=Xl(t,n),eu(),a}function b0(t,n){he=null,xt.H=Au,n===vs||n===hu?(n=Ng(),Be=3):n===Xf?(n=Ng(),Be=4):Be=n===vh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ai=n,Me===null&&(rn=1,Ru(t,gi(n,t.current)))}function A0(){var t=Cn.current;return t===null?!0:(Ae&4194048)===Ae?Pn===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===Pn:!1}function R0(){var t=xt.H;return xt.H=Au,t===null?Au:t}function C0(){var t=xt.A;return xt.A=pM,t}function ju(){rn=4,Wa||(Ae&4194048)!==Ae&&Cn.current!==null||(As=!0),(ja&134217727)===0&&(Ir&134217727)===0||We===null||Ka(We,Ae,ri,!1)}function Zh(t,n,a){var s=ze;ze|=2;var u=R0(),f=C0();(We!==t||Ae!==n)&&(qu=null,Ns(t,n)),n=!1;var _=rn;t:do try{if(Be!==0&&Me!==null){var b=Me,O=ai;switch(Be){case 8:jh(),_=6;break t;case 3:case 2:case 9:case 6:Cn.current===null&&(n=!0);var Z=Be;if(Be=0,ai=null,Ls(t,b,O,Z),a&&As){_=0;break t}break;default:Z=Be,Be=0,ai=null,Ls(t,b,O,Z)}}vM(),_=rn;break}catch(rt){b0(t,rt)}while(!0);return n&&t.shellSuspendCounter++,ca=br=null,ze=s,xt.H=u,xt.A=f,Me===null&&(We=null,Ae=0,eu()),_}function vM(){for(;Me!==null;)w0(Me)}function _M(t,n){var a=ze;ze|=2;var s=R0(),u=C0();We!==t||Ae!==n?(qu=null,ku=X()+500,Ns(t,n)):As=Da(t,n);t:do try{if(Be!==0&&Me!==null){n=Me;var f=ai;e:switch(Be){case 1:Be=0,ai=null,Ls(t,n,f,1);break;case 2:case 9:if(Dg(f)){Be=0,ai=null,D0(n);break}n=function(){Be!==2&&Be!==9||We!==t||(Be=7),Zi(t)},f.then(n,n);break t;case 3:Be=7;break t;case 4:Be=5;break t;case 7:Dg(f)?(Be=0,ai=null,D0(n)):(Be=0,ai=null,Ls(t,n,f,7));break;case 5:var _=null;switch(Me.tag){case 26:_=Me.memoizedState;case 5:case 27:var b=Me;if(_?S_(_):b.stateNode.complete){Be=0,ai=null;var O=b.sibling;if(O!==null)Me=O;else{var Z=b.return;Z!==null?(Me=Z,Zu(Z)):Me=null}break e}}Be=0,ai=null,Ls(t,n,f,5);break;case 6:Be=0,ai=null,Ls(t,n,f,6);break;case 8:jh(),rn=6;break t;default:throw Error(r(462))}}yM();break}catch(rt){b0(t,rt)}while(!0);return ca=br=null,xt.H=s,xt.A=u,ze=a,Me!==null?0:(We=null,Ae=0,eu(),rn)}function yM(){for(;Me!==null&&!It();)w0(Me)}function w0(t){var n=qv(t.alternate,t,ga);t.memoizedProps=t.pendingProps,n===null?Zu(t):Me=n}function D0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Bv(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=Bv(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:nh(n);var s=n;s===Mn&&(ve?(ou(s),s.tag===5&&s.stateNode!=null&&(Ke=s.stateNode)):(ou(s),ve=!0));default:Wv(a,n),n=Me=yg(n,ga),n=qv(a,n,ga)}t.memoizedProps=t.pendingProps,n===null?Zu(t):Me=n}function Ls(t,n,a,s){ca=br=null,nh(n),_s=null,Fo=0;var u=n.return;try{if(sM(t,u,n,a,Ae)){rn=1,Ru(t,gi(a,t.current)),Me=null;return}}catch(f){if(u!==null)throw Me=u,f;rn=1,Ru(t,gi(a,t.current)),Me=null;return}n.flags&32768?(ve||s===1?t=!0:As||(Ae&536870912)!==0?t=!1:(Wa=t=!0,(s===2||s===9||s===3||s===6)&&(s=Cn.current,s!==null&&s.tag===13&&(s.flags|=16384))),U0(n,t)):Zu(n)}function Zu(t){var n=t;do{if((n.flags&32768)!==0){U0(n,Wa);return}t=n.return;var a=cM(n.alternate,n,ga);if(a!==null){Me=a;return}if(n=n.sibling,n!==null){Me=n;return}Me=n=t}while(n!==null);rn===0&&(rn=5)}function U0(t,n){do{var a=fM(t.alternate,t);if(a!==null){a.flags&=32767,Me=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Me=t;return}Me=t=a}while(t!==null);rn=6,Me=null}function N0(t,n,a,s,u,f,_,b,O,Z,rt,vt){t.cancelPendingCommit=null;do Ku();while(en!==0);if((ze&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===We&&(Me=We=null,Ae=0),Br=n,wi=t,ji=a,Wh=u,S0=s,xM(t,n,a,_,b,O,vt)}}function xM(t,n,a,s,u,f,_){var b=n.lanes|n.childLanes;if(Yh=b,b|=Df,of(t,a,b,s,u,f),ws=null,(a&335544064)===a?(Ds=jS(t),s=10262):(Ds=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,AM(bt,function(){return $h(),null})):(t.callbackNode=null,t.callbackPriority=0),zu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=xt.T,xt.T=null,u=zt.p,zt.p=2,f=ze,ze|=4;try{hM(t,n,a)}finally{ze=f,zt.p=u,xt.T=s}}en=1,zu?Cs=YM(_,t.containerInfo,Ds,Kh,Qh,MM,Jh,$h,SM):(Kh(),Qh(),Jh())}function SM(t){if(en!==0){var n=wi.onRecoverableError;n(t,{componentStack:null})}}function MM(){en===3&&(en=0,p0(Br,wi),en=4)}function Kh(){if(en===1){en=0;var t=wi,n=Br,a=ji,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=xt.T,xt.T=null;var u=zt.p;zt.p=2;var f=ze;ze|=4;try{Qo=Bu=!1,h0(n,t,a),a=fd;var _=ug(t.containerInfo),b=a.focusedElem,O=a.selectionRange;if(_!==b&&b&&b.ownerDocument&&lg(b.ownerDocument.documentElement,b)){if(O!==null&&bf(b)){var Z=O.start,rt=O.end;if(rt===void 0&&(rt=Z),"selectionStart"in b)b.selectionStart=Z,b.selectionEnd=Math.min(rt,b.value.length);else{var vt=b.ownerDocument||document,W=vt&&vt.defaultView||window;if(W.getSelection){var nt=W.getSelection(),Lt=b.textContent.length,jt=Math.min(O.start,Lt),de=O.end===void 0?jt:Math.min(O.end,Lt);!nt.extend&&jt>de&&(_=de,de=jt,jt=_);var j=og(b,jt),H=og(b,de);if(j&&H&&(nt.rangeCount!==1||nt.anchorNode!==j.node||nt.anchorOffset!==j.offset||nt.focusNode!==H.node||nt.focusOffset!==H.offset)){var tt=vt.createRange();tt.setStart(j.node,j.offset),nt.removeAllRanges(),jt>de?(nt.addRange(tt),nt.extend(H.node,H.offset)):(tt.setEnd(H.node,H.offset),nt.addRange(tt))}}}}for(vt=[],nt=b;nt=nt.parentNode;)nt.nodeType===1&&vt.push({element:nt,left:nt.scrollLeft,top:nt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<vt.length;b++){var mt=vt[b];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}Gs=!!cd,fd=cd=null}finally{ze=f,zt.p=u,xt.T=s}}t.current=n,en=2}}function Qh(){if(en===2){en=0;var t=wi,n=Br,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=xt.T,xt.T=null;var s=zt.p;zt.p=2;var u=ze;ze|=4;try{s0(t,n.alternate,n)}finally{ze=u,zt.p=s,xt.T=a}}en=3}}function Jh(){if(en===4||en===3){en=0;var t=Cs;Cs=null,fe();var n=wi,a=Br,s=ji,u=S0,f=(s&335544064)===s?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?en=5:(en=0,Br=wi=null,L0(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Za=null),J(s),a=a.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(be,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=xt.T,f=zt.p,zt.p=2,xt.T=null;try{for(var _=n.onRecoverableError,b=0;b<u.length;b++){var O=u[b];_(O.value,{componentStack:O.stack})}}finally{xt.T=a,zt.p=f}}if(u=ws,_=Ds,Ds=null,u!==null&&(ws=null,_===null&&(_=[]),t!==null))for(O=0;O<u.length;O++)a=(0,u[O])(_),a!==void 0&&t.finished.finally(a);(ji&3)!==0&&Ku(),Zi(n),f=n.pendingLanes,(s&261930)!==0&&(f&42)!==0?n===Yu?el++:(el=0,Yu=n):(el=0,Yu=null),nl(0)}}function L0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Po(n)))}function Ku(){return Cs!==null&&(Cs.skipTransition(),Cs=null),Kh(),Qh(),Jh(),$h()}function $h(){if(en!==5)return!1;var t=wi,n=Yh;Yh=0;var a=J(ji),s=xt.T,u=zt.p;try{zt.p=32>a?32:a,xt.T=null,a=Wh,Wh=null;var f=wi,_=ji;if(en=0,Br=wi=null,ji=0,(ze&6)!==0)throw Error(r(331));var b=ze;if(ze|=4,_0(f.current),m0(f,f.current,_,a),ze=b,nl(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(be,f)}catch{}return!0}finally{zt.p=u,xt.T=s,L0(t,n)}}function O0(t,n,a){n=gi(a,n),n=gh(t.stateNode,n,2),t=Ga(t,n,2),t!==null&&(yr(t,2),Zi(t))}function Fe(t,n,a){if(t.tag===3)O0(t,t,a);else for(;n!==null;){if(n.tag===3){O0(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Za===null||!Za.has(s))){t=gi(a,t),a=Dv(2),s=Ga(n,a,2),s!==null&&(Uv(a,s,n,t),yr(s,2),Zi(s));break}}n=n.return}}function td(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new mM;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(kh=!0,u.add(a),t=EM.bind(null,t,n,a),n.then(t,t))}function EM(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,We===t&&(Ae&a)===a&&((rn===4||rn===3&&(Ae&62914560)===Ae&&300>X()-Xu)&&(ze&2)===0?Ns(t,0):Vu|=a,Rs===Ae&&(Rs=0)),Zi(t)}function z0(t,n){n===0&&(n=kl()),t=Mr(t,n),t!==null&&(yr(t,n),Zi(t))}function TM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),z0(t,a)}function bM(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),z0(t,a)}function AM(t,n){return ae(t,n)}var Os=null,zs=null,ed=!1,Qu=!1,nd=!1,Qa=0;function Zi(t){t!==zs&&t.next===null&&(zs===null?Os=zs=t:zs=zs.next=t),Qu=!0,ed||(ed=!0,CM())}function nl(t,n){if(!nd&&Qu){nd=!0;do for(var a=!1,s=Os;s!==null;){if(t!==0){var u=s.pendingLanes;if(u===0)var f=0;else{var _=s.suspendedLanes,b=s.pingedLanes;f=(1<<31-On(42|t)+1)-1,f&=u&~(_&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,F0(s,f))}else f=Ae,f=_r(s,s===We?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||Da(s,f)||(a=!0,F0(s,f));s=s.next}while(a);nd=!1}}function RM(){P0()}function P0(){Qu=ed=!1;var t=0;Qa!==0&&FM()&&(t=Qa);for(var n=X(),a=null,s=Os;s!==null;){var u=s.next,f=I0(s,n);f===0?(s.next=null,a===null?Os=u:a.next=u,u===null&&(zs=a)):(a=s,(t!==0||(f&3)!==0)&&(Qu=!0)),s=u}en!==0&&en!==5||nl(t),Qa!==0&&(Qa=0)}function I0(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-On(f),b=1<<_,O=u[_];O===-1?((b&a)===0||(b&s)!==0)&&(u[_]=sf(b,n)):O<=n&&(t.expiredLanes|=b),f&=~b}if(n=We,a=Ae,a=_r(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Be===2||Be===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&Qt(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Da(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&Qt(s),J(a)){case 2:case 8:a=kt;break;case 32:a=bt;break;case 268435456:a=Zt;break;default:a=bt}return s=B0.bind(null,t),a=ae(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&Qt(s),t.callbackPriority=2,t.callbackNode=null,2}function B0(t,n){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ku()&&t.callbackNode!==a)return null;var s=Ae;return s=_r(t,t===We?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(E0(t,s,n),I0(t,X()),t.callbackNode!=null&&t.callbackNode===a?B0.bind(null,t):null)}function F0(t,n){if(Ku())return null;E0(t,n,!0)}function CM(){GM(function(){(ze&6)!==0?ae(Nt,RM):P0()})}function id(){if(Qa===0){var t=Cr;t===0&&(t=gr,gr<<=1,(gr&261888)===0&&(gr=256)),Qa=t}return Qa}function H0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Wl(t)}function wM(t,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var f=H0((u[Wt]||null).action),_=s.submitter;_&&(n=(n=_[Wt]||null)?H0(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var b=new Ql("action","action",null,s,u);t.push({event:b,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Qa!==0){var O=new FormData(u,_);fh(a,{pending:!0,data:O,method:u.method,action:f},null,O)}}else typeof f=="function"&&(b.preventDefault(),O=new FormData(u,_),fh(a,{pending:!0,data:O,method:u.method,action:f},f,O))},currentTarget:u}]})}}for(var ad=0;ad<wf.length;ad++){var rd=wf[ad],DM=rd.toLowerCase(),UM=rd[0].toUpperCase()+rd.slice(1);bi(DM,"on"+UM)}bi(hg,"onAnimationEnd"),bi(dg,"onAnimationIteration"),bi(pg,"onAnimationStart"),bi("dblclick","onDoubleClick"),bi("focusin","onFocus"),bi("focusout","onBlur"),bi(HS,"onTransitionRun"),bi(GS,"onTransitionStart"),bi(VS,"onTransitionCancel"),bi(mg,"onTransitionEnd"),nn("onMouseEnter",["mouseout","mouseover"]),nn("onMouseLeave",["mouseout","mouseover"]),nn("onPointerEnter",["pointerout","pointerover"]),nn("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var il="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),NM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(il));function G0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],u=s.event;s=s.listeners;t:{var f=void 0;if(n)for(var _=s.length-1;0<=_;_--){var b=s[_],O=b.instance,Z=b.currentTarget;if(b=b.listener,O!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=Z;try{f(u)}catch(rt){tu(rt)}u.currentTarget=null,f=O}else for(_=0;_<s.length;_++){if(b=s[_],O=b.instance,Z=b.currentTarget,b=b.listener,O!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=Z;try{f(u)}catch(rt){tu(rt)}u.currentTarget=null,f=O}}}}function Ee(t,n){var a=n[ee];a===void 0&&(a=n[ee]=new Set);var s=t+"__bubble";a.has(s)||(V0(n,t,2,!1),a.add(s))}function sd(t,n,a){var s=0;n&&(s|=4),V0(a,t,s,n)}var Ju="_reactListening"+Math.random().toString(36).slice(2);function od(t){if(!t[Ju]){t[Ju]=!0,Ze.forEach(function(a){a!=="selectionchange"&&(NM.has(a)||sd(a,!1,t),sd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ju]||(n[Ju]=!0,sd("selectionchange",!1,n))}}function V0(t,n,a,s){switch(U_(n)){case 2:var u=TE;break;case 8:u=bE;break;default:u=Rd}a=u.bind(null,n,a,t),u=void 0,!mf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function ld(t,n,a,s,u){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var _=s.tag;if(_===3||_===4){var b=s.stateNode.containerInfo;if(b===u)break;if(_===4)for(_=s.return;_!==null;){var O=_.tag;if((O===3||O===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;b!==null;){if(_=Oe(b),_===null)return;if(O=_.tag,O===5||O===6||O===26||O===27){s=f=_;continue t}b=b.parentNode}}s=s.return}Vm(function(){var Z=f,rt=df(a),vt=[];t:{var W=gg.get(t);if(W!==void 0){var nt=Ql,Lt=t;switch(t){case"keypress":if(Zl(a)===0)break t;case"keydown":case"keyup":nt=gS;break;case"focusin":Lt="focus",nt=yf;break;case"focusout":Lt="blur",nt=yf;break;case"beforeblur":case"afterblur":nt=yf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":nt=qm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":nt=aS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":nt=SS;break;case hg:case dg:case pg:nt=oS;break;case mg:nt=ES;break;case"scroll":case"scrollend":nt=nS;break;case"wheel":nt=bS;break;case"copy":case"cut":case"paste":nt=uS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":nt=Wm;break;case"submit":nt=yS;break;case"toggle":case"beforetoggle":nt=RS}var jt=(n&4)!==0,de=!jt&&(t==="scroll"||t==="scrollend"),j=jt?W!==null?W+"Capture":null:W;jt=[];for(var H=Z,tt;H!==null;){var mt=H;if(tt=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||tt===null||j===null||(mt=bo(H,j),mt!=null&&jt.push(al(H,mt,tt))),de)break;H=H.return}0<jt.length&&(W=new nt(W,Lt,null,a,rt),vt.push({event:W,listeners:jt}))}}if((n&7)===0){t:{if(nt=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",nt&&a!==hf&&(Lt=a.relatedTarget||a.fromElement)&&(Oe(Lt)||Lt[ie]))break t;(W||nt)&&(Lt=rt.window===rt?rt:(nt=rt.ownerDocument)?nt.defaultView||nt.parentWindow:window,W?(nt=a.relatedTarget||a.toElement,W=Z,nt=nt?Oe(nt):null,nt!==null&&(de=c(nt),jt=nt.tag,nt!==de||jt!==5&&jt!==27&&jt!==6)&&(nt=null)):(W=null,nt=Z),W!==nt&&(jt=qm,mt="onMouseLeave",j="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(jt=Wm,mt="onPointerLeave",j="onPointerEnter",H="pointer"),de=W==null?Lt:_n(W),tt=nt==null?Lt:_n(nt),Lt=new jt(mt,H+"leave",W,a,rt),Lt.target=de,Lt.relatedTarget=tt,mt=null,Oe(rt)===Z&&(jt=new jt(j,H+"enter",nt,a,rt),jt.target=tt,jt.relatedTarget=de,mt=jt),de=mt,jt=W&&nt?P(W,nt,LM):null,W!==null&&X0(vt,Lt,W,jt,!1),nt!==null&&de!==null&&X0(vt,de,nt,jt,!0)))}t:{if(W=Z?_n(Z):window,nt=W.nodeName&&W.nodeName.toLowerCase(),nt==="select"||nt==="input"&&W.type==="file")var Xt=eg;else if($m(W))if(ng)Xt=IS;else{Xt=zS;var Re=OS}else nt=W.nodeName,!nt||nt.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Z&&ff(Z.elementType)&&(Xt=eg):Xt=PS;if(Xt&&(Xt=Xt(t,Z))){tg(vt,Xt,a,rt);break t}Re&&Re(t,W,Z)}switch(Re=Z?_n(Z):window,t){case"focusin":($m(Re)||Re.contentEditable==="true")&&(us=Re,Af=Z,Lo=null);break;case"focusout":Lo=Af=us=null;break;case"mousedown":Rf=!0;break;case"contextmenu":case"mouseup":case"dragend":Rf=!1,cg(vt,a,rt);break;case"selectionchange":if(FS)break;case"keydown":case"keyup":cg(vt,a,rt)}var te;if(Sf)t:{switch(t){case"compositionstart":var oe="onCompositionStart";break t;case"compositionend":oe="onCompositionEnd";break t;case"compositionupdate":oe="onCompositionUpdate";break t}oe=void 0}else ls?Qm(t,a)&&(oe="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(oe="onCompositionStart");oe&&(jm&&a.locale!=="ko"&&(ls||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&ls&&(te=Xm()):(Na=rt,gf="value"in Na?Na.value:Na.textContent,ls=!0)),Re=$u(Z,oe),0<Re.length&&(oe=new Ym(oe,t,null,a,rt),vt.push({event:oe,listeners:Re}),te?oe.data=te:(te=Jm(a),te!==null&&(oe.data=te)))),(te=wS?DS(t,a):US(t,a))&&(oe=$u(Z,"onBeforeInput"),0<oe.length&&(Re=new Ym("onBeforeInput","beforeinput",null,a,rt),vt.push({event:Re,listeners:oe}),Re.data=te)),wM(vt,t,Z,a,rt)}G0(vt,n)})}function al(t,n,a){return{instance:t,listener:n,currentTarget:a}}function $u(t,n){for(var a=n+"Capture",s=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=bo(t,a),u!=null&&s.unshift(al(t,u,f)),u=bo(t,n),u!=null&&s.push(al(t,u,f))),t.tag===3)return s;t=t.return}return[]}function LM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function X0(t,n,a,s,u){for(var f=n._reactName,_=[];a!==null&&a!==s;){var b=a,O=b.alternate,Z=b.stateNode;if(b=b.tag,O!==null&&O===s)break;b!==5&&b!==26&&b!==27||Z===null||(O=Z,u?(Z=bo(a,f),Z!=null&&_.unshift(al(a,Z,O))):u||(Z=bo(a,f),Z!=null&&_.push(al(a,Z,O)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var OM=/\r\n?/g,zM=/\u0000|\uFFFD/g;function k0(t){return(typeof t=="string"?t:""+t).replace(OM,`
`).replace(zM,"")}function q0(t,n){return n=k0(n),k0(t)===n}function He(t,n,a,s,u,f){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||rs(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&rs(t,""+s);else return;break;case"className":Yl(t,"class",s);break;case"tabIndex":Yl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Yl(t,a,s);break;case"style":Hm(t,s,f);return;case"data":if(n!=="object"){Yl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Wl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&He(t,n,"name",u.name,u,null),He(t,n,"formEncType",u.formEncType,u,null),He(t,n,"formMethod",u.formMethod,u,null),He(t,n,"formTarget",u.formTarget,u,null)):(He(t,n,"encType",u.encType,u,null),He(t,n,"method",u.method,u,null),He(t,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Wl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Fi);return;case"onScroll":s!=null&&Ee("scroll",t);return;case"onScrollEnd":s!=null&&Ee("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Wl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Ee("beforetoggle",t),Ee("toggle",t),ql(t,"popover",s);break;case"xlinkActuate":aa(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":aa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":aa(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":aa(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":aa(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":aa(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":aa(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":aa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":aa(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":ql(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=tS.get(a)||a,ql(t,a,s);else return}Ue=!0}function ud(t,n,a,s,u,f){switch(a){case"style":Hm(t,s,f);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")rs(t,s);else if(typeof s=="number"||typeof s=="bigint")rs(t,""+s);else return;break;case"onScroll":s!=null&&Ee("scroll",t);return;case"onScrollEnd":s!=null&&Ee("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Fi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Fn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[Wt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,s,u);break t}Ue=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):ql(t,a,s)}return}Ue=!0}function Un(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",t),Ee("load",t);var s=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:He(t,n,f,_,a,null)}}u&&He(t,n,"srcSet",a.srcSet,a,null),s&&He(t,n,"src",a.src,a,null);return;case"input":Ee("invalid",t);var b=f=_=u=null,O=null,Z=null;for(s in a)if(a.hasOwnProperty(s)){var rt=a[s];if(rt!=null)switch(s){case"name":u=rt;break;case"type":_=rt;break;case"checked":O=rt;break;case"defaultChecked":Z=rt;break;case"value":f=rt;break;case"defaultValue":b=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(r(137,n));break;default:He(t,n,s,rt,a,null)}}Pm(t,f,b,O,Z,_,u,!1);return;case"select":Ee("invalid",t),s=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":f=b;break;case"defaultValue":_=b;break;case"multiple":s=b;default:He(t,n,u,b,a,null)}n=f,a=_,t.multiple=!!s,n!=null?as(t,!!s,n,!1):a!=null&&as(t,!!s,a,!0);return;case"textarea":Ee("invalid",t),f=u=s=null;for(_ in a)if(a.hasOwnProperty(_)&&(b=a[_],b!=null))switch(_){case"value":s=b;break;case"defaultValue":u=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:He(t,n,_,b,a,null)}Bm(t,s,u,f);return;case"option":for(O in a)a.hasOwnProperty(O)&&(s=a[O],s!=null)&&(O==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":He(t,n,O,s,a,null));return;case"dialog":Ee("beforetoggle",t),Ee("toggle",t),Ee("cancel",t),Ee("close",t);break;case"iframe":case"object":Ee("load",t);break;case"video":case"audio":for(s=0;s<il.length;s++)Ee(il[s],t);break;case"image":Ee("error",t),Ee("load",t);break;case"details":Ee("toggle",t);break;case"embed":case"source":case"link":Ee("error",t),Ee("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in a)if(a.hasOwnProperty(Z)&&(s=a[Z],s!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:He(t,n,Z,s,a,null)}return;default:if(ff(n)){for(rt in a)a.hasOwnProperty(rt)&&(s=a[rt],s!==void 0&&ud(t,n,rt,s,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(s=a[b],s!=null&&He(t,n,b,s,a,null))}var PM={};function IM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,b=null,O=null,Z=null,rt=null;for(nt in a){var vt=a[nt];if(a.hasOwnProperty(nt)&&vt!=null)switch(nt){case"checked":break;case"value":break;case"defaultValue":O=vt;default:s.hasOwnProperty(nt)||He(t,n,nt,null,s,vt)}}for(var W in s){var nt=s[W];if(vt=a[W],s.hasOwnProperty(W)&&(nt!=null||vt!=null))switch(W){case"type":nt!==vt&&(Ue=!0),f=nt;break;case"name":nt!==vt&&(Ue=!0),u=nt;break;case"checked":nt!==vt&&(Ue=!0),Z=nt;break;case"defaultChecked":nt!==vt&&(Ue=!0),rt=nt;break;case"value":nt!==vt&&(Ue=!0),_=nt;break;case"defaultValue":nt!==vt&&(Ue=!0),b=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(r(137,n));break;default:nt!==vt&&He(t,n,W,nt,s,vt)}}uf(t,_,b,O,Z,rt,f,u);return;case"select":nt=_=b=W=null;for(f in a)if(O=a[f],a.hasOwnProperty(f)&&O!=null)switch(f){case"value":break;case"multiple":nt=O;default:s.hasOwnProperty(f)||He(t,n,f,null,s,O)}for(u in s)if(f=s[u],O=a[u],s.hasOwnProperty(u)&&(f!=null||O!=null))switch(u){case"value":f!==O&&(Ue=!0),W=f;break;case"defaultValue":f!==O&&(Ue=!0),b=f;break;case"multiple":f!==O&&(Ue=!0),_=f;default:f!==O&&He(t,n,u,f,s,O)}n=b,a=_,s=nt,W!=null?as(t,!!a,W,!1):!!s!=!!a&&(n!=null?as(t,!!a,n,!0):as(t,!!a,a?[]:"",!1));return;case"textarea":nt=W=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!s.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:He(t,n,b,null,s,u)}for(_ in s)if(u=s[_],f=a[_],s.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":u!==f&&(Ue=!0),W=u;break;case"defaultValue":u!==f&&(Ue=!0),nt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&He(t,n,_,u,s,f)}Im(t,W,nt);return;case"option":for(var Lt in a)W=a[Lt],a.hasOwnProperty(Lt)&&W!=null&&!s.hasOwnProperty(Lt)&&(Lt==="selected"?t.selected=!1:He(t,n,Lt,null,s,W));for(O in s)W=s[O],nt=a[O],s.hasOwnProperty(O)&&W!==nt&&(W!=null||nt!=null)&&(O==="selected"?(W!==nt&&(Ue=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol"):He(t,n,O,W,s,nt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in a)W=a[jt],a.hasOwnProperty(jt)&&W!=null&&!s.hasOwnProperty(jt)&&He(t,n,jt,null,s,W);for(Z in s)if(W=s[Z],nt=a[Z],s.hasOwnProperty(Z)&&W!==nt&&(W!=null||nt!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(r(137,n));break;default:He(t,n,Z,W,s,nt)}return;default:if(ff(n)){for(var de in a)W=a[de],a.hasOwnProperty(de)&&W!==void 0&&!s.hasOwnProperty(de)&&ud(t,n,de,void 0,s,W);for(rt in s)W=s[rt],nt=a[rt],!s.hasOwnProperty(rt)||W===nt||W===void 0&&nt===void 0||ud(t,n,rt,W,s,nt);return}}for(var j in a)W=a[j],a.hasOwnProperty(j)&&W!=null&&!s.hasOwnProperty(j)&&He(t,n,j,null,s,W);for(vt in s)W=s[vt],nt=a[vt],!s.hasOwnProperty(vt)||W===nt||W==null&&nt==null||He(t,n,vt,W,s,nt)}function Y0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function BM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],f=u.transferSize,_=u.initiatorType,b=u.duration;if(f&&b&&Y0(_)){for(_=0,b=u.responseEnd,s+=1;s<a.length;s++){var O=a[s],Z=O.startTime;if(Z>b)break;var rt=O.transferSize,vt=O.initiatorType;rt&&Y0(vt)&&(O=O.responseEnd,_+=rt*(O<b?1:(b-Z)/(O-Z)))}if(--s,n+=8*(f+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var cd=null,fd=null;function rl(t){return t.nodeType===9?t:t.ownerDocument}function W0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function j0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Z0(t,n,a,s){return a=rl(a).createElement(t),a[Dt]=s,a[Wt]=n,Un(a,t,n),De(a),a}function hd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var dd=null;function FM(){var t=window.event;return t&&t.type==="popstate"?t===dd?!1:(dd=t,!0):(dd=null,!1)}var pd=typeof setTimeout=="function"?setTimeout:void 0,HM=typeof clearTimeout=="function"?clearTimeout:void 0,K0=typeof Promise=="function"?Promise:void 0,Q0=typeof requestAnimationFrame=="function"?requestAnimationFrame:pd,GM=typeof queueMicrotask=="function"?queueMicrotask:typeof K0<"u"?function(t){return K0.resolve(null).then(t).catch(VM)}:pd;function VM(t){setTimeout(function(){throw t})}function Ja(t){return t==="head"}function J0(t,n){var a=n,s=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(u),Vs(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Md(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Md(a);for(var f=a.firstChild;f;){var _=f.nextSibling,b=f.nodeName;f[Le]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&Md(t.ownerDocument.body);a=u}while(a);Vs(n)}function $0(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function t_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var u=s=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function e_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function XM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function md(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return XM(n,a,t)}function kM(t){return t.documentElement.clientHeight}function qM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function YM(t,n,a,s,u,f,_,b,O){var Z=n.nodeType===9?n:n.ownerDocument;try{var rt=Z.startViewTransition({update:function(){var W=Z.defaultView,nt=W.navigation&&W.navigation.transition,Lt=Z.fonts.status;s();var jt=[];if(Lt==="loaded"&&(kM(Z),Z.fonts.status==="loading"&&jt.push(Z.fonts.ready)),Lt=jt.length,t!==null)for(var de=t.suspenseyImages,j=0,H=0;H<de.length;H++){var tt=de[H];if(!tt.complete){var mt=tt.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<W.innerHeight&&mt.left<W.innerWidth){if(j+=M_(tt),j>nc){jt.length=Lt;break}tt=new Promise(qM.bind(tt)),jt.push(tt)}}}if(0<jt.length)return W=Promise.race([Promise.all(jt),new Promise(function(Xt){return setTimeout(Xt,500)})]).then(u,u),(nt?Promise.allSettled([nt.finished,W]):W).then(f,f);if(u(),nt)return nt.finished.then(f,f);f()},types:a});Z.__reactViewTransition=rt;var vt=[];return rt.ready.then(function(){for(var W=Z.documentElement.getAnimations({subtree:!0}),nt=0;nt<W.length;nt++){var Lt=W[nt],jt=Lt.effect,de=jt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){vt.push(Lt),Lt=jt.getKeyframes();for(var j=de=void 0,H=!0,tt=0;tt<Lt.length;tt++){var mt=Lt[tt],Xt=mt.width;if(de===void 0)de=Xt;else if(de!==Xt){H=!1;break}if(Xt=mt.height,j===void 0)j=Xt;else if(j!==Xt){H=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}H&&de!==void 0&&j!==void 0&&(jt.setKeyframes(Lt),H=getComputedStyle(jt.target,jt.pseudoElement),H.width!==de||H.height!==j)&&(H=Lt[0],H.width=de,H.height=j,H=Lt[Lt.length-1],H.width=de,H.height=j,jt.setKeyframes(Lt))}}_()},function(W){Z.__reactViewTransition===rt&&(Z.__reactViewTransition=null);try{typeof W=="object"&&W!==null&&W.name==="InvalidStateError"&&(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null),W!==null&&O(W)}finally{s(),u(),_()}}),rt.finished.finally(function(){for(var W=0;W<vt.length;W++)vt[W].cancel();Z.__reactViewTransition===rt&&(Z.__reactViewTransition=null),b()}),rt}catch{return s(),u(),_(),null}}function Fr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Fr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:I({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Fr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&s.push(a[u])}return s},Fr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function n_(t){return{name:t,group:new Fr("group",t),imagePair:new Fr("image-pair",t),old:new Fr("old",t),new:new Fr("new",t)}}function oi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}oi.prototype.addEventListener=function(t,n,a){var s=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(a_(f,t,n,a)===-1){var _=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(O){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,O):n.handleEvent(O)}),s!==null&&(u=_.removeEventListener.bind(_,t,n,a),s.addEventListener("abort",u,{once:!0}),u=s.removeEventListener.bind(s,"abort",u)),s=Ps(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:u}),m(this._fragmentFiber.child,!1,WM,t,b,s)}this._eventListeners=f}};function WM(t,n,a,s){return M(t).addEventListener(n,a,s),!1}oi.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=a_(s,t,n,a),n!==-1)){var u=s[n];a=u.attachedListener;var f=u.cleanup;u=Ps(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,jM,t,a,u),s.splice(n,1),f!==null&&f()}};function jM(t,n,a,s){return M(t).removeEventListener(n,a,s),!1}function Ps(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function i_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function a_(t,n,a,s){if(t.length===0)return-1;s=i_(s);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&i_(f.optionsOrUseCapture)===s)return u}return-1}oi.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];s.addEventListener(f.type,f.attachedListener,Ps(f.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],s.removeEventListener(f.type,f.attachedListener,Ps(f.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},oi.prototype.focus=function(t){m(this._fragmentFiber.child,!0,r_,t,void 0,void 0)};function r_(t,n){return t.tag===6?!1:(t=M(t),sE(t,n))}oi.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,gd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!r_(n[a],t);a--);};function gd(t,n){return n.push(t),!1}oi.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=M(t),t=rl(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,ZM,t,void 0,void 0))};function ZM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}oi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,KM,t,void 0,void 0)};function KM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}oi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,QM,t,void 0,void 0);for(var a=n=0;a<Di.length;a++){var s=Di[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Di[n++]=s}Di.length=n}};function QM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Di=[],vd=!1;function JM(t,n,a){Di.push({fragmentInstance:t,observer:n,instance:a}),vd||(vd=!0,oE(function(){vd=!1;var s=Di;Di=[];for(var u=0;u<s.length;u++){var f=s[u];f.observer.unobserve(f.instance)}}))}oi.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,$M,t,void 0,void 0),t};function $M(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}oi.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},oi.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,gd,a,void 0,void 0);var s=M(n);if(a.length===0){if(a=s,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=s=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:s;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),b=u.compareDocumentPosition(t),O=_&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=s&&f&&_&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||f&&u===t||O||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||tE(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function tE(t,n,a,s,u){var f=Oe(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=y(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=P(a,f,F),n===null?n=!1:(m(n,!0,N,f,a),f=x,x=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===s)&&(n=P(s,f,F),n===null?n=!1:(m(n,!0,D,f,s),f=x,L=x=null,n=f!==null)),n):!1}function s_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}oi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,gd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=E(this._fragmentFiber);if(s=a?s[1]||s[0]||y(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=M(s),s_(t,a);return}if(s=M(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var u=n[s];u.tag===6?(u=M(u),s_(u,a)):M(u).scrollIntoView(t),s+=a?-1:1}};function eE(t,n){return t=M(t),o_(t,n),!1}function o_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function l_(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.addEventListener(u.type,u.attachedListener,Ps(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var _=0,b=0;b<Di.length;b++){var O=Di[b];(O.fragmentInstance!==n||O.observer!==f||O.instance!==t)&&(Di[_++]=O)}Di.length=_,f.observe(t)}),o_(t,n))}function nE(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.removeEventListener(u.type,u.attachedListener,Ps(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?JM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function _d(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":_d(a),ne(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function iE(t,n,a,s){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Le])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Si(t.nextSibling),t===null)break}return null}function aE(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Si(t.nextSibling),t===null))return null;return t}function u_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Si(t.nextSibling),t===null))return null;return t}function yd(t){return t.data==="$?"||t.data==="$~"}function xd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function rE(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Si(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Sd=null;function c_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Si(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function f_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function sE(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function oE(t){Q0(function(){Q0(function(n){return t(n)})})}function h_(t,n,a){switch(n=rl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function d_(t,n,a){for(var s in a){var u=a[s];a.hasOwnProperty(s)&&u!=null&&He(t,n,s,null,PM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Fi&&(t.onclick=null),ne(t)}function Md(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ne(t)}var Mi=new Map,p_=new Set;function sl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var va=zt.d;zt.d={f:lE,r:uE,D:cE,C:fE,L:hE,m:dE,X:mE,S:pE,M:gE};function lE(){var t=va.f(),n=Wu();return t||n}function uE(t){var n=ge(t);n!==null&&n.tag===5&&n.type==="form"?gv(n):va.r(t)}var Is=typeof document>"u"?null:document;function m_(t,n,a){var s=Is;if(s&&typeof n=="string"&&n){var u=pi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),p_.has(u)||(p_.add(u),t={rel:t,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),Un(n,"link",t),De(n),s.head.appendChild(n)))}}function cE(t){va.D(t),m_("dns-prefetch",t,null)}function fE(t,n){va.C(t,n),m_("preconnect",t,n)}function hE(t,n,a){va.L(t,n,a);var s=Is;if(s&&t&&n){var u='link[rel="preload"][as="'+pi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+pi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+pi(a.imageSizes)+'"]')):u+='[href="'+pi(t)+'"]';var f=u;switch(n){case"style":f=Bs(t);break;case"script":f=Fs(t)}if(!(Mi.has(f)||(t=I({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Mi.set(f,t),s.querySelector(u)!==null||n==="style"&&s.querySelector(ol(f))||n==="script"&&s.querySelector(ll(f))))){var _=s.createElement("link");Un(_,"link",t),n==="style"&&(_[we]=!0,_.onload=_.onerror=function(){Ua(_)}),De(_),s.head.appendChild(_)}}}function dE(t,n){va.m(t,n);var a=Is;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+pi(s)+'"][href="'+pi(t)+'"]',f=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Fs(t)}if(!Mi.has(f)&&(t=I({rel:"modulepreload",href:t},n),Mi.set(f,t),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ll(f)))return}s=a.createElement("link"),Un(s,"link",t),De(s),a.head.appendChild(s)}}}function pE(t,n,a){va.S(t,n,a);var s=Is;if(s&&t){var u=$n(s).hoistableStyles,f=Bs(t);n=n||"default";var _=u.get(f);if(!_){var b={loading:0,preload:null};if(_=s.querySelector(ol(f)))b.loading=5;else{t=I({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Mi.get(f))&&Ed(t,a);var O=_=s.createElement("link");De(O),Un(O,"link",t),O._p=new Promise(function(Z,rt){O.onload=Z,O.onerror=rt}),O.addEventListener("load",function(){b.loading|=1}),O.addEventListener("error",function(){b.loading|=2}),b.loading|=4,tc(_,n,s)}_={type:"stylesheet",instance:_,count:1,state:b},u.set(f,_)}}}function mE(t,n){va.X(t,n);var a=Is;if(a&&t){var s=$n(a).hoistableScripts,u=Fs(t),f=s.get(u);f||(f=a.querySelector(ll(u)),f||(t=I({src:t,async:!0},n),(n=Mi.get(u))&&Td(t,n),f=a.createElement("script"),De(f),Un(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function gE(t,n){va.M(t,n);var a=Is;if(a&&t){var s=$n(a).hoistableScripts,u=Fs(t),f=s.get(u);f||(f=a.querySelector(ll(u)),f||(t=I({src:t,async:!0,type:"module"},n),(n=Mi.get(u))&&Td(t,n),f=a.createElement("script"),De(f),Un(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function g_(t,n,a,s){var u=(u=Ye.current)?sl(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Bs(a.href),n=$n(u).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Bs(a.href);var f=$n(u).hoistableStyles,_=f.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=u.querySelector(ol(t)))?f._p||(_.instance=f,_.state.loading=5):(f=Mi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Mi.set(t,f)),vE(u,t,f,_.state))),n&&s===null)throw Error(r(528,""));return _}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Fs(a),n=$n(u).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Bs(t){return'href="'+pi(t)+'"'}function ol(t){return'link[rel="stylesheet"]['+t+"]"}function v_(t){return I({},t,{"data-precedence":t.precedence,precedence:null})}function vE(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[we]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[we]=!0,n.onload=n.onerror=Ua.bind(null,n),Un(n,"link",a),De(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Fs(t){return'[src="'+pi(t)+'"]'}function ll(t){return"script[async]"+t}function __(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+pi(a.href)+'"]');if(s)return n.instance=s,De(s),s;var u=I({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),De(s),Un(s,"style",u),tc(s,a.precedence,t),n.instance=s;case"stylesheet":u=Bs(a.href);var f=t.querySelector(ol(u));if(f)return n.state.loading|=4,n.instance=f,De(f),f;s=v_(a),(u=Mi.get(u))&&Ed(s,u),f=(t.ownerDocument||t).createElement("link"),De(f);var _=f;return _._p=new Promise(function(b,O){_.onload=b,_.onerror=O}),Un(f,"link",s),n.state.loading|=4,tc(f,a.precedence,t),n.instance=f;case"script":return f=Fs(a.src),(u=t.querySelector(ll(f)))?(n.instance=u,De(u),u):(s=a,(u=Mi.get(f))&&(s=I({},a),Td(s,u)),t=t.ownerDocument||t,u=t.createElement("script"),De(u),Un(u,"link",s),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,tc(s,a.precedence,t));return n.instance}function tc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,f=u,_=0;_<s.length;_++){var b=s[_];if(b.dataset.precedence===n)f=b;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Ed(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Td(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var ec=null;function y_(t,n,a){if(ec===null){var s=new Map,u=ec=new Map;u.set(a,s)}else u=ec,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Le]||f[Dt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var b=s.get(_);b?b.push(f):s.set(_,[f])}}return s}function bd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function _E(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function x_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function S_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function M_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function E_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=M_(n),t.suspenseyImages.push(n)),t=SE.bind(t),n.decode().then(t,t))}function yE(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Bs(s.href),f=n.querySelector(ol(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ul.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,De(f);return}f=n.ownerDocument||n,s=v_(s),(u=Mi.get(u))&&Ed(s,u),f=f.createElement("link"),De(f);var _=f;_._p=new Promise(function(b,O){_.onload=b,_.onerror=O}),Un(f,"link",s),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ul.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var nc=0;function xE(t,n){return t.stylesheets&&t.count===0&&ac(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&ac(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&nc===0&&(nc=62500*BM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ac(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>nc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function T_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ac(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ul(){this.count--,T_(this)}function SE(){this.imgCount--,T_(this)}var ic=null;function ac(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ic=new Map,n.forEach(ME,t),ic=null,ul.call(t))}function ME(t,n){if(!(n.state.loading&4)){var a=ic.get(t);if(a)var s=a.get(null);else{a=new Map,ic.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),s=_)}s&&a.set(null,s)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||s,f===s&&a.set(null,u),a.set(_,u),this.count++,s=ul.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Hs={$$typeof:ft,Provider:null,Consumer:null,_currentValue:z,_currentValue2:z,_threadCount:0};function EE(t,n,a,s,u,f,_,b,O){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=To(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=To(0),this.hiddenUpdates=To(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=O,this.transitionTypes=null,this.incompleteTransitions=new Map}function b_(t,n,a,s,u,f,_,b,O,Z,rt,vt){return t=new EE(t,n,a,_,O,Z,rt,vt,b),n=1,f===!0&&(n|=24),f=Yn(3,null,null,n),t.current=f,f.stateNode=t,n=Hf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},kf(f),t}function A_(t){return t?(t=hs,t):hs}function R_(t,n,a,s,u,f){u=A_(u),s.context===null?s.context=u:s.pendingContext=u,s=Ha(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=Ga(t,s,n),a!==null&&(Kn(a,t,n),Ho(a,t,n))}function C_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Ad(t,n){C_(t,n),(t=t.alternate)&&C_(t,n)}function w_(t){if(t.tag===13||t.tag===31){var n=Mr(t,67108864);n!==null&&Kn(n,t,67108864),Ad(t,67108864)}}function D_(t){if(t.tag===13||t.tag===31){var n=si();n=ut(n);var a=Mr(t,n);a!==null&&Kn(a,t,n),Ad(t,n)}}var Gs=!0;function TE(t,n,a,s){var u=xt.T;xt.T=null;var f=zt.p;try{zt.p=2,Rd(t,n,a,s)}finally{zt.p=f,xt.T=u}}function bE(t,n,a,s){var u=xt.T;xt.T=null;var f=zt.p;try{zt.p=8,Rd(t,n,a,s)}finally{zt.p=f,xt.T=u}}function Rd(t,n,a,s){if(Gs){var u=Cd(s);if(u===null)ld(t,n,s,rc,a),N_(t,s);else if(RE(u,t,n,a,s))s.stopPropagation();else if(N_(t,s),n&4&&-1<AE.indexOf(t)){for(;u!==null;){var f=ge(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=di(f.pendingLanes);if(_!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;_;){var O=1<<31-On(_);b.entanglements[1]|=O,_&=~O}Zi(f),(ze&6)===0&&(ku=X()+500,nl(0))}}break;case 31:case 13:b=Mr(f,2),b!==null&&Kn(b,f,2),Wu(),Ad(f,2)}if(f=Cd(s),f===null&&ld(t,n,s,rc,a),f===u)break;u=f}u!==null&&s.stopPropagation()}else ld(t,n,s,null,a)}}function Cd(t){return t=df(t),wd(t)}var rc=null;function wd(t){if(rc=null,t=Oe(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return rc=t,null}function U_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ct()){case Nt:return 2;case kt:return 8;case bt:case St:return 32;case Zt:return 268435456;default:return 32}default:return 32}}var Dd=!1,$a=null,tr=null,er=null,cl=new Map,fl=new Map,nr=[],AE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function N_(t,n){switch(t){case"focusin":case"focusout":$a=null;break;case"dragenter":case"dragleave":tr=null;break;case"mouseover":case"mouseout":er=null;break;case"pointerover":case"pointerout":cl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":fl.delete(n.pointerId)}}function hl(t,n,a,s,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[u]},n!==null&&(n=ge(n),n!==null&&w_(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function RE(t,n,a,s,u){switch(n){case"focusin":return $a=hl($a,t,n,a,s,u),!0;case"dragenter":return tr=hl(tr,t,n,a,s,u),!0;case"mouseover":return er=hl(er,t,n,a,s,u),!0;case"pointerover":var f=u.pointerId;return cl.set(f,hl(cl.get(f)||null,t,n,a,s,u)),!0;case"gotpointercapture":return f=u.pointerId,fl.set(f,hl(fl.get(f)||null,t,n,a,s,u)),!0}return!1}function L_(t){var n=Oe(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Bt(t.priority,function(){D_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Bt(t.priority,function(){D_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function sc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Cd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);hf=s,a.target.dispatchEvent(s),hf=null}else return n=ge(a),n!==null&&w_(n),t.blockedOn=a,!1;n.shift()}return!0}function O_(t,n,a){sc(t)&&a.delete(n)}function CE(){Dd=!1,$a!==null&&sc($a)&&($a=null),tr!==null&&sc(tr)&&(tr=null),er!==null&&sc(er)&&(er=null),cl.forEach(O_),fl.forEach(O_)}function oc(t,n){t.blockedOn===n&&(t.blockedOn=null,Dd||(Dd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,CE)))}var lc=null;function z_(t){lc!==t&&(lc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){lc===t&&(lc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],u=t[n+2];if(typeof s!="function"){if(wd(s||a)===null)continue;break}var f=ge(a);f!==null&&(t.splice(n,3),n-=3,fh(f,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function Vs(t){function n(O){return oc(O,t)}$a!==null&&oc($a,t),tr!==null&&oc(tr,t),er!==null&&oc(er,t),cl.forEach(n),fl.forEach(n);for(var a=0;a<nr.length;a++){var s=nr[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<nr.length&&(a=nr[0],a.blockedOn===null);)L_(a),a.blockedOn===null&&nr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],f=a[s+1],_=u[Wt]||null;if(typeof f=="function")_||z_(a);else if(_){var b=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[Wt]||null)b=_.formAction;else if(wd(u)!==null)continue}else b=_.action;typeof b=="function"?a[s+1]=b:(a.splice(s,3),s-=3),z_(a)}}}function P_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Ud(t){this._internalRoot=t}uc.prototype.render=Ud.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=si();R_(a,s,t,n,null,null)},uc.prototype.unmount=Ud.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;R_(t.current,2,null,t,null,null),Wu(),n[ie]=null}};function uc(t){this._internalRoot=t}uc.prototype.unstable_scheduleHydration=function(t){if(t){var n=At();t={blockedOn:null,target:t,priority:n};for(var a=0;a<nr.length&&n!==0&&n<nr[a].priority;a++);nr.splice(a,0,t),a===0&&L_(t)}};var I_=e.version;if(I_!=="19.3.1")throw Error(r(527,I_,"19.3.1"));zt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var wE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:xt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var cc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!cc.isDisabled&&cc.supportsFiber)try{be=cc.inject(wE),tn=cc}catch{}}return pl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",u=Av,f=Rv,_=Cv;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=b_(t,1,!1,null,null,a,s,null,u,f,_,P_),t[ie]=n.current,od(t),new Ud(n)},pl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,u="",f=Av,_=Rv,b=Cv,O=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(O=a.formState)),n=b_(t,1,!0,n,a??null,s,u,O,f,_,b,P_),n.context=A_(null),a=n.current,s=si(),s=ut(s),u=Ha(s),u.callback=null,Ga(a,u,s),a=s,n.current.lanes=a,yr(n,a),Zi(n),t[ie]=n.current,od(t),new uc(n)},pl.version="19.3.1",pl}var j_;function VE(){if(j_)return Od.exports;j_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Od.exports=GE(),Od.exports}var XE=VE();const kE=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),sx=(...o)=>o.filter((e,i,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===i).join(" ").trim();var qE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const YE=un.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:l="",children:c,iconNode:h,...d},g)=>un.createElement("svg",{ref:g,...qE,width:e,height:e,stroke:o,strokeWidth:r?Number(i)*24/Number(e):i,className:sx("lucide",l),...d},[...h.map(([p,v])=>un.createElement(p,v)),...Array.isArray(c)?c:[c]]));const pr=(o,e)=>{const i=un.forwardRef(({className:r,...l},c)=>un.createElement(YE,{ref:c,iconNode:e,className:sx(`lucide-${kE(o)}`,r),...l}));return i.displayName=`${o}`,i};const Bd=pr("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);const WE=pr("Instagram",[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]]);const jE=pr("Linkedin",[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]]);const ox=pr("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);const lx=pr("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);const ux=pr("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);const ZE=pr("SendHorizontal",[["path",{d:"M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z",key:"117uat"}],["path",{d:"M6 12h16",key:"s4cdu5"}]]);const KE=pr("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]),cx=matchMedia("(prefers-reduced-motion: reduce)"),Ca={topic:0,part:-1,item:-1,turn:0,sent:-5e3,failed:-1,count:3,version:0};function lw(){return!cx.matches}function xo(){Ca.version++,window.dispatchEvent(new Event("exhibit-change"))}cx.addEventListener("change",xo);const Xs=navigator.maxTouchPoints>0&&devicePixelRatio>=1.5;function QE(){let o=0,e=0,i=1;return r=>r>=180||r<=0?(o=e=0,i):(o=r>38?o+1:Math.max(0,o-2),e=r<21?e+1:Math.max(0,e-4),(o>=16||e>=150)&&(i=Math.min(1,Math.max(.8,i+(o>=16?-.1:.1))),o=e=0),i)}const gm="180",JE=0,Z_=1,$E=2,fx=1,tT=2,Ea=3,dr=0,Jn=1,Ta=2,fr=0,fo=1,jr=2,K_=3,Q_=4,eT=5,Zr=100,nT=101,iT=102,aT=103,rT=104,sT=200,oT=201,lT=202,uT=203,Ep=204,Tp=205,cT=206,fT=207,hT=208,dT=209,pT=210,mT=211,gT=212,vT=213,_T=214,bp=0,Ap=1,Rp=2,mo=3,Cp=4,wp=5,Dp=6,Up=7,hx=0,yT=1,xT=2,hr=0,ST=1,MT=2,ET=3,TT=4,bT=5,AT=6,RT=7,dx=300,go=301,vo=302,Np=303,Lp=304,nf=306,wl=1e3,Qr=1001,Op=1002,fi=1003,CT=1004,fc=1005,Pi=1006,Fd=1007,Jr=1008,$i=1009,px=1010,mx=1011,Dl=1012,vm=1013,$r=1014,Qi=1015,Il=1016,_m=1017,ym=1018,Ul=1020,gx=35902,vx=35899,_x=1021,yx=1022,Ii=1023,Nl=1026,Ll=1027,af=1028,xm=1029,xx=1030,Sm=1031,Mm=1033,kc=33776,qc=33777,Yc=33778,Wc=33779,zp=35840,Pp=35841,Ip=35842,Bp=35843,Fp=36196,Hp=37492,Gp=37496,Vp=37808,Xp=37809,kp=37810,qp=37811,Yp=37812,Wp=37813,jp=37814,Zp=37815,Kp=37816,Qp=37817,Jp=37818,$p=37819,tm=37820,em=37821,nm=36492,im=36494,am=36495,rm=36283,sm=36284,om=36285,lm=36286,wT=3200,DT=3201,Sx=0,UT=1,cr="",Ti="srgb",_o="srgb-linear",Qc="linear",ke="srgb",ks=7680,J_=519,NT=512,LT=513,OT=514,Mx=515,zT=516,PT=517,IT=518,BT=519,um=35044,FT=35048,$_="300 es",Ji=2e3,Jc=2001;class So{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ty=1234567;const ho=Math.PI/180,Ol=180/Math.PI;function Aa(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[i&63|128]+In[i>>8&255]+"-"+In[i>>16&255]+In[i>>24&255]+In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]).toLowerCase()}function _e(o,e,i){return Math.max(e,Math.min(i,o))}function Em(o,e){return(o%e+e)%e}function HT(o,e,i,r,l){return r+(o-e)*(l-r)/(i-e)}function GT(o,e,i){return o!==e?(i-o)/(e-o):0}function Al(o,e,i){return(1-i)*o+i*e}function VT(o,e,i,r){return Al(o,e,1-Math.exp(-i*r))}function XT(o,e=1){return e-Math.abs(Em(o,e*2)-e)}function kT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function qT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function YT(o,e){return o+Math.floor(Math.random()*(e-o+1))}function WT(o,e){return o+Math.random()*(e-o)}function jT(o){return o*(.5-Math.random())}function ZT(o){o!==void 0&&(ty=o);let e=ty+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function KT(o){return o*ho}function QT(o){return o*Ol}function JT(o){return(o&o-1)===0&&o!==0}function $T(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function t1(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function e1(o,e,i,r,l){const c=Math.cos,h=Math.sin,d=c(i/2),g=h(i/2),p=c((e+r)/2),v=h((e+r)/2),m=c((e-r)/2),y=h((e-r)/2),S=c((r-e)/2),E=h((r-e)/2);switch(l){case"XYX":o.set(d*v,g*m,g*y,d*p);break;case"YZY":o.set(g*y,d*v,g*m,d*p);break;case"ZXZ":o.set(g*m,g*y,d*v,d*p);break;case"XZX":o.set(d*v,g*E,g*S,d*p);break;case"YXY":o.set(g*S,d*v,g*E,d*p);break;case"ZYZ":o.set(g*E,g*S,d*v,d*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function zi(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ge(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const n1={DEG2RAD:ho,RAD2DEG:Ol,generateUUID:Aa,clamp:_e,euclideanModulo:Em,mapLinear:HT,inverseLerp:GT,lerp:Al,damp:VT,pingpong:XT,smoothstep:kT,smootherstep:qT,randInt:YT,randFloat:WT,randFloatSpread:jT,seededRandom:ZT,degToRad:KT,radToDeg:QT,isPowerOfTwo:JT,ceilPowerOfTwo:$T,floorPowerOfTwo:t1,setQuaternionFromProperEuler:e1,normalize:Ge,denormalize:zi};class $t{constructor(e=0,i=0){$t.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(_e(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*r-h*l+e.x,this.y=c*l+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bl{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,h,d){let g=r[l+0],p=r[l+1],v=r[l+2],m=r[l+3];const y=c[h+0],S=c[h+1],E=c[h+2],T=c[h+3];if(d===0){e[i+0]=g,e[i+1]=p,e[i+2]=v,e[i+3]=m;return}if(d===1){e[i+0]=y,e[i+1]=S,e[i+2]=E,e[i+3]=T;return}if(m!==T||g!==y||p!==S||v!==E){let M=1-d;const x=g*y+p*S+v*E+m*T,L=x>=0?1:-1,N=1-x*x;if(N>Number.EPSILON){const F=Math.sqrt(N),P=Math.atan2(F,x*L);M=Math.sin(M*P)/F,d=Math.sin(d*P)/F}const D=d*L;if(g=g*M+y*D,p=p*M+S*D,v=v*M+E*D,m=m*M+T*D,M===1-d){const F=1/Math.sqrt(g*g+p*p+v*v+m*m);g*=F,p*=F,v*=F,m*=F}}e[i]=g,e[i+1]=p,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,l,c,h){const d=r[l],g=r[l+1],p=r[l+2],v=r[l+3],m=c[h],y=c[h+1],S=c[h+2],E=c[h+3];return e[i]=d*E+v*m+g*S-p*y,e[i+1]=g*E+v*y+p*m-d*S,e[i+2]=p*E+v*S+d*y-g*m,e[i+3]=v*E-d*m-g*y-p*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,g=Math.sin,p=d(r/2),v=d(l/2),m=d(c/2),y=g(r/2),S=g(l/2),E=g(c/2);switch(h){case"XYZ":this._x=y*v*m+p*S*E,this._y=p*S*m-y*v*E,this._z=p*v*E+y*S*m,this._w=p*v*m-y*S*E;break;case"YXZ":this._x=y*v*m+p*S*E,this._y=p*S*m-y*v*E,this._z=p*v*E-y*S*m,this._w=p*v*m+y*S*E;break;case"ZXY":this._x=y*v*m-p*S*E,this._y=p*S*m+y*v*E,this._z=p*v*E+y*S*m,this._w=p*v*m-y*S*E;break;case"ZYX":this._x=y*v*m-p*S*E,this._y=p*S*m+y*v*E,this._z=p*v*E-y*S*m,this._w=p*v*m+y*S*E;break;case"YZX":this._x=y*v*m+p*S*E,this._y=p*S*m+y*v*E,this._z=p*v*E-y*S*m,this._w=p*v*m-y*S*E;break;case"XZY":this._x=y*v*m-p*S*E,this._y=p*S*m-y*v*E,this._z=p*v*E+y*S*m,this._w=p*v*m+y*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],h=i[1],d=i[5],g=i[9],p=i[2],v=i[6],m=i[10],y=r+d+m;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(v-g)*S,this._y=(c-p)*S,this._z=(h-l)*S}else if(r>d&&r>m){const S=2*Math.sqrt(1+r-d-m);this._w=(v-g)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(c+p)/S}else if(d>m){const S=2*Math.sqrt(1+d-r-m);this._w=(c-p)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(g+v)/S}else{const S=2*Math.sqrt(1+m-r-d);this._w=(h-l)/S,this._x=(c+p)/S,this._y=(g+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_e(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,h=e._w,d=i._x,g=i._y,p=i._z,v=i._w;return this._x=r*v+h*d+l*p-c*g,this._y=l*v+h*g+c*d-r*p,this._z=c*v+h*p+r*g-l*d,this._w=h*v-r*d-l*g-c*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+r*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=l,this._z=c,this;const g=1-d*d;if(g<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*r+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const p=Math.sqrt(g),v=Math.atan2(p,d),m=Math.sin((1-i)*v)/p,y=Math.sin(i*v)/p;return this._w=h*m+this._w*y,this._x=r*m+this._x*y,this._y=l*m+this._y*y,this._z=c*m+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,i=0,r=0){q.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(ey.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(ey.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,h=e.y,d=e.z,g=e.w,p=2*(h*l-d*r),v=2*(d*i-c*l),m=2*(c*r-h*i);return this.x=i+g*p+h*m-d*v,this.y=r+g*v+d*p-c*m,this.z=l+g*m+c*v-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this.z=_e(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this.z=_e(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,h=i.x,d=i.y,g=i.z;return this.x=l*g-c*d,this.y=c*h-r*g,this.z=r*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Hd.copy(this).projectOnVector(e),this.sub(Hd)}reflect(e){return this.sub(Hd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(_e(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hd=new q,ey=new Bl;class pe{constructor(e,i,r,l,c,h,d,g,p){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,h,d,g,p)}set(e,i,r,l,c,h,d,g,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=g,v[6]=r,v[7]=h,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,h=r[0],d=r[3],g=r[6],p=r[1],v=r[4],m=r[7],y=r[2],S=r[5],E=r[8],T=l[0],M=l[3],x=l[6],L=l[1],N=l[4],D=l[7],F=l[2],P=l[5],I=l[8];return c[0]=h*T+d*L+g*F,c[3]=h*M+d*N+g*P,c[6]=h*x+d*D+g*I,c[1]=p*T+v*L+m*F,c[4]=p*M+v*N+m*P,c[7]=p*x+v*D+m*I,c[2]=y*T+S*L+E*F,c[5]=y*M+S*N+E*P,c[8]=y*x+S*D+E*I,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],g=e[6],p=e[7],v=e[8];return i*h*v-i*d*p-r*c*v+r*d*g+l*c*p-l*h*g}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],g=e[6],p=e[7],v=e[8],m=v*h-d*p,y=d*g-v*c,S=p*c-h*g,E=i*m+r*y+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=m*T,e[1]=(l*p-v*r)*T,e[2]=(d*r-l*h)*T,e[3]=y*T,e[4]=(v*i-l*g)*T,e[5]=(l*c-d*i)*T,e[6]=S*T,e[7]=(r*g-p*i)*T,e[8]=(h*i-r*c)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,h,d){const g=Math.cos(c),p=Math.sin(c);return this.set(r*g,r*p,-r*(g*h+p*d)+h+e,-l*p,l*g,-l*(-p*h+g*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Gd.makeScale(e,i)),this}rotate(e){return this.premultiply(Gd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Gd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gd=new pe;function Ex(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function zl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function i1(){const o=zl("canvas");return o.style.display="block",o}const ny={};function Pl(o){o in ny||(ny[o]=!0,console.warn(o))}function a1(o,e,i){return new Promise(function(r,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}const iy=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ay=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r1(){const o={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===ke&&(l.r=Ra(l.r),l.g=Ra(l.g),l.b=Ra(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===ke&&(l.r=po(l.r),l.g=po(l.g),l.b=po(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===cr?Qc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return Pl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return Pl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[_o]:{primaries:e,whitePoint:r,transfer:Qc,toXYZ:iy,fromXYZ:ay,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ti},outputColorSpaceConfig:{drawingBufferColorSpace:Ti}},[Ti]:{primaries:e,whitePoint:r,transfer:ke,toXYZ:iy,fromXYZ:ay,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ti}}}),o}const Ne=r1();function Ra(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function po(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let qs;class s1{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{qs===void 0&&(qs=zl("canvas")),qs.width=e.width,qs.height=e.height;const l=qs.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=qs}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=zl("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Ra(c[h]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ra(i[r]/255)*255):i[r]=Ra(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let o1=0;class Tm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Aa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Vd(l[h].image)):c.push(Vd(l[h]))}else c=Vd(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function Vd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?s1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let l1=0;const Xd=new q;class Ln extends So{constructor(e=Ln.DEFAULT_IMAGE,i=Ln.DEFAULT_MAPPING,r=Qr,l=Qr,c=Pi,h=Jr,d=Ii,g=$i,p=Ln.DEFAULT_ANISOTROPY,v=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Aa(),this.name="",this.source=new Tm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=g,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xd).x}get height(){return this.source.getSize(Xd).y}get depth(){return this.source.getSize(Xd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wl:e.x=e.x-Math.floor(e.x);break;case Qr:e.x=e.x<0?0:1;break;case Op:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wl:e.y=e.y-Math.floor(e.y);break;case Qr:e.y=e.y<0?0:1;break;case Op:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=dx;Ln.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,r=0,l=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const g=e.elements,p=g[0],v=g[4],m=g[8],y=g[1],S=g[5],E=g[9],T=g[2],M=g[6],x=g[10];if(Math.abs(v-y)<.01&&Math.abs(m-T)<.01&&Math.abs(E-M)<.01){if(Math.abs(v+y)<.1&&Math.abs(m+T)<.1&&Math.abs(E+M)<.1&&Math.abs(p+S+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(p+1)/2,D=(S+1)/2,F=(x+1)/2,P=(v+y)/4,I=(m+T)/4,G=(E+M)/4;return N>D&&N>F?N<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(N),l=P/r,c=I/r):D>F?D<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(D),r=P/l,c=G/l):F<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(F),r=I/c,l=G/c),this.set(r,l,c,i),this}let L=Math.sqrt((M-E)*(M-E)+(m-T)*(m-T)+(y-v)*(y-v));return Math.abs(L)<.001&&(L=1),this.x=(M-E)/L,this.y=(m-T)/L,this.z=(y-v)/L,this.w=Math.acos((p+S+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this.z=_e(this.z,e.z,i.z),this.w=_e(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this.z=_e(this.z,e,i),this.w=_e(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class u1 extends So{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const l={width:e,height:i,depth:r.depth},c=new Ln(l);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:Pi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Tm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ts extends u1{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Tx extends Ln{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=fi,this.minFilter=fi,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class c1 extends Ln{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=fi,this.minFilter=fi,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class es{constructor(e=new q(1/0,1/0,1/0),i=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Ui.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Ui.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Ui.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ui):Ui.fromBufferAttribute(c,h),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),hc.copy(r.boundingBox)),hc.applyMatrix4(e.matrixWorld),this.union(hc)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ml),dc.subVectors(this.max,ml),Ys.subVectors(e.a,ml),Ws.subVectors(e.b,ml),js.subVectors(e.c,ml),ar.subVectors(Ws,Ys),rr.subVectors(js,Ws),Hr.subVectors(Ys,js);let i=[0,-ar.z,ar.y,0,-rr.z,rr.y,0,-Hr.z,Hr.y,ar.z,0,-ar.x,rr.z,0,-rr.x,Hr.z,0,-Hr.x,-ar.y,ar.x,0,-rr.y,rr.x,0,-Hr.y,Hr.x,0];return!kd(i,Ys,Ws,js,dc)||(i=[1,0,0,0,1,0,0,0,1],!kd(i,Ys,Ws,js,dc))?!1:(pc.crossVectors(ar,rr),i=[pc.x,pc.y,pc.z],kd(i,Ys,Ws,js,dc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const _a=[new q,new q,new q,new q,new q,new q,new q,new q],Ui=new q,hc=new es,Ys=new q,Ws=new q,js=new q,ar=new q,rr=new q,Hr=new q,ml=new q,dc=new q,pc=new q,Gr=new q;function kd(o,e,i,r,l){for(let c=0,h=o.length-3;c<=h;c+=3){Gr.fromArray(o,c);const d=l.x*Math.abs(Gr.x)+l.y*Math.abs(Gr.y)+l.z*Math.abs(Gr.z),g=e.dot(Gr),p=i.dot(Gr),v=r.dot(Gr);if(Math.max(-Math.max(g,p,v),Math.min(g,p,v))>d)return!1}return!0}const f1=new es,gl=new q,qd=new q;class ns{constructor(e=new q,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):f1.setFromPoints(e).getCenter(r);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gl.subVectors(e,this.center);const i=gl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(gl,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gl.copy(e.center).add(qd)),this.expandByPoint(gl.copy(e.center).sub(qd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ya=new q,Yd=new q,mc=new q,sr=new q,Wd=new q,gc=new q,jd=new q;class bm{constructor(e=new q,i=new q(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ya)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ya.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ya.copy(this.origin).addScaledVector(this.direction,i),ya.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Yd.copy(e).add(i).multiplyScalar(.5),mc.copy(i).sub(e).normalize(),sr.copy(this.origin).sub(Yd);const c=e.distanceTo(i)*.5,h=-this.direction.dot(mc),d=sr.dot(this.direction),g=-sr.dot(mc),p=sr.lengthSq(),v=Math.abs(1-h*h);let m,y,S,E;if(v>0)if(m=h*g-d,y=h*d-g,E=c*v,m>=0)if(y>=-E)if(y<=E){const T=1/v;m*=T,y*=T,S=m*(m+h*y+2*d)+y*(h*m+y+2*g)+p}else y=c,m=Math.max(0,-(h*y+d)),S=-m*m+y*(y+2*g)+p;else y=-c,m=Math.max(0,-(h*y+d)),S=-m*m+y*(y+2*g)+p;else y<=-E?(m=Math.max(0,-(-h*c+d)),y=m>0?-c:Math.min(Math.max(-c,-g),c),S=-m*m+y*(y+2*g)+p):y<=E?(m=0,y=Math.min(Math.max(-c,-g),c),S=y*(y+2*g)+p):(m=Math.max(0,-(h*c+d)),y=m>0?c:Math.min(Math.max(-c,-g),c),S=-m*m+y*(y+2*g)+p);else y=h>0?-c:c,m=Math.max(0,-(h*y+d)),S=-m*m+y*(y+2*g)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Yd).addScaledVector(mc,y),S}intersectSphere(e,i){ya.subVectors(e.center,this.origin);const r=ya.dot(this.direction),l=ya.dot(ya)-r*r,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=r-h,g=r+h;return g<0?null:d<0?this.at(g,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,h,d,g;const p=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,y=this.origin;return p>=0?(r=(e.min.x-y.x)*p,l=(e.max.x-y.x)*p):(r=(e.max.x-y.x)*p,l=(e.min.x-y.x)*p),v>=0?(c=(e.min.y-y.y)*v,h=(e.max.y-y.y)*v):(c=(e.max.y-y.y)*v,h=(e.min.y-y.y)*v),r>h||c>l||((c>r||isNaN(r))&&(r=c),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-y.z)*m,g=(e.max.z-y.z)*m):(d=(e.max.z-y.z)*m,g=(e.min.z-y.z)*m),r>g||d>l)||((d>r||r!==r)&&(r=d),(g<l||l!==l)&&(l=g),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,ya)!==null}intersectTriangle(e,i,r,l,c){Wd.subVectors(i,e),gc.subVectors(r,e),jd.crossVectors(Wd,gc);let h=this.direction.dot(jd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;sr.subVectors(this.origin,e);const g=d*this.direction.dot(gc.crossVectors(sr,gc));if(g<0)return null;const p=d*this.direction.dot(Wd.cross(sr));if(p<0||g+p>h)return null;const v=-d*sr.dot(jd);return v<0?null:this.at(v/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(e,i,r,l,c,h,d,g,p,v,m,y,S,E,T,M){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,h,d,g,p,v,m,y,S,E,T,M)}set(e,i,r,l,c,h,d,g,p,v,m,y,S,E,T,M){const x=this.elements;return x[0]=e,x[4]=i,x[8]=r,x[12]=l,x[1]=c,x[5]=h,x[9]=d,x[13]=g,x[2]=p,x[6]=v,x[10]=m,x[14]=y,x[3]=S,x[7]=E,x[11]=T,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/Zs.setFromMatrixColumn(e,0).length(),c=1/Zs.setFromMatrixColumn(e,1).length(),h=1/Zs.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,h=Math.cos(r),d=Math.sin(r),g=Math.cos(l),p=Math.sin(l),v=Math.cos(c),m=Math.sin(c);if(e.order==="XYZ"){const y=h*v,S=h*m,E=d*v,T=d*m;i[0]=g*v,i[4]=-g*m,i[8]=p,i[1]=S+E*p,i[5]=y-T*p,i[9]=-d*g,i[2]=T-y*p,i[6]=E+S*p,i[10]=h*g}else if(e.order==="YXZ"){const y=g*v,S=g*m,E=p*v,T=p*m;i[0]=y+T*d,i[4]=E*d-S,i[8]=h*p,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=S*d-E,i[6]=T+y*d,i[10]=h*g}else if(e.order==="ZXY"){const y=g*v,S=g*m,E=p*v,T=p*m;i[0]=y-T*d,i[4]=-h*m,i[8]=E+S*d,i[1]=S+E*d,i[5]=h*v,i[9]=T-y*d,i[2]=-h*p,i[6]=d,i[10]=h*g}else if(e.order==="ZYX"){const y=h*v,S=h*m,E=d*v,T=d*m;i[0]=g*v,i[4]=E*p-S,i[8]=y*p+T,i[1]=g*m,i[5]=T*p+y,i[9]=S*p-E,i[2]=-p,i[6]=d*g,i[10]=h*g}else if(e.order==="YZX"){const y=h*g,S=h*p,E=d*g,T=d*p;i[0]=g*v,i[4]=T-y*m,i[8]=E*m+S,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-p*v,i[6]=S*m+E,i[10]=y-T*m}else if(e.order==="XZY"){const y=h*g,S=h*p,E=d*g,T=d*p;i[0]=g*v,i[4]=-m,i[8]=p*v,i[1]=y*m+T,i[5]=h*v,i[9]=S*m-E,i[2]=E*m-S,i[6]=d*v,i[10]=T*m+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(h1,e,d1)}lookAt(e,i,r){const l=this.elements;return li.subVectors(e,i),li.lengthSq()===0&&(li.z=1),li.normalize(),or.crossVectors(r,li),or.lengthSq()===0&&(Math.abs(r.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),or.crossVectors(r,li)),or.normalize(),vc.crossVectors(li,or),l[0]=or.x,l[4]=vc.x,l[8]=li.x,l[1]=or.y,l[5]=vc.y,l[9]=li.y,l[2]=or.z,l[6]=vc.z,l[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,h=r[0],d=r[4],g=r[8],p=r[12],v=r[1],m=r[5],y=r[9],S=r[13],E=r[2],T=r[6],M=r[10],x=r[14],L=r[3],N=r[7],D=r[11],F=r[15],P=l[0],I=l[4],G=l[8],w=l[12],C=l[1],V=l[5],et=l[9],lt=l[13],ht=l[2],ft=l[6],k=l[10],ct=l[14],K=l[3],Mt=l[7],Tt=l[11],Vt=l[15];return c[0]=h*P+d*C+g*ht+p*K,c[4]=h*I+d*V+g*ft+p*Mt,c[8]=h*G+d*et+g*k+p*Tt,c[12]=h*w+d*lt+g*ct+p*Vt,c[1]=v*P+m*C+y*ht+S*K,c[5]=v*I+m*V+y*ft+S*Mt,c[9]=v*G+m*et+y*k+S*Tt,c[13]=v*w+m*lt+y*ct+S*Vt,c[2]=E*P+T*C+M*ht+x*K,c[6]=E*I+T*V+M*ft+x*Mt,c[10]=E*G+T*et+M*k+x*Tt,c[14]=E*w+T*lt+M*ct+x*Vt,c[3]=L*P+N*C+D*ht+F*K,c[7]=L*I+N*V+D*ft+F*Mt,c[11]=L*G+N*et+D*k+F*Tt,c[15]=L*w+N*lt+D*ct+F*Vt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],h=e[1],d=e[5],g=e[9],p=e[13],v=e[2],m=e[6],y=e[10],S=e[14],E=e[3],T=e[7],M=e[11],x=e[15];return E*(+c*g*m-l*p*m-c*d*y+r*p*y+l*d*S-r*g*S)+T*(+i*g*S-i*p*y+c*h*y-l*h*S+l*p*v-c*g*v)+M*(+i*p*m-i*d*S-c*h*m+r*h*S+c*d*v-r*p*v)+x*(-l*d*v-i*g*m+i*d*y+l*h*m-r*h*y+r*g*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],g=e[6],p=e[7],v=e[8],m=e[9],y=e[10],S=e[11],E=e[12],T=e[13],M=e[14],x=e[15],L=m*M*p-T*y*p+T*g*S-d*M*S-m*g*x+d*y*x,N=E*y*p-v*M*p-E*g*S+h*M*S+v*g*x-h*y*x,D=v*T*p-E*m*p+E*d*S-h*T*S-v*d*x+h*m*x,F=E*m*g-v*T*g-E*d*y+h*T*y+v*d*M-h*m*M,P=i*L+r*N+l*D+c*F;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/P;return e[0]=L*I,e[1]=(T*y*c-m*M*c-T*l*S+r*M*S+m*l*x-r*y*x)*I,e[2]=(d*M*c-T*g*c+T*l*p-r*M*p-d*l*x+r*g*x)*I,e[3]=(m*g*c-d*y*c-m*l*p+r*y*p+d*l*S-r*g*S)*I,e[4]=N*I,e[5]=(v*M*c-E*y*c+E*l*S-i*M*S-v*l*x+i*y*x)*I,e[6]=(E*g*c-h*M*c-E*l*p+i*M*p+h*l*x-i*g*x)*I,e[7]=(h*y*c-v*g*c+v*l*p-i*y*p-h*l*S+i*g*S)*I,e[8]=D*I,e[9]=(E*m*c-v*T*c-E*r*S+i*T*S+v*r*x-i*m*x)*I,e[10]=(h*T*c-E*d*c+E*r*p-i*T*p-h*r*x+i*d*x)*I,e[11]=(v*d*c-h*m*c-v*r*p+i*m*p+h*r*S-i*d*S)*I,e[12]=F*I,e[13]=(v*T*l-E*m*l+E*r*y-i*T*y-v*r*M+i*m*M)*I,e[14]=(E*d*l-h*T*l-E*r*g+i*T*g+h*r*M-i*d*M)*I,e[15]=(h*m*l-v*d*l+v*r*g-i*m*g-h*r*y+i*d*y)*I,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,h=e.x,d=e.y,g=e.z,p=c*h,v=c*d;return this.set(p*h+r,p*d-l*g,p*g+l*d,0,p*d+l*g,v*d+r,v*g-l*h,0,p*g-l*d,v*g+l*h,c*g*g+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,h){return this.set(1,r,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,h=i._y,d=i._z,g=i._w,p=c+c,v=h+h,m=d+d,y=c*p,S=c*v,E=c*m,T=h*v,M=h*m,x=d*m,L=g*p,N=g*v,D=g*m,F=r.x,P=r.y,I=r.z;return l[0]=(1-(T+x))*F,l[1]=(S+D)*F,l[2]=(E-N)*F,l[3]=0,l[4]=(S-D)*P,l[5]=(1-(y+x))*P,l[6]=(M+L)*P,l[7]=0,l[8]=(E+N)*I,l[9]=(M-L)*I,l[10]=(1-(y+T))*I,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let c=Zs.set(l[0],l[1],l[2]).length();const h=Zs.set(l[4],l[5],l[6]).length(),d=Zs.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Ni.copy(this);const p=1/c,v=1/h,m=1/d;return Ni.elements[0]*=p,Ni.elements[1]*=p,Ni.elements[2]*=p,Ni.elements[4]*=v,Ni.elements[5]*=v,Ni.elements[6]*=v,Ni.elements[8]*=m,Ni.elements[9]*=m,Ni.elements[10]*=m,i.setFromRotationMatrix(Ni),r.x=c,r.y=h,r.z=d,this}makePerspective(e,i,r,l,c,h,d=Ji,g=!1){const p=this.elements,v=2*c/(i-e),m=2*c/(r-l),y=(i+e)/(i-e),S=(r+l)/(r-l);let E,T;if(g)E=c/(h-c),T=h*c/(h-c);else if(d===Ji)E=-(h+c)/(h-c),T=-2*h*c/(h-c);else if(d===Jc)E=-h/(h-c),T=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=y,p[12]=0,p[1]=0,p[5]=m,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,c,h,d=Ji,g=!1){const p=this.elements,v=2/(i-e),m=2/(r-l),y=-(i+e)/(i-e),S=-(r+l)/(r-l);let E,T;if(g)E=1/(h-c),T=h/(h-c);else if(d===Ji)E=-2/(h-c),T=-(h+c)/(h-c);else if(d===Jc)E=-1/(h-c),T=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=y,p[1]=0,p[5]=m,p[9]=0,p[13]=S,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Zs=new q,Ni=new qe,h1=new q(0,0,0),d1=new q(1,1,1),or=new q,vc=new q,li=new q,ry=new qe,sy=new Bl;class ta{constructor(e=0,i=0,r=0,l=ta.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],g=l[1],p=l[5],v=l[9],m=l[2],y=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(g,p)):(this._y=Math.atan2(-m,c),this._z=0);break;case"ZXY":this._x=Math.asin(_e(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-m,S),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(g,c));break;case"ZYX":this._y=Math.asin(-_e(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(g,c)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(_e(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-m,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return ry.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ry,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return sy.setFromEuler(this),this.setFromQuaternion(sy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ta.DEFAULT_ORDER="XYZ";class bx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let p1=0;const oy=new q,Ks=new Bl,xa=new qe,_c=new q,vl=new q,m1=new q,g1=new Bl,ly=new q(1,0,0),uy=new q(0,1,0),cy=new q(0,0,1),fy={type:"added"},v1={type:"removed"},Qs={type:"childadded",child:null},Zd={type:"childremoved",child:null};class gn extends So{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=Aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new q,i=new ta,r=new Bl,l=new q(1,1,1);function c(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new qe},normalMatrix:{value:new pe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Ks.setFromAxisAngle(e,i),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,i){return Ks.setFromAxisAngle(e,i),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(ly,e)}rotateY(e){return this.rotateOnAxis(uy,e)}rotateZ(e){return this.rotateOnAxis(cy,e)}translateOnAxis(e,i){return oy.copy(e).applyQuaternion(this.quaternion),this.position.add(oy.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(ly,e)}translateY(e){return this.translateOnAxis(uy,e)}translateZ(e){return this.translateOnAxis(cy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xa.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?_c.copy(e):_c.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),vl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xa.lookAt(vl,_c,this.up):xa.lookAt(_c,vl,this.up),this.quaternion.setFromRotationMatrix(xa),l&&(xa.extractRotation(l.matrixWorld),Ks.setFromRotationMatrix(xa),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fy),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(v1),Zd.child=e,this.dispatchEvent(Zd),Zd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xa.multiply(e.parent.matrixWorld)),e.applyMatrix4(xa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fy),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,e,m1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,g1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let p=0,v=g.length;p<v;p++){const m=g[p];c(e.shapes,m)}else c(e.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,p=this.material.length;g<p;g++)d.push(c(e.materials,this.material[g]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];l.animations.push(c(e.animations,g))}}if(i){const d=h(e.geometries),g=h(e.materials),p=h(e.textures),v=h(e.images),m=h(e.shapes),y=h(e.skeletons),S=h(e.animations),E=h(e.nodes);d.length>0&&(r.geometries=d),g.length>0&&(r.materials=g),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),m.length>0&&(r.shapes=m),y.length>0&&(r.skeletons=y),S.length>0&&(r.animations=S),E.length>0&&(r.nodes=E)}return r.object=l,r;function h(d){const g=[];for(const p in d){const v=d[p];delete v.metadata,g.push(v)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}gn.DEFAULT_UP=new q(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new q,Sa=new q,Kd=new q,Ma=new q,Js=new q,$s=new q,hy=new q,Qd=new q,Jd=new q,$d=new q,tp=new sn,ep=new sn,np=new sn;class ci{constructor(e=new q,i=new q,r=new q){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Li.subVectors(e,i),l.cross(Li);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){Li.subVectors(l,i),Sa.subVectors(r,i),Kd.subVectors(e,i);const h=Li.dot(Li),d=Li.dot(Sa),g=Li.dot(Kd),p=Sa.dot(Sa),v=Sa.dot(Kd),m=h*p-d*d;if(m===0)return c.set(0,0,0),null;const y=1/m,S=(p*g-d*v)*y,E=(h*v-d*g)*y;return c.set(1-S-E,E,S)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,Ma)===null?!1:Ma.x>=0&&Ma.y>=0&&Ma.x+Ma.y<=1}static getInterpolation(e,i,r,l,c,h,d,g){return this.getBarycoord(e,i,r,l,Ma)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(c,Ma.x),g.addScaledVector(h,Ma.y),g.addScaledVector(d,Ma.z),g)}static getInterpolatedAttribute(e,i,r,l,c,h){return tp.setScalar(0),ep.setScalar(0),np.setScalar(0),tp.fromBufferAttribute(e,i),ep.fromBufferAttribute(e,r),np.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(tp,c.x),h.addScaledVector(ep,c.y),h.addScaledVector(np,c.z),h}static isFrontFacing(e,i,r,l){return Li.subVectors(r,i),Sa.subVectors(e,i),Li.cross(Sa).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Li.cross(Sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return ci.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return ci.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let h,d;Js.subVectors(l,r),$s.subVectors(c,r),Qd.subVectors(e,r);const g=Js.dot(Qd),p=$s.dot(Qd);if(g<=0&&p<=0)return i.copy(r);Jd.subVectors(e,l);const v=Js.dot(Jd),m=$s.dot(Jd);if(v>=0&&m<=v)return i.copy(l);const y=g*m-v*p;if(y<=0&&g>=0&&v<=0)return h=g/(g-v),i.copy(r).addScaledVector(Js,h);$d.subVectors(e,c);const S=Js.dot($d),E=$s.dot($d);if(E>=0&&S<=E)return i.copy(c);const T=S*p-g*E;if(T<=0&&p>=0&&E<=0)return d=p/(p-E),i.copy(r).addScaledVector($s,d);const M=v*E-S*m;if(M<=0&&m-v>=0&&S-E>=0)return hy.subVectors(c,l),d=(m-v)/(m-v+(S-E)),i.copy(l).addScaledVector(hy,d);const x=1/(M+T+y);return h=T*x,d=y*x,i.copy(r).addScaledVector(Js,h).addScaledVector($s,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ax={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},lr={h:0,s:0,l:0},yc={h:0,s:0,l:0};function ip(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class xe{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ne.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=Ne.workingColorSpace){return this.r=e,this.g=i,this.b=r,Ne.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=Ne.workingColorSpace){if(e=Em(e,1),i=_e(i,0,1),r=_e(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,h=2*r-c;this.r=ip(h,c,e+1/3),this.g=ip(h,c,e),this.b=ip(h,c,e-1/3)}return Ne.colorSpaceToWorking(this,l),this}setStyle(e,i=Ti){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ti){const r=Ax[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ti){return Ne.workingToColorSpace(Bn.copy(this),e),Math.round(_e(Bn.r*255,0,255))*65536+Math.round(_e(Bn.g*255,0,255))*256+Math.round(_e(Bn.b*255,0,255))}getHexString(e=Ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ne.workingColorSpace){Ne.workingToColorSpace(Bn.copy(this),i);const r=Bn.r,l=Bn.g,c=Bn.b,h=Math.max(r,l,c),d=Math.min(r,l,c);let g,p;const v=(d+h)/2;if(d===h)g=0,p=0;else{const m=h-d;switch(p=v<=.5?m/(h+d):m/(2-h-d),h){case r:g=(l-c)/m+(l<c?6:0);break;case l:g=(c-r)/m+2;break;case c:g=(r-l)/m+4;break}g/=6}return e.h=g,e.s=p,e.l=v,e}getRGB(e,i=Ne.workingColorSpace){return Ne.workingToColorSpace(Bn.copy(this),i),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Ti){Ne.workingToColorSpace(Bn.copy(this),e);const i=Bn.r,r=Bn.g,l=Bn.b;return e!==Ti?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(lr),this.setHSL(lr.h+e,lr.s+i,lr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(lr),e.getHSL(yc);const r=Al(lr.h,yc.h,i),l=Al(lr.s,yc.s,i),c=Al(lr.l,yc.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new xe;xe.NAMES=Ax;let _1=0;class mr extends So{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=Aa(),this.name="",this.type="Material",this.blending=fo,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ep,this.blendDst=Tp,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=J_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==fo&&(r.blending=this.blending),this.side!==dr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ep&&(r.blendSrc=this.blendSrc),this.blendDst!==Tp&&(r.blendDst=this.blendDst),this.blendEquation!==Zr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==J_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const h=[];for(const d in c){const g=c[d];delete g.metadata,h.push(g)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(r.textures=c),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Rx extends mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=hx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new q,xc=new $t;let y1=0;class hi{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y1++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=um,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)xc.fromBufferAttribute(this,i),xc.applyMatrix3(e),this.setXY(i,xc.x,xc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix3(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix4(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyNormalMatrix(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.transformDirection(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=zi(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Ge(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=zi(i,this.array)),i}setX(e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=zi(i,this.array)),i}setY(e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=zi(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=zi(i,this.array)),i}setW(e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Ge(i,this.array),r=Ge(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=Ge(i,this.array),r=Ge(r,this.array),l=Ge(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=Ge(i,this.array),r=Ge(r,this.array),l=Ge(l,this.array),c=Ge(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==um&&(e.usage=this.usage),e}}class Cx extends hi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class wx extends hi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class on extends hi{constructor(e,i,r){super(new Float32Array(e),i,r)}}let x1=0;const Ei=new qe,ap=new gn,to=new q,ui=new es,_l=new es,bn=new q;class An extends So{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ex(e)?wx:Cx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new pe().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,i,r){return Ei.makeTranslation(e,i,r),this.applyMatrix4(Ei),this}scale(e,i,r){return Ei.makeScale(e,i,r),this.applyMatrix4(Ei),this}lookAt(e){return ap.lookAt(e),ap.updateMatrix(),this.applyMatrix4(ap.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new on(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];ui.setFromBufferAttribute(c),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const r=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];_l.setFromBufferAttribute(d),this.morphTargetsRelative?(bn.addVectors(ui.min,_l.min),ui.expandByPoint(bn),bn.addVectors(ui.max,_l.max),ui.expandByPoint(bn)):(ui.expandByPoint(_l.min),ui.expandByPoint(_l.max))}ui.getCenter(r);let l=0;for(let c=0,h=e.count;c<h;c++)bn.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(bn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],g=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)bn.fromBufferAttribute(d,p),g&&(to.fromBufferAttribute(e,p),bn.add(to)),l=Math.max(l,r.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hi(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],g=[];for(let G=0;G<r.count;G++)d[G]=new q,g[G]=new q;const p=new q,v=new q,m=new q,y=new $t,S=new $t,E=new $t,T=new q,M=new q;function x(G,w,C){p.fromBufferAttribute(r,G),v.fromBufferAttribute(r,w),m.fromBufferAttribute(r,C),y.fromBufferAttribute(c,G),S.fromBufferAttribute(c,w),E.fromBufferAttribute(c,C),v.sub(p),m.sub(p),S.sub(y),E.sub(y);const V=1/(S.x*E.y-E.x*S.y);isFinite(V)&&(T.copy(v).multiplyScalar(E.y).addScaledVector(m,-S.y).multiplyScalar(V),M.copy(m).multiplyScalar(S.x).addScaledVector(v,-E.x).multiplyScalar(V),d[G].add(T),d[w].add(T),d[C].add(T),g[G].add(M),g[w].add(M),g[C].add(M))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let G=0,w=L.length;G<w;++G){const C=L[G],V=C.start,et=C.count;for(let lt=V,ht=V+et;lt<ht;lt+=3)x(e.getX(lt+0),e.getX(lt+1),e.getX(lt+2))}const N=new q,D=new q,F=new q,P=new q;function I(G){F.fromBufferAttribute(l,G),P.copy(F);const w=d[G];N.copy(w),N.sub(F.multiplyScalar(F.dot(w))).normalize(),D.crossVectors(P,w);const V=D.dot(g[G])<0?-1:1;h.setXYZW(G,N.x,N.y,N.z,V)}for(let G=0,w=L.length;G<w;++G){const C=L[G],V=C.start,et=C.count;for(let lt=V,ht=V+et;lt<ht;lt+=3)I(e.getX(lt+0)),I(e.getX(lt+1)),I(e.getX(lt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new hi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let y=0,S=r.count;y<S;y++)r.setXYZ(y,0,0,0);const l=new q,c=new q,h=new q,d=new q,g=new q,p=new q,v=new q,m=new q;if(e)for(let y=0,S=e.count;y<S;y+=3){const E=e.getX(y+0),T=e.getX(y+1),M=e.getX(y+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,M),v.subVectors(h,c),m.subVectors(l,c),v.cross(m),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,T),p.fromBufferAttribute(r,M),d.add(v),g.add(v),p.add(v),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(T,g.x,g.y,g.z),r.setXYZ(M,p.x,p.y,p.z)}else for(let y=0,S=i.count;y<S;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),v.subVectors(h,c),m.subVectors(l,c),v.cross(m),r.setXYZ(y+0,v.x,v.y,v.z),r.setXYZ(y+1,v.x,v.y,v.z),r.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)bn.fromBufferAttribute(e,i),bn.normalize(),e.setXYZ(i,bn.x,bn.y,bn.z)}toNonIndexed(){function e(d,g){const p=d.array,v=d.itemSize,m=d.normalized,y=new p.constructor(g.length*v);let S=0,E=0;for(let T=0,M=g.length;T<M;T++){d.isInterleavedBufferAttribute?S=g[T]*d.data.stride+d.offset:S=g[T]*v;for(let x=0;x<v;x++)y[E++]=p[S++]}return new hi(y,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new An,r=this.index.array,l=this.attributes;for(const d in l){const g=l[d],p=e(g,r);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const g=[],p=c[d];for(let v=0,m=p.length;v<m;v++){const y=p[v],S=e(y,r);g.push(S)}i.morphAttributes[d]=g}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,g=h.length;d<g;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const p in g)g[p]!==void 0&&(e[p]=g[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const g in r){const p=r[g];e.data.attributes[g]=p.toJSON(e.data)}const l={};let c=!1;for(const g in this.morphAttributes){const p=this.morphAttributes[g],v=[];for(let m=0,y=p.length;m<y;m++){const S=p[m];v.push(S.toJSON(e.data))}v.length>0&&(l[g]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const c=e.morphAttributes;for(const p in c){const v=[],m=c[p];for(let y=0,S=m.length;y<S;y++)v.push(m[y].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,v=h.length;p<v;p++){const m=h[p];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dy=new qe,Vr=new bm,Sc=new ns,py=new q,Mc=new q,Ec=new q,Tc=new q,rp=new q,bc=new q,my=new q,Ac=new q;class Qn extends gn{constructor(e=new An,i=new Rx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){bc.set(0,0,0);for(let g=0,p=c.length;g<p;g++){const v=d[g],m=c[g];v!==0&&(rp.fromBufferAttribute(m,e),h?bc.addScaledVector(rp,v):bc.addScaledVector(rp.sub(i),v))}i.add(bc)}return i}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Sc.copy(r.boundingSphere),Sc.applyMatrix4(c),Vr.copy(e.ray).recast(e.near),!(Sc.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(Sc,py)===null||Vr.origin.distanceToSquared(py)>(e.far-e.near)**2))&&(dy.copy(c).invert(),Vr.copy(e.ray).applyMatrix4(dy),!(r.boundingBox!==null&&Vr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Vr)))}_computeIntersections(e,i,r){let l;const c=this.geometry,h=this.material,d=c.index,g=c.attributes.position,p=c.attributes.uv,v=c.attributes.uv1,m=c.attributes.normal,y=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,T=y.length;E<T;E++){const M=y[E],x=h[M.materialIndex],L=Math.max(M.start,S.start),N=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let D=L,F=N;D<F;D+=3){const P=d.getX(D),I=d.getX(D+1),G=d.getX(D+2);l=Rc(this,x,e,r,p,v,m,P,I,G),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),T=Math.min(d.count,S.start+S.count);for(let M=E,x=T;M<x;M+=3){const L=d.getX(M),N=d.getX(M+1),D=d.getX(M+2);l=Rc(this,h,e,r,p,v,m,L,N,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(h))for(let E=0,T=y.length;E<T;E++){const M=y[E],x=h[M.materialIndex],L=Math.max(M.start,S.start),N=Math.min(g.count,Math.min(M.start+M.count,S.start+S.count));for(let D=L,F=N;D<F;D+=3){const P=D,I=D+1,G=D+2;l=Rc(this,x,e,r,p,v,m,P,I,G),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),T=Math.min(g.count,S.start+S.count);for(let M=E,x=T;M<x;M+=3){const L=M,N=M+1,D=M+2;l=Rc(this,h,e,r,p,v,m,L,N,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function S1(o,e,i,r,l,c,h,d){let g;if(e.side===Jn?g=r.intersectTriangle(h,c,l,!0,d):g=r.intersectTriangle(l,c,h,e.side===dr,d),g===null)return null;Ac.copy(d),Ac.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(Ac);return p<i.near||p>i.far?null:{distance:p,point:Ac.clone(),object:o}}function Rc(o,e,i,r,l,c,h,d,g,p){o.getVertexPosition(d,Mc),o.getVertexPosition(g,Ec),o.getVertexPosition(p,Tc);const v=S1(o,e,i,r,Mc,Ec,Tc,my);if(v){const m=new q;ci.getBarycoord(my,Mc,Ec,Tc,m),l&&(v.uv=ci.getInterpolatedAttribute(l,d,g,p,m,new $t)),c&&(v.uv1=ci.getInterpolatedAttribute(c,d,g,p,m,new $t)),h&&(v.normal=ci.getInterpolatedAttribute(h,d,g,p,m,new q),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:g,c:p,normal:new q,materialIndex:0};ci.getNormal(Mc,Ec,Tc,y.normal),v.face=y,v.barycoord=m}return v}class Fl extends An{constructor(e=1,i=1,r=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const g=[],p=[],v=[],m=[];let y=0,S=0;E("z","y","x",-1,-1,r,i,e,h,c,0),E("z","y","x",1,-1,r,i,-e,h,c,1),E("x","z","y",1,1,e,r,i,l,h,2),E("x","z","y",1,-1,e,r,-i,l,h,3),E("x","y","z",1,-1,e,i,r,l,c,4),E("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(g),this.setAttribute("position",new on(p,3)),this.setAttribute("normal",new on(v,3)),this.setAttribute("uv",new on(m,2));function E(T,M,x,L,N,D,F,P,I,G,w){const C=D/I,V=F/G,et=D/2,lt=F/2,ht=P/2,ft=I+1,k=G+1;let ct=0,K=0;const Mt=new q;for(let Tt=0;Tt<k;Tt++){const Vt=Tt*V-lt;for(let re=0;re<ft;re++){const Se=re*C-et;Mt[T]=Se*L,Mt[M]=Vt*N,Mt[x]=ht,p.push(Mt.x,Mt.y,Mt.z),Mt[T]=0,Mt[M]=0,Mt[x]=P>0?1:-1,v.push(Mt.x,Mt.y,Mt.z),m.push(re/I),m.push(1-Tt/G),ct+=1}}for(let Tt=0;Tt<G;Tt++)for(let Vt=0;Vt<I;Vt++){const re=y+Vt+ft*Tt,Se=y+Vt+ft*(Tt+1),B=y+(Vt+1)+ft*(Tt+1),dt=y+(Vt+1)+ft*Tt;g.push(re,Se,dt),g.push(Se,B,dt),K+=6}d.addGroup(S,K,w),S+=K,y+=ct}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function yo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function qn(o){const e={};for(let i=0;i<o.length;i++){const r=yo(o[i]);for(const l in r)e[l]=r[l]}return e}function M1(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Dx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ne.workingColorSpace}const E1={clone:yo,merge:qn};var T1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ea extends mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T1,this.fragmentShader=b1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=M1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Ux extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ur=new q,gy=new $t,vy=new $t;class Oi extends Ux{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Ol*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ol*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,i){return this.getViewBounds(e,gy,vy),i.subVectors(vy,gy)}setViewOffset(e,i,r,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(ho*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const g=h.fullWidth,p=h.fullHeight;c+=h.offsetX*l/g,i-=h.offsetY*r/p,l*=h.width/g,r*=h.height/p}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const eo=-90,no=1;class A1 extends gn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Oi(eo,no,e,i);l.layers=this.layers,this.add(l);const c=new Oi(eo,no,e,i);c.layers=this.layers,this.add(c);const h=new Oi(eo,no,e,i);h.layers=this.layers,this.add(h);const d=new Oi(eo,no,e,i);d.layers=this.layers,this.add(d);const g=new Oi(eo,no,e,i);g.layers=this.layers,this.add(g);const p=new Oi(eo,no,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,h,d,g]=i;for(const p of i)this.remove(p);if(e===Ji)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Jc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,g,p,v]=this.children,m=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,c),e.setRenderTarget(r,1,l),e.render(i,h),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,g),e.setRenderTarget(r,4,l),e.render(i,p),r.texture.generateMipmaps=T,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(m,y,S),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class Nx extends Ln{constructor(e=[],i=go,r,l,c,h,d,g,p,v){super(e,i,r,l,c,h,d,g,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class R1 extends ts{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new Nx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Fl(5,5,5),c=new ea({name:"CubemapFromEquirect",uniforms:yo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Jn,blending:fr});c.uniforms.tEquirect.value=i;const h=new Qn(l,c),d=i.minFilter;return i.minFilter===Jr&&(i.minFilter=Pi),new A1(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,l);e.setRenderTarget(c)}}class ba extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const C1={type:"move"};class sp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ba,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ba,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ba,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,h=null;const d=this._targetRay,g=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const T of e.hand.values()){const M=i.getJointPose(T,r),x=this._getHandJoint(p,T);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const v=p.joints["index-finger-tip"],m=p.joints["thumb-tip"],y=v.position.distanceTo(m.position),S=.02,E=.005;p.inputState.pinching&&y>S+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&y<=S-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(g.matrix.fromArray(c.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,c.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(c.linearVelocity)):g.hasLinearVelocity=!1,c.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(c.angularVelocity)):g.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(C1)))}return d!==null&&(d.visible=l!==null),g!==null&&(g.visible=c!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new ba;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class w1 extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ta,this.environmentIntensity=1,this.environmentRotation=new ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class D1{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=um,this.updateRanges=[],this.version=0,this.uuid=Aa()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,r){e*=this.stride,r*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[e+l]=i.array[r+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Aa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Aa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const kn=new q;class $c{constructor(e,i,r,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=r,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,r=this.data.count;i<r;i++)kn.fromBufferAttribute(this,i),kn.applyMatrix4(e),this.setXYZ(i,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)kn.fromBufferAttribute(this,i),kn.applyNormalMatrix(e),this.setXYZ(i,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)kn.fromBufferAttribute(this,i),kn.transformDirection(e),this.setXYZ(i,kn.x,kn.y,kn.z);return this}getComponent(e,i){let r=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(r=zi(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Ge(r,this.array)),this.data.array[e*this.data.stride+this.offset+i]=r,this}setX(e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=zi(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=zi(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=zi(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=zi(i,this.array)),i}setXY(e,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),r=Ge(r,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this}setXYZ(e,i,r,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),r=Ge(r,this.array),l=Ge(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),r=Ge(r,this.array),l=Ge(l,this.array),c=Ge(c,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=l,this.data.array[e+3]=c,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new hi(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new $c(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Lx extends mr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let io;const yl=new q,ao=new q,ro=new q,so=new $t,xl=new $t,Ox=new qe,Cc=new q,Sl=new q,wc=new q,_y=new $t,op=new $t,yy=new $t;class xy extends gn{constructor(e=new Lx){if(super(),this.isSprite=!0,this.type="Sprite",io===void 0){io=new An;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new D1(i,5);io.setIndex([0,1,2,0,2,3]),io.setAttribute("position",new $c(r,3,0,!1)),io.setAttribute("uv",new $c(r,2,3,!1))}this.geometry=io,this.material=e,this.center=new $t(.5,.5),this.count=1}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ao.setFromMatrixScale(this.matrixWorld),Ox.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ao.multiplyScalar(-ro.z);const r=this.material.rotation;let l,c;r!==0&&(c=Math.cos(r),l=Math.sin(r));const h=this.center;Dc(Cc.set(-.5,-.5,0),ro,h,ao,l,c),Dc(Sl.set(.5,-.5,0),ro,h,ao,l,c),Dc(wc.set(.5,.5,0),ro,h,ao,l,c),_y.set(0,0),op.set(1,0),yy.set(1,1);let d=e.ray.intersectTriangle(Cc,Sl,wc,!1,yl);if(d===null&&(Dc(Sl.set(-.5,.5,0),ro,h,ao,l,c),op.set(0,1),d=e.ray.intersectTriangle(Cc,wc,Sl,!1,yl),d===null))return;const g=e.ray.origin.distanceTo(yl);g<e.near||g>e.far||i.push({distance:g,point:yl.clone(),uv:ci.getInterpolation(yl,Cc,Sl,wc,_y,op,yy,new $t),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Dc(o,e,i,r,l,c){so.subVectors(o,i).addScalar(.5).multiply(r),l!==void 0?(xl.x=c*so.x-l*so.y,xl.y=l*so.x+c*so.y):xl.copy(so),o.copy(e),o.x+=xl.x,o.y+=xl.y,o.applyMatrix4(Ox)}class zx extends Ln{constructor(e=null,i=1,r=1,l,c,h,d,g,p=fi,v=fi,m,y){super(null,h,d,g,p,v,l,c,m,y),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sy extends hi{constructor(e,i,r,l=1){super(e,i,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const oo=new qe,My=new qe,Uc=[],Ey=new es,U1=new qe,Ml=new Qn,El=new ns;class uw extends Qn{constructor(e,i,r){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new Sy(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<r;l++)this.setMatrixAt(l,U1)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,oo),Ey.copy(e.boundingBox).applyMatrix4(oo),this.boundingBox.union(Ey)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,oo),El.copy(e.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(El)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,i){i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const r=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=r.length+1,h=e*c+1;for(let d=0;d<r.length;d++)r[d]=l[h+d]}raycast(e,i){const r=this.matrixWorld,l=this.count;if(Ml.geometry=this.geometry,Ml.material=this.material,Ml.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),El.copy(this.boundingSphere),El.applyMatrix4(r),e.ray.intersectsSphere(El)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,oo),My.multiplyMatrices(r,oo),Ml.matrixWorld=My,Ml.raycast(e,Uc);for(let h=0,d=Uc.length;h<d;h++){const g=Uc[h];g.instanceId=c,g.object=this,i.push(g)}Uc.length=0}}setColorAt(e,i){this.instanceColor===null&&(this.instanceColor=new Sy(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,i){i.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,i){const r=i.morphTargetInfluences,l=r.length+1;this.morphTexture===null&&(this.morphTexture=new zx(new Float32Array(l*this.count),l,this.count,af,Qi));const c=this.morphTexture.source.data.data;let h=0;for(let p=0;p<r.length;p++)h+=r[p];const d=this.geometry.morphTargetsRelative?1:1-h,g=l*e;c[g]=d,c.set(r,g+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const lp=new q,N1=new q,L1=new pe;class Yr{constructor(e=new q(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=lp.subVectors(r,i).cross(N1.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(lp),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||L1.getNormalMatrix(e),l=this.coplanarPoint(lp).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xr=new ns,O1=new $t(.5,.5),Nc=new q;class Am{constructor(e=new Yr,i=new Yr,r=new Yr,l=new Yr,c=new Yr,h=new Yr){this.planes=[e,i,r,l,c,h]}set(e,i,r,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Ji,r=!1){const l=this.planes,c=e.elements,h=c[0],d=c[1],g=c[2],p=c[3],v=c[4],m=c[5],y=c[6],S=c[7],E=c[8],T=c[9],M=c[10],x=c[11],L=c[12],N=c[13],D=c[14],F=c[15];if(l[0].setComponents(p-h,S-v,x-E,F-L).normalize(),l[1].setComponents(p+h,S+v,x+E,F+L).normalize(),l[2].setComponents(p+d,S+m,x+T,F+N).normalize(),l[3].setComponents(p-d,S-m,x-T,F-N).normalize(),r)l[4].setComponents(g,y,M,D).normalize(),l[5].setComponents(p-g,S-y,x-M,F-D).normalize();else if(l[4].setComponents(p-g,S-y,x-M,F-D).normalize(),i===Ji)l[5].setComponents(p+g,S+y,x+M,F+D).normalize();else if(i===Jc)l[5].setComponents(g,y,M,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Xr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){Xr.center.set(0,0,0);const i=O1.distanceTo(e.center);return Xr.radius=.7071067811865476+i,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Nc.x=l.normal.x>0?e.max.x:e.min.x,Nc.y=l.normal.y>0?e.max.y:e.min.y,Nc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cm extends mr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const tf=new q,ef=new q,Ty=new qe,Tl=new bm,Lc=new ns,up=new q,by=new q;class fm extends gn{constructor(e=new An,i=new cm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let l=1,c=i.count;l<c;l++)tf.fromBufferAttribute(i,l-1),ef.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=tf.distanceTo(ef);e.setAttribute("lineDistance",new on(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Lc.copy(r.boundingSphere),Lc.applyMatrix4(l),Lc.radius+=c,e.ray.intersectsSphere(Lc)===!1)return;Ty.copy(l).invert(),Tl.copy(e.ray).applyMatrix4(Ty);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,p=this.isLineSegments?2:1,v=r.index,y=r.attributes.position;if(v!==null){const S=Math.max(0,h.start),E=Math.min(v.count,h.start+h.count);for(let T=S,M=E-1;T<M;T+=p){const x=v.getX(T),L=v.getX(T+1),N=Oc(this,e,Tl,g,x,L,T);N&&i.push(N)}if(this.isLineLoop){const T=v.getX(E-1),M=v.getX(S),x=Oc(this,e,Tl,g,T,M,E-1);x&&i.push(x)}}else{const S=Math.max(0,h.start),E=Math.min(y.count,h.start+h.count);for(let T=S,M=E-1;T<M;T+=p){const x=Oc(this,e,Tl,g,T,T+1,T);x&&i.push(x)}if(this.isLineLoop){const T=Oc(this,e,Tl,g,E-1,S,E-1);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Oc(o,e,i,r,l,c,h){const d=o.geometry.attributes.position;if(tf.fromBufferAttribute(d,l),ef.fromBufferAttribute(d,c),i.distanceSqToSegment(tf,ef,up,by)>r)return;up.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(up);if(!(p<e.near||p>e.far))return{distance:p,point:by.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const Ay=new q,Ry=new q;class z1 extends fm{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let l=0,c=i.count;l<c;l+=2)Ay.fromBufferAttribute(i,l),Ry.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+Ay.distanceTo(Ry);e.setAttribute("lineDistance",new on(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Px extends mr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Cy=new qe,hm=new bm,zc=new ns,Pc=new q;class wy extends gn{constructor(e=new An,i=new Px){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),zc.copy(r.boundingSphere),zc.applyMatrix4(l),zc.radius+=c,e.ray.intersectsSphere(zc)===!1)return;Cy.copy(l).invert(),hm.copy(e.ray).applyMatrix4(Cy);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,p=r.index,m=r.attributes.position;if(p!==null){const y=Math.max(0,h.start),S=Math.min(p.count,h.start+h.count);for(let E=y,T=S;E<T;E++){const M=p.getX(E);Pc.fromBufferAttribute(m,M),Dy(Pc,M,g,l,e,i,this)}}else{const y=Math.max(0,h.start),S=Math.min(m.count,h.start+h.count);for(let E=y,T=S;E<T;E++)Pc.fromBufferAttribute(m,E),Dy(Pc,E,g,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Dy(o,e,i,r,l,c,h){const d=hm.distanceSqToPoint(o);if(d<i){const g=new q;hm.closestPointToPoint(o,g),g.applyMatrix4(r);const p=l.ray.origin.distanceTo(g);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(d),point:g,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class P1 extends Ln{constructor(e,i,r,l,c,h,d,g,p){super(e,i,r,l,c,h,d,g,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ix extends Ln{constructor(e,i,r=$r,l,c,h,d=fi,g=fi,p,v=Nl,m=1){if(v!==Nl&&v!==Ll)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:i,depth:m};super(y,l,c,h,d,g,v,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Bx extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Fx extends An{constructor(e=1,i=1,r=1,l=32,c=1,h=!1,d=0,g=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:g};const p=this;l=Math.floor(l),c=Math.floor(c);const v=[],m=[],y=[],S=[];let E=0;const T=[],M=r/2;let x=0;L(),h===!1&&(e>0&&N(!0),i>0&&N(!1)),this.setIndex(v),this.setAttribute("position",new on(m,3)),this.setAttribute("normal",new on(y,3)),this.setAttribute("uv",new on(S,2));function L(){const D=new q,F=new q;let P=0;const I=(i-e)/r;for(let G=0;G<=c;G++){const w=[],C=G/c,V=C*(i-e)+e;for(let et=0;et<=l;et++){const lt=et/l,ht=lt*g+d,ft=Math.sin(ht),k=Math.cos(ht);F.x=V*ft,F.y=-C*r+M,F.z=V*k,m.push(F.x,F.y,F.z),D.set(ft,I,k).normalize(),y.push(D.x,D.y,D.z),S.push(lt,1-C),w.push(E++)}T.push(w)}for(let G=0;G<l;G++)for(let w=0;w<c;w++){const C=T[w][G],V=T[w+1][G],et=T[w+1][G+1],lt=T[w][G+1];(e>0||w!==0)&&(v.push(C,V,lt),P+=3),(i>0||w!==c-1)&&(v.push(V,et,lt),P+=3)}p.addGroup(x,P,0),x+=P}function N(D){const F=E,P=new $t,I=new q;let G=0;const w=D===!0?e:i,C=D===!0?1:-1;for(let et=1;et<=l;et++)m.push(0,M*C,0),y.push(0,C,0),S.push(.5,.5),E++;const V=E;for(let et=0;et<=l;et++){const ht=et/l*g+d,ft=Math.cos(ht),k=Math.sin(ht);I.x=w*k,I.y=M*C,I.z=w*ft,m.push(I.x,I.y,I.z),y.push(0,C,0),P.x=ft*.5+.5,P.y=k*.5*C+.5,S.push(P.x,P.y),E++}for(let et=0;et<l;et++){const lt=F+et,ht=V+et;D===!0?v.push(ht,ht+1,lt):v.push(ht+1,ht,lt),G+=3}p.addGroup(x,G,D===!0?1:2),x+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fx(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Ic=new q,Bc=new q,cp=new q,Fc=new ci;class cw extends An{constructor(e=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:i},e!==null){const l=Math.pow(10,4),c=Math.cos(ho*i),h=e.getIndex(),d=e.getAttribute("position"),g=h?h.count:d.count,p=[0,0,0],v=["a","b","c"],m=new Array(3),y={},S=[];for(let E=0;E<g;E+=3){h?(p[0]=h.getX(E),p[1]=h.getX(E+1),p[2]=h.getX(E+2)):(p[0]=E,p[1]=E+1,p[2]=E+2);const{a:T,b:M,c:x}=Fc;if(T.fromBufferAttribute(d,p[0]),M.fromBufferAttribute(d,p[1]),x.fromBufferAttribute(d,p[2]),Fc.getNormal(cp),m[0]=`${Math.round(T.x*l)},${Math.round(T.y*l)},${Math.round(T.z*l)}`,m[1]=`${Math.round(M.x*l)},${Math.round(M.y*l)},${Math.round(M.z*l)}`,m[2]=`${Math.round(x.x*l)},${Math.round(x.y*l)},${Math.round(x.z*l)}`,!(m[0]===m[1]||m[1]===m[2]||m[2]===m[0]))for(let L=0;L<3;L++){const N=(L+1)%3,D=m[L],F=m[N],P=Fc[v[L]],I=Fc[v[N]],G=`${D}_${F}`,w=`${F}_${D}`;w in y&&y[w]?(cp.dot(y[w].normal)<=c&&(S.push(P.x,P.y,P.z),S.push(I.x,I.y,I.z)),y[w]=null):G in y||(y[G]={index0:p[L],index1:p[N],normal:cp.clone()})}}for(const E in y)if(y[E]){const{index0:T,index1:M}=y[E];Ic.fromBufferAttribute(d,T),Bc.fromBufferAttribute(d,M),S.push(Ic.x,Ic.y,Ic.z),S.push(Bc.x,Bc.y,Bc.z)}this.setAttribute("position",new on(S,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class wa{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,i){const r=this.getUtoTmapping(e);return this.getPoint(r,i)}getPoints(e=5){const i=[];for(let r=0;r<=e;r++)i.push(this.getPoint(r/e));return i}getSpacedPoints(e=5){const i=[];for(let r=0;r<=e;r++)i.push(this.getPointAt(r/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let r,l=this.getPoint(0),c=0;i.push(0);for(let h=1;h<=e;h++)r=this.getPoint(h/e),c+=r.distanceTo(l),i.push(c),l=r;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const r=this.getLengths();let l=0;const c=r.length;let h;i?h=i:h=e*r[c-1];let d=0,g=c-1,p;for(;d<=g;)if(l=Math.floor(d+(g-d)/2),p=r[l]-h,p<0)d=l+1;else if(p>0)g=l-1;else{g=l;break}if(l=g,r[l]===h)return l/(c-1);const v=r[l],y=r[l+1]-v,S=(h-v)/y;return(l+S)/(c-1)}getTangent(e,i){let l=e-1e-4,c=e+1e-4;l<0&&(l=0),c>1&&(c=1);const h=this.getPoint(l),d=this.getPoint(c),g=i||(h.isVector2?new $t:new q);return g.copy(d).sub(h).normalize(),g}getTangentAt(e,i){const r=this.getUtoTmapping(e);return this.getTangent(r,i)}computeFrenetFrames(e,i=!1){const r=new q,l=[],c=[],h=[],d=new q,g=new qe;for(let S=0;S<=e;S++){const E=S/e;l[S]=this.getTangentAt(E,new q)}c[0]=new q,h[0]=new q;let p=Number.MAX_VALUE;const v=Math.abs(l[0].x),m=Math.abs(l[0].y),y=Math.abs(l[0].z);v<=p&&(p=v,r.set(1,0,0)),m<=p&&(p=m,r.set(0,1,0)),y<=p&&r.set(0,0,1),d.crossVectors(l[0],r).normalize(),c[0].crossVectors(l[0],d),h[0].crossVectors(l[0],c[0]);for(let S=1;S<=e;S++){if(c[S]=c[S-1].clone(),h[S]=h[S-1].clone(),d.crossVectors(l[S-1],l[S]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(_e(l[S-1].dot(l[S]),-1,1));c[S].applyMatrix4(g.makeRotationAxis(d,E))}h[S].crossVectors(l[S],c[S])}if(i===!0){let S=Math.acos(_e(c[0].dot(c[e]),-1,1));S/=e,l[0].dot(d.crossVectors(c[0],c[e]))>0&&(S=-S);for(let E=1;E<=e;E++)c[E].applyMatrix4(g.makeRotationAxis(l[E],S*E)),h[E].crossVectors(l[E],c[E])}return{tangents:l,normals:c,binormals:h}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Hx extends wa{constructor(e=0,i=0,r=1,l=1,c=0,h=Math.PI*2,d=!1,g=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=i,this.xRadius=r,this.yRadius=l,this.aStartAngle=c,this.aEndAngle=h,this.aClockwise=d,this.aRotation=g}getPoint(e,i=new $t){const r=i,l=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const h=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=l;for(;c>l;)c-=l;c<Number.EPSILON&&(h?c=0:c=l),this.aClockwise===!0&&!h&&(c===l?c=-l:c=c-l);const d=this.aStartAngle+e*c;let g=this.aX+this.xRadius*Math.cos(d),p=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const v=Math.cos(this.aRotation),m=Math.sin(this.aRotation),y=g-this.aX,S=p-this.aY;g=y*v-S*m+this.aX,p=y*m+S*v+this.aY}return r.set(g,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class I1 extends Hx{constructor(e,i,r,l,c,h){super(e,i,r,r,l,c,h),this.isArcCurve=!0,this.type="ArcCurve"}}function Rm(){let o=0,e=0,i=0,r=0;function l(c,h,d,g){o=c,e=d,i=-3*c+3*h-2*d-g,r=2*c-2*h+d+g}return{initCatmullRom:function(c,h,d,g,p){l(h,d,p*(d-c),p*(g-h))},initNonuniformCatmullRom:function(c,h,d,g,p,v,m){let y=(h-c)/p-(d-c)/(p+v)+(d-h)/v,S=(d-h)/v-(g-h)/(v+m)+(g-d)/m;y*=v,S*=v,l(h,d,y,S)},calc:function(c){const h=c*c,d=h*c;return o+e*c+i*h+r*d}}}const Hc=new q,fp=new Rm,hp=new Rm,dp=new Rm;class B1 extends wa{constructor(e=[],i=!1,r="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=r,this.tension=l}getPoint(e,i=new q){const r=i,l=this.points,c=l.length,h=(c-(this.closed?0:1))*e;let d=Math.floor(h),g=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c:g===0&&d===c-1&&(d=c-2,g=1);let p,v;this.closed||d>0?p=l[(d-1)%c]:(Hc.subVectors(l[0],l[1]).add(l[0]),p=Hc);const m=l[d%c],y=l[(d+1)%c];if(this.closed||d+2<c?v=l[(d+2)%c]:(Hc.subVectors(l[c-1],l[c-2]).add(l[c-1]),v=Hc),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let E=Math.pow(p.distanceToSquared(m),S),T=Math.pow(m.distanceToSquared(y),S),M=Math.pow(y.distanceToSquared(v),S);T<1e-4&&(T=1),E<1e-4&&(E=T),M<1e-4&&(M=T),fp.initNonuniformCatmullRom(p.x,m.x,y.x,v.x,E,T,M),hp.initNonuniformCatmullRom(p.y,m.y,y.y,v.y,E,T,M),dp.initNonuniformCatmullRom(p.z,m.z,y.z,v.z,E,T,M)}else this.curveType==="catmullrom"&&(fp.initCatmullRom(p.x,m.x,y.x,v.x,this.tension),hp.initCatmullRom(p.y,m.y,y.y,v.y,this.tension),dp.initCatmullRom(p.z,m.z,y.z,v.z,this.tension));return r.set(fp.calc(g),hp.calc(g),dp.calc(g)),r}copy(e){super.copy(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,r=this.points.length;i<r;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(new q().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Uy(o,e,i,r,l){const c=(r-e)*.5,h=(l-i)*.5,d=o*o,g=o*d;return(2*i-2*r+c+h)*g+(-3*i+3*r-2*c-h)*d+c*o+i}function F1(o,e){const i=1-o;return i*i*e}function H1(o,e){return 2*(1-o)*o*e}function G1(o,e){return o*o*e}function Rl(o,e,i,r){return F1(o,e)+H1(o,i)+G1(o,r)}function V1(o,e){const i=1-o;return i*i*i*e}function X1(o,e){const i=1-o;return 3*i*i*o*e}function k1(o,e){return 3*(1-o)*o*o*e}function q1(o,e){return o*o*o*e}function Cl(o,e,i,r,l){return V1(o,e)+X1(o,i)+k1(o,r)+q1(o,l)}class Y1 extends wa{constructor(e=new $t,i=new $t,r=new $t,l=new $t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=i,this.v2=r,this.v3=l}getPoint(e,i=new $t){const r=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return r.set(Cl(e,l.x,c.x,h.x,d.x),Cl(e,l.y,c.y,h.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class W1 extends wa{constructor(e=new q,i=new q,r=new q,l=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=r,this.v3=l}getPoint(e,i=new q){const r=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return r.set(Cl(e,l.x,c.x,h.x,d.x),Cl(e,l.y,c.y,h.y,d.y),Cl(e,l.z,c.z,h.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class j1 extends wa{constructor(e=new $t,i=new $t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=i}getPoint(e,i=new $t){const r=i;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new $t){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Z1 extends wa{constructor(e=new q,i=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=i}getPoint(e,i=new q){const r=i;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new q){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class K1 extends wa{constructor(e=new $t,i=new $t,r=new $t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=i,this.v2=r}getPoint(e,i=new $t){const r=i,l=this.v0,c=this.v1,h=this.v2;return r.set(Rl(e,l.x,c.x,h.x),Rl(e,l.y,c.y,h.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cm extends wa{constructor(e=new q,i=new q,r=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=i,this.v2=r}getPoint(e,i=new q){const r=i,l=this.v0,c=this.v1,h=this.v2;return r.set(Rl(e,l.x,c.x,h.x),Rl(e,l.y,c.y,h.y),Rl(e,l.z,c.z,h.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Q1 extends wa{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new $t){const r=i,l=this.points,c=(l.length-1)*e,h=Math.floor(c),d=c-h,g=l[h===0?h:h-1],p=l[h],v=l[h>l.length-2?l.length-1:h+1],m=l[h>l.length-3?l.length-1:h+2];return r.set(Uy(d,g.x,p.x,v.x,m.x),Uy(d,g.y,p.y,v.y,m.y)),r}copy(e){super.copy(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(l.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,r=this.points.length;i<r;i++){const l=this.points[i];e.points.push(l.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(new $t().fromArray(l))}return this}}var J1=Object.freeze({__proto__:null,ArcCurve:I1,CatmullRomCurve3:B1,CubicBezierCurve:Y1,CubicBezierCurve3:W1,EllipseCurve:Hx,LineCurve:j1,LineCurve3:Z1,QuadraticBezierCurve:K1,QuadraticBezierCurve3:Cm,SplineCurve:Q1});class Hl extends An{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(r),g=Math.floor(l),p=d+1,v=g+1,m=e/d,y=i/g,S=[],E=[],T=[],M=[];for(let x=0;x<v;x++){const L=x*y-h;for(let N=0;N<p;N++){const D=N*m-c;E.push(D,-L,0),T.push(0,0,1),M.push(N/d),M.push(1-x/g)}}for(let x=0;x<g;x++)for(let L=0;L<d;L++){const N=L+p*x,D=L+p*(x+1),F=L+1+p*(x+1),P=L+1+p*x;S.push(N,D,P),S.push(D,F,P)}this.setIndex(S),this.setAttribute("position",new on(E,3)),this.setAttribute("normal",new on(T,3)),this.setAttribute("uv",new on(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hl(e.width,e.height,e.widthSegments,e.heightSegments)}}class wm extends An{constructor(e=1,i=32,r=16,l=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:l,phiLength:c,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const g=Math.min(h+d,Math.PI);let p=0;const v=[],m=new q,y=new q,S=[],E=[],T=[],M=[];for(let x=0;x<=r;x++){const L=[],N=x/r;let D=0;x===0&&h===0?D=.5/i:x===r&&g===Math.PI&&(D=-.5/i);for(let F=0;F<=i;F++){const P=F/i;m.x=-e*Math.cos(l+P*c)*Math.sin(h+N*d),m.y=e*Math.cos(h+N*d),m.z=e*Math.sin(l+P*c)*Math.sin(h+N*d),E.push(m.x,m.y,m.z),y.copy(m).normalize(),T.push(y.x,y.y,y.z),M.push(P+D,1-N),L.push(p++)}v.push(L)}for(let x=0;x<r;x++)for(let L=0;L<i;L++){const N=v[x][L+1],D=v[x][L],F=v[x+1][L],P=v[x+1][L+1];(x!==0||h>0)&&S.push(N,D,P),(x!==r-1||g<Math.PI)&&S.push(D,F,P)}this.setIndex(S),this.setAttribute("position",new on(E,3)),this.setAttribute("normal",new on(T,3)),this.setAttribute("uv",new on(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wm(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Gx extends An{constructor(e=1,i=.4,r=12,l=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:r,tubularSegments:l,arc:c},r=Math.floor(r),l=Math.floor(l);const h=[],d=[],g=[],p=[],v=new q,m=new q,y=new q;for(let S=0;S<=r;S++)for(let E=0;E<=l;E++){const T=E/l*c,M=S/r*Math.PI*2;m.x=(e+i*Math.cos(M))*Math.cos(T),m.y=(e+i*Math.cos(M))*Math.sin(T),m.z=i*Math.sin(M),d.push(m.x,m.y,m.z),v.x=e*Math.cos(T),v.y=e*Math.sin(T),y.subVectors(m,v).normalize(),g.push(y.x,y.y,y.z),p.push(E/l),p.push(S/r)}for(let S=1;S<=r;S++)for(let E=1;E<=l;E++){const T=(l+1)*S+E-1,M=(l+1)*(S-1)+E-1,x=(l+1)*(S-1)+E,L=(l+1)*S+E;h.push(T,M,L),h.push(M,x,L)}this.setIndex(h),this.setAttribute("position",new on(d,3)),this.setAttribute("normal",new on(g,3)),this.setAttribute("uv",new on(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gx(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Vx extends An{constructor(e=new Cm(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),i=64,r=1,l=8,c=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:i,radius:r,radialSegments:l,closed:c};const h=e.computeFrenetFrames(i,c);this.tangents=h.tangents,this.normals=h.normals,this.binormals=h.binormals;const d=new q,g=new q,p=new $t;let v=new q;const m=[],y=[],S=[],E=[];T(),this.setIndex(E),this.setAttribute("position",new on(m,3)),this.setAttribute("normal",new on(y,3)),this.setAttribute("uv",new on(S,2));function T(){for(let N=0;N<i;N++)M(N);M(c===!1?i:0),L(),x()}function M(N){v=e.getPointAt(N/i,v);const D=h.normals[N],F=h.binormals[N];for(let P=0;P<=l;P++){const I=P/l*Math.PI*2,G=Math.sin(I),w=-Math.cos(I);g.x=w*D.x+G*F.x,g.y=w*D.y+G*F.y,g.z=w*D.z+G*F.z,g.normalize(),y.push(g.x,g.y,g.z),d.x=v.x+r*g.x,d.y=v.y+r*g.y,d.z=v.z+r*g.z,m.push(d.x,d.y,d.z)}}function x(){for(let N=1;N<=i;N++)for(let D=1;D<=l;D++){const F=(l+1)*(N-1)+(D-1),P=(l+1)*N+(D-1),I=(l+1)*N+D,G=(l+1)*(N-1)+D;E.push(F,P,G),E.push(P,I,G)}}function L(){for(let N=0;N<=i;N++)for(let D=0;D<=l;D++)p.x=N/i,p.y=D/l,S.push(p.x,p.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Vx(new J1[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class $1 extends mr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sx,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fw extends $1{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $t(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class tb extends mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class eb extends mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const pp={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class nb{constructor(e,i,r){const l=this;let c=!1,h=0,d=0,g;const p=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=r,this.abortController=new AbortController,this.itemStart=function(v){d++,c===!1&&l.onStart!==void 0&&l.onStart(v,h,d),c=!0},this.itemEnd=function(v){h++,l.onProgress!==void 0&&l.onProgress(v,h,d),h===d&&(c=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(v){l.onError!==void 0&&l.onError(v)},this.resolveURL=function(v){return g?g(v):v},this.setURLModifier=function(v){return g=v,this},this.addHandler=function(v,m){return p.push(v,m),this},this.removeHandler=function(v){const m=p.indexOf(v);return m!==-1&&p.splice(m,2),this},this.getHandler=function(v){for(let m=0,y=p.length;m<y;m+=2){const S=p[m],E=p[m+1];if(S.global&&(S.lastIndex=0),S.test(v))return E}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const ib=new nb;class Dm{constructor(e){this.manager=e!==void 0?e:ib,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const r=this;return new Promise(function(l,c){r.load(e,l,i,c)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Dm.DEFAULT_MATERIAL_NAME="__DEFAULT";const lo=new WeakMap;class ab extends Dm{constructor(e){super(e)}load(e,i,r,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=this,h=pp.get(`image:${e}`);if(h!==void 0){if(h.complete===!0)c.manager.itemStart(e),setTimeout(function(){i&&i(h),c.manager.itemEnd(e)},0);else{let m=lo.get(h);m===void 0&&(m=[],lo.set(h,m)),m.push({onLoad:i,onError:l})}return h}const d=zl("img");function g(){v(),i&&i(this);const m=lo.get(this)||[];for(let y=0;y<m.length;y++){const S=m[y];S.onLoad&&S.onLoad(this)}lo.delete(this),c.manager.itemEnd(e)}function p(m){v(),l&&l(m),pp.remove(`image:${e}`);const y=lo.get(this)||[];for(let S=0;S<y.length;S++){const E=y[S];E.onError&&E.onError(m)}lo.delete(this),c.manager.itemError(e),c.manager.itemEnd(e)}function v(){d.removeEventListener("load",g,!1),d.removeEventListener("error",p,!1)}return d.addEventListener("load",g,!1),d.addEventListener("error",p,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),pp.add(`image:${e}`,d),c.manager.itemStart(e),d.src=e,d}}class rb extends Dm{constructor(e){super(e)}load(e,i,r,l){const c=new Ln,h=new ab(this.manager);return h.setCrossOrigin(this.crossOrigin),h.setPath(this.path),h.load(e,function(d){c.image=d,c.needsUpdate=!0,i!==void 0&&i(c)},r,l),c}}class Xx extends gn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class hw extends Xx{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const mp=new qe,Ny=new q,Ly=new q;class sb{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=$i,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Am,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;Ny.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ny),Ly.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Ly),i.updateMatrixWorld(),mp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mp,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(mp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Um extends Ux{constructor(e=-1,i=1,r=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,h=r+e,d=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,h=c+p*this.view.width,d-=v*this.view.offsetY,g=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class ob extends sb{constructor(){super(new Um(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dw extends Xx{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new ob}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class lb extends Oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Oy(o,e,i,r){const l=ub(r);switch(i){case _x:return o*e;case af:return o*e/l.components*l.byteLength;case xm:return o*e/l.components*l.byteLength;case xx:return o*e*2/l.components*l.byteLength;case Sm:return o*e*2/l.components*l.byteLength;case yx:return o*e*3/l.components*l.byteLength;case Ii:return o*e*4/l.components*l.byteLength;case Mm:return o*e*4/l.components*l.byteLength;case kc:case qc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Yc:case Wc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Pp:case Bp:return Math.max(o,16)*Math.max(e,8)/4;case zp:case Ip:return Math.max(o,8)*Math.max(e,8)/2;case Fp:case Hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Vp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Xp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case kp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case qp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Yp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Wp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case jp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Zp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Kp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Qp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Jp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case $p:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case tm:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case em:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case nm:case im:case am:return Math.ceil(o/4)*Math.ceil(e/4)*16;case rm:case sm:return Math.ceil(o/4)*Math.ceil(e/4)*8;case om:case lm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function ub(o){switch(o){case $i:case px:return{byteLength:1,components:1};case Dl:case mx:case Il:return{byteLength:2,components:1};case _m:case ym:return{byteLength:2,components:4};case $r:case vm:case Qi:return{byteLength:4,components:1};case gx:case vx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gm);function kx(){let o=null,e=!1,i=null,r=null;function l(c,h){i(c,h),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function cb(o){const e=new WeakMap;function i(d,g){const p=d.array,v=d.usage,m=p.byteLength,y=o.createBuffer();o.bindBuffer(g,y),o.bufferData(g,p,v),d.onUploadCallback();let S;if(p instanceof Float32Array)S=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)S=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=o.SHORT;else if(p instanceof Uint32Array)S=o.UNSIGNED_INT;else if(p instanceof Int32Array)S=o.INT;else if(p instanceof Int8Array)S=o.BYTE;else if(p instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:m}}function r(d,g,p){const v=g.array,m=g.updateRanges;if(o.bindBuffer(p,d),m.length===0)o.bufferSubData(p,0,v);else{m.sort((S,E)=>S.start-E.start);let y=0;for(let S=1;S<m.length;S++){const E=m[y],T=m[S];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++y,m[y]=T)}m.length=y+1;for(let S=0,E=m.length;S<E;S++){const T=m[S];o.bufferSubData(p,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=e.get(d);g&&(o.deleteBuffer(g.buffer),e.delete(d))}function h(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,g));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,g),p.version=d.version}}return{get:l,remove:c,update:h}}var fb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hb=`#ifdef USE_ALPHAHASH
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
#endif`,db=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vb=`#ifdef USE_AOMAP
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
#endif`,_b=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yb=`#ifdef USE_BATCHING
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
#endif`,xb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tb=`#ifdef USE_IRIDESCENCE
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
#endif`,bb=`#ifdef USE_BUMPMAP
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
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Db=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ub=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ob=`#define PI 3.141592653589793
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
} // validated`,zb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pb=`vec3 transformedNormal = objectNormal;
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
#endif`,Ib=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xb=`#ifdef USE_ENVMAP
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
#endif`,kb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qb=`#ifdef USE_ENVMAP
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
#endif`,Yb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wb=`#ifdef USE_ENVMAP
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
#endif`,jb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jb=`#ifdef USE_GRADIENTMAP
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
}`,$b=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nA=`uniform bool receiveShadow;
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
#endif`,iA=`#ifdef USE_ENVMAP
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
#endif`,aA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lA=`PhysicalMaterial material;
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
#endif`,uA=`struct PhysicalMaterial {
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
}`,cA=`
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
#endif`,fA=`#if defined( RE_IndirectDiffuse )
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
#endif`,hA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_A=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xA=`#if defined( USE_POINTS_UV )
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
#endif`,SA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,MA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,EA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,TA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AA=`#ifdef USE_MORPHTARGETS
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
#endif`,RA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,DA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,LA=`#ifdef USE_NORMALMAP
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
#endif`,OA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,PA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,IA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,HA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,VA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,XA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,YA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,WA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ZA=`float getShadowMask() {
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
}`,KA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,QA=`#ifdef USE_SKINNING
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
#endif`,JA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$A=`#ifdef USE_SKINNING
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
#endif`,tR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aR=`#ifdef USE_TRANSMISSION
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
#endif`,rR=`#ifdef USE_TRANSMISSION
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
#endif`,sR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fR=`uniform sampler2D t2D;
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
}`,hR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dR=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gR=`#include <common>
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
}`,vR=`#if DEPTH_PACKING == 3200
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
}`,_R=`#define DISTANCE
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
}`,yR=`#define DISTANCE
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
}`,xR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,SR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MR=`uniform float scale;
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
}`,ER=`uniform vec3 diffuse;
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
}`,TR=`#include <common>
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
}`,bR=`uniform vec3 diffuse;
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
}`,AR=`#define LAMBERT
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
}`,RR=`#define LAMBERT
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
}`,CR=`#define MATCAP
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
}`,wR=`#define MATCAP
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
}`,DR=`#define NORMAL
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
}`,UR=`#define NORMAL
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
}`,NR=`#define PHONG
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
}`,LR=`#define PHONG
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
}`,OR=`#define STANDARD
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
}`,zR=`#define STANDARD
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
}`,PR=`#define TOON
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
}`,IR=`#define TOON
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
}`,BR=`uniform float size;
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
}`,FR=`uniform vec3 diffuse;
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
}`,HR=`#include <common>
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
}`,GR=`uniform vec3 color;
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
}`,VR=`uniform float rotation;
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
}`,XR=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:fb,alphahash_pars_fragment:hb,alphamap_fragment:db,alphamap_pars_fragment:pb,alphatest_fragment:mb,alphatest_pars_fragment:gb,aomap_fragment:vb,aomap_pars_fragment:_b,batching_pars_vertex:yb,batching_vertex:xb,begin_vertex:Sb,beginnormal_vertex:Mb,bsdfs:Eb,iridescence_fragment:Tb,bumpmap_pars_fragment:bb,clipping_planes_fragment:Ab,clipping_planes_pars_fragment:Rb,clipping_planes_pars_vertex:Cb,clipping_planes_vertex:wb,color_fragment:Db,color_pars_fragment:Ub,color_pars_vertex:Nb,color_vertex:Lb,common:Ob,cube_uv_reflection_fragment:zb,defaultnormal_vertex:Pb,displacementmap_pars_vertex:Ib,displacementmap_vertex:Bb,emissivemap_fragment:Fb,emissivemap_pars_fragment:Hb,colorspace_fragment:Gb,colorspace_pars_fragment:Vb,envmap_fragment:Xb,envmap_common_pars_fragment:kb,envmap_pars_fragment:qb,envmap_pars_vertex:Yb,envmap_physical_pars_fragment:iA,envmap_vertex:Wb,fog_vertex:jb,fog_pars_vertex:Zb,fog_fragment:Kb,fog_pars_fragment:Qb,gradientmap_pars_fragment:Jb,lightmap_pars_fragment:$b,lights_lambert_fragment:tA,lights_lambert_pars_fragment:eA,lights_pars_begin:nA,lights_toon_fragment:aA,lights_toon_pars_fragment:rA,lights_phong_fragment:sA,lights_phong_pars_fragment:oA,lights_physical_fragment:lA,lights_physical_pars_fragment:uA,lights_fragment_begin:cA,lights_fragment_maps:fA,lights_fragment_end:hA,logdepthbuf_fragment:dA,logdepthbuf_pars_fragment:pA,logdepthbuf_pars_vertex:mA,logdepthbuf_vertex:gA,map_fragment:vA,map_pars_fragment:_A,map_particle_fragment:yA,map_particle_pars_fragment:xA,metalnessmap_fragment:SA,metalnessmap_pars_fragment:MA,morphinstance_vertex:EA,morphcolor_vertex:TA,morphnormal_vertex:bA,morphtarget_pars_vertex:AA,morphtarget_vertex:RA,normal_fragment_begin:CA,normal_fragment_maps:wA,normal_pars_fragment:DA,normal_pars_vertex:UA,normal_vertex:NA,normalmap_pars_fragment:LA,clearcoat_normal_fragment_begin:OA,clearcoat_normal_fragment_maps:zA,clearcoat_pars_fragment:PA,iridescence_pars_fragment:IA,opaque_fragment:BA,packing:FA,premultiplied_alpha_fragment:HA,project_vertex:GA,dithering_fragment:VA,dithering_pars_fragment:XA,roughnessmap_fragment:kA,roughnessmap_pars_fragment:qA,shadowmap_pars_fragment:YA,shadowmap_pars_vertex:WA,shadowmap_vertex:jA,shadowmask_pars_fragment:ZA,skinbase_vertex:KA,skinning_pars_vertex:QA,skinning_vertex:JA,skinnormal_vertex:$A,specularmap_fragment:tR,specularmap_pars_fragment:eR,tonemapping_fragment:nR,tonemapping_pars_fragment:iR,transmission_fragment:aR,transmission_pars_fragment:rR,uv_pars_fragment:sR,uv_pars_vertex:oR,uv_vertex:lR,worldpos_vertex:uR,background_vert:cR,background_frag:fR,backgroundCube_vert:hR,backgroundCube_frag:dR,cube_vert:pR,cube_frag:mR,depth_vert:gR,depth_frag:vR,distanceRGBA_vert:_R,distanceRGBA_frag:yR,equirect_vert:xR,equirect_frag:SR,linedashed_vert:MR,linedashed_frag:ER,meshbasic_vert:TR,meshbasic_frag:bR,meshlambert_vert:AR,meshlambert_frag:RR,meshmatcap_vert:CR,meshmatcap_frag:wR,meshnormal_vert:DR,meshnormal_frag:UR,meshphong_vert:NR,meshphong_frag:LR,meshphysical_vert:OR,meshphysical_frag:zR,meshtoon_vert:PR,meshtoon_frag:IR,points_vert:BR,points_frag:FR,shadow_vert:HR,shadow_frag:GR,sprite_vert:VR,sprite_frag:XR},Ft={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Ki={basic:{uniforms:qn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:qn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new xe(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:qn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:qn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:qn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new xe(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:qn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:qn([Ft.points,Ft.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:qn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:qn([Ft.common,Ft.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:qn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:qn([Ft.sprite,Ft.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:qn([Ft.common,Ft.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:qn([Ft.lights,Ft.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Ki.physical={uniforms:qn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const Gc={r:0,b:0,g:0},kr=new ta,kR=new qe;function qR(o,e,i,r,l,c,h){const d=new xe(0);let g=c===!0?0:1,p,v,m=null,y=0,S=null;function E(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?i:e).get(D)),D}function T(N){let D=!1;const F=E(N);F===null?x(d,g):F&&F.isColor&&(x(F,1),D=!0);const P=o.xr.getEnvironmentBlendMode();P==="additive"?r.buffers.color.setClear(0,0,0,1,h):P==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(N,D){const F=E(D);F&&(F.isCubeTexture||F.mapping===nf)?(v===void 0&&(v=new Qn(new Fl(1,1,1),new ea({name:"BackgroundCubeMaterial",uniforms:yo(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(P,I,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),kr.copy(D.backgroundRotation),kr.x*=-1,kr.y*=-1,kr.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),v.material.uniforms.envMap.value=F,v.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(kR.makeRotationFromEuler(kr)),v.material.toneMapped=Ne.getTransfer(F.colorSpace)!==ke,(m!==F||y!==F.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,m=F,y=F.version,S=o.toneMapping),v.layers.enableAll(),N.unshift(v,v.geometry,v.material,0,0,null)):F&&F.isTexture&&(p===void 0&&(p=new Qn(new Hl(2,2),new ea({name:"BackgroundMaterial",uniforms:yo(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=F,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.toneMapped=Ne.getTransfer(F.colorSpace)!==ke,F.matrixAutoUpdate===!0&&F.updateMatrix(),p.material.uniforms.uvTransform.value.copy(F.matrix),(m!==F||y!==F.version||S!==o.toneMapping)&&(p.material.needsUpdate=!0,m=F,y=F.version,S=o.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null))}function x(N,D){N.getRGB(Gc,Dx(o)),r.buffers.color.setClear(Gc.r,Gc.g,Gc.b,D,h)}function L(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,D=1){d.set(N),g=D,x(d,g)},getClearAlpha:function(){return g},setClearAlpha:function(N){g=N,x(d,g)},render:T,addToRenderList:M,dispose:L}}function YR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=y(null);let c=l,h=!1;function d(C,V,et,lt,ht){let ft=!1;const k=m(lt,et,V);c!==k&&(c=k,p(c.object)),ft=S(C,lt,et,ht),ft&&E(C,lt,et,ht),ht!==null&&e.update(ht,o.ELEMENT_ARRAY_BUFFER),(ft||h)&&(h=!1,D(C,V,et,lt),ht!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ht).buffer))}function g(){return o.createVertexArray()}function p(C){return o.bindVertexArray(C)}function v(C){return o.deleteVertexArray(C)}function m(C,V,et){const lt=et.wireframe===!0;let ht=r[C.id];ht===void 0&&(ht={},r[C.id]=ht);let ft=ht[V.id];ft===void 0&&(ft={},ht[V.id]=ft);let k=ft[lt];return k===void 0&&(k=y(g()),ft[lt]=k),k}function y(C){const V=[],et=[],lt=[];for(let ht=0;ht<i;ht++)V[ht]=0,et[ht]=0,lt[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:et,attributeDivisors:lt,object:C,attributes:{},index:null}}function S(C,V,et,lt){const ht=c.attributes,ft=V.attributes;let k=0;const ct=et.getAttributes();for(const K in ct)if(ct[K].location>=0){const Tt=ht[K];let Vt=ft[K];if(Vt===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(Vt=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(Vt=C.instanceColor)),Tt===void 0||Tt.attribute!==Vt||Vt&&Tt.data!==Vt.data)return!0;k++}return c.attributesNum!==k||c.index!==lt}function E(C,V,et,lt){const ht={},ft=V.attributes;let k=0;const ct=et.getAttributes();for(const K in ct)if(ct[K].location>=0){let Tt=ft[K];Tt===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(Tt=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(Tt=C.instanceColor));const Vt={};Vt.attribute=Tt,Tt&&Tt.data&&(Vt.data=Tt.data),ht[K]=Vt,k++}c.attributes=ht,c.attributesNum=k,c.index=lt}function T(){const C=c.newAttributes;for(let V=0,et=C.length;V<et;V++)C[V]=0}function M(C){x(C,0)}function x(C,V){const et=c.newAttributes,lt=c.enabledAttributes,ht=c.attributeDivisors;et[C]=1,lt[C]===0&&(o.enableVertexAttribArray(C),lt[C]=1),ht[C]!==V&&(o.vertexAttribDivisor(C,V),ht[C]=V)}function L(){const C=c.newAttributes,V=c.enabledAttributes;for(let et=0,lt=V.length;et<lt;et++)V[et]!==C[et]&&(o.disableVertexAttribArray(et),V[et]=0)}function N(C,V,et,lt,ht,ft,k){k===!0?o.vertexAttribIPointer(C,V,et,ht,ft):o.vertexAttribPointer(C,V,et,lt,ht,ft)}function D(C,V,et,lt){T();const ht=lt.attributes,ft=et.getAttributes(),k=V.defaultAttributeValues;for(const ct in ft){const K=ft[ct];if(K.location>=0){let Mt=ht[ct];if(Mt===void 0&&(ct==="instanceMatrix"&&C.instanceMatrix&&(Mt=C.instanceMatrix),ct==="instanceColor"&&C.instanceColor&&(Mt=C.instanceColor)),Mt!==void 0){const Tt=Mt.normalized,Vt=Mt.itemSize,re=e.get(Mt);if(re===void 0)continue;const Se=re.buffer,B=re.type,dt=re.bytesPerElement,$=B===o.INT||B===o.UNSIGNED_INT||Mt.gpuType===vm;if(Mt.isInterleavedBufferAttribute){const at=Mt.data,st=at.stride,_t=Mt.offset;if(at.isInstancedInterleavedBuffer){for(let yt=0;yt<K.locationSize;yt++)x(K.location+yt,at.meshPerAttribute);C.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let yt=0;yt<K.locationSize;yt++)M(K.location+yt);o.bindBuffer(o.ARRAY_BUFFER,Se);for(let yt=0;yt<K.locationSize;yt++)N(K.location+yt,Vt/K.locationSize,B,Tt,st*dt,(_t+Vt/K.locationSize*yt)*dt,$)}else{if(Mt.isInstancedBufferAttribute){for(let at=0;at<K.locationSize;at++)x(K.location+at,Mt.meshPerAttribute);C.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let at=0;at<K.locationSize;at++)M(K.location+at);o.bindBuffer(o.ARRAY_BUFFER,Se);for(let at=0;at<K.locationSize;at++)N(K.location+at,Vt/K.locationSize,B,Tt,Vt*dt,Vt/K.locationSize*at*dt,$)}}else if(k!==void 0){const Tt=k[ct];if(Tt!==void 0)switch(Tt.length){case 2:o.vertexAttrib2fv(K.location,Tt);break;case 3:o.vertexAttrib3fv(K.location,Tt);break;case 4:o.vertexAttrib4fv(K.location,Tt);break;default:o.vertexAttrib1fv(K.location,Tt)}}}}L()}function F(){G();for(const C in r){const V=r[C];for(const et in V){const lt=V[et];for(const ht in lt)v(lt[ht].object),delete lt[ht];delete V[et]}delete r[C]}}function P(C){if(r[C.id]===void 0)return;const V=r[C.id];for(const et in V){const lt=V[et];for(const ht in lt)v(lt[ht].object),delete lt[ht];delete V[et]}delete r[C.id]}function I(C){for(const V in r){const et=r[V];if(et[C.id]===void 0)continue;const lt=et[C.id];for(const ht in lt)v(lt[ht].object),delete lt[ht];delete et[C.id]}}function G(){w(),h=!0,c!==l&&(c=l,p(c.object))}function w(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:G,resetDefaultState:w,dispose:F,releaseStatesOfGeometry:P,releaseStatesOfProgram:I,initAttributes:T,enableAttribute:M,disableUnusedAttributes:L}}function WR(o,e,i){let r;function l(p){r=p}function c(p,v){o.drawArrays(r,p,v),i.update(v,r,1)}function h(p,v,m){m!==0&&(o.drawArraysInstanced(r,p,v,m),i.update(v,r,m))}function d(p,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,v,0,m);let S=0;for(let E=0;E<m;E++)S+=v[E];i.update(S,r,1)}function g(p,v,m,y){if(m===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<p.length;E++)h(p[E],v[E],y[E]);else{S.multiDrawArraysInstancedWEBGL(r,p,0,v,0,y,0,m);let E=0;for(let T=0;T<m;T++)E+=v[T]*y[T];i.update(E,r,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=g}function jR(o,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(I){return!(I!==Ii&&r.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(I){const G=I===Il&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==$i&&r.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Qi&&!G)}function g(I){if(I==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=g(p);v!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const m=i.logarithmicDepthBuffer===!0,y=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=E>0,P=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:g,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:m,reversedDepthBuffer:y,maxTextures:S,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:L,maxVaryings:N,maxFragmentUniforms:D,vertexTextures:F,maxSamples:P}}function ZR(o){const e=this;let i=null,r=0,l=!1,c=!1;const h=new Yr,d=new pe,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(m,y){const S=m.length!==0||y||r!==0||l;return l=y,r=m.length,S},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(m,y){i=v(m,y,0)},this.setState=function(m,y,S){const E=m.clippingPlanes,T=m.clipIntersection,M=m.clipShadows,x=o.get(m);if(!l||E===null||E.length===0||c&&!M)c?v(null):p();else{const L=c?0:r,N=L*4;let D=x.clippingState||null;g.value=D,D=v(E,y,N,S);for(let F=0;F!==N;++F)D[F]=i[F];x.clippingState=D,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=L}};function p(){g.value!==i&&(g.value=i,g.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(m,y,S,E){const T=m!==null?m.length:0;let M=null;if(T!==0){if(M=g.value,E!==!0||M===null){const x=S+T*4,L=y.matrixWorldInverse;d.getNormalMatrix(L),(M===null||M.length<x)&&(M=new Float32Array(x));for(let N=0,D=S;N!==T;++N,D+=4)h.copy(m[N]).applyMatrix4(L,d),h.normal.toArray(M,D),M[D+3]=h.constant}g.value=M,g.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,M}}function KR(o){let e=new WeakMap;function i(h,d){return d===Np?h.mapping=go:d===Lp&&(h.mapping=vo),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Np||d===Lp)if(e.has(h)){const g=e.get(h).texture;return i(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const p=new R1(g.height);return p.fromEquirectangularTexture(o,h),e.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}const co=4,zy=[.125,.215,.35,.446,.526,.582],Kr=20,gp=new Um,Py=new xe;let vp=null,_p=0,yp=0,xp=!1;const Wr=(1+Math.sqrt(5))/2,uo=1/Wr,Iy=[new q(-Wr,uo,0),new q(Wr,uo,0),new q(-uo,0,Wr),new q(uo,0,Wr),new q(0,Wr,-uo),new q(0,Wr,uo),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],QR=new q;class By{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100,c={}){const{size:h=256,position:d=QR}=c;vp=this._renderer.getRenderTarget(),_p=this._renderer.getActiveCubeFace(),yp=this._renderer.getActiveMipmapLevel(),xp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,r,l,g,d),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vp,_p,yp),this._renderer.xr.enabled=xp,e.scissorTest=!1,Vc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===go||e.mapping===vo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vp=this._renderer.getRenderTarget(),_p=this._renderer.getActiveCubeFace(),yp=this._renderer.getActiveMipmapLevel(),xp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:Il,format:Ii,colorSpace:_o,depthBuffer:!1},l=Fy(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fy(e,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=JR(c)),this._blurMaterial=$R(c,e,i)}return l}_compileMaterial(e){const i=new Qn(this._lodPlanes[0],e);this._renderer.compile(i,gp)}_sceneToCubeUV(e,i,r,l,c){const g=new Oi(90,1,i,r),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,y=m.autoClear,S=m.toneMapping;m.getClearColor(Py),m.toneMapping=hr,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(l),m.clearDepth(),m.setRenderTarget(null));const T=new Rx({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),M=new Qn(new Fl,T);let x=!1;const L=e.background;L?L.isColor&&(T.color.copy(L),e.background=null,x=!0):(T.color.copy(Py),x=!0);for(let N=0;N<6;N++){const D=N%3;D===0?(g.up.set(0,p[N],0),g.position.set(c.x,c.y,c.z),g.lookAt(c.x+v[N],c.y,c.z)):D===1?(g.up.set(0,0,p[N]),g.position.set(c.x,c.y,c.z),g.lookAt(c.x,c.y+v[N],c.z)):(g.up.set(0,p[N],0),g.position.set(c.x,c.y,c.z),g.lookAt(c.x,c.y,c.z+v[N]));const F=this._cubeSize;Vc(l,D*F,N>2?F:0,F,F),m.setRenderTarget(l),x&&m.render(M,g),m.render(e,g)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=S,m.autoClear=y,e.background=L}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===go||e.mapping===vo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hy());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Qn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const g=this._cubeSize;Vc(i,0,0,3*g,2*g),r.setRenderTarget(i),r.render(h,gp)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=Iy[(l-c-1)%Iy.length];this._blur(e,c-1,c,h,d)}i.autoClear=r}_blur(e,i,r,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,l,"latitudinal",c),this._halfBlur(h,e,r,r,l,"longitudinal",c)}_halfBlur(e,i,r,l,c,h,d){const g=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new Qn(this._lodPlanes[l],p),y=p.uniforms,S=this._sizeLods[r]-1,E=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*Kr-1),T=c/E,M=isFinite(c)?1+Math.floor(v*T):Kr;M>Kr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Kr}`);const x=[];let L=0;for(let I=0;I<Kr;++I){const G=I/T,w=Math.exp(-G*G/2);x.push(w),I===0?L+=w:I<M&&(L+=2*w)}for(let I=0;I<x.length;I++)x[I]=x[I]/L;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=x,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:N}=this;y.dTheta.value=E,y.mipInt.value=N-r;const D=this._sizeLods[l],F=3*D*(l>N-co?l-N+co:0),P=4*(this._cubeSize-D);Vc(i,F,P,3*D,2*D),g.setRenderTarget(i),g.render(m,gp)}}function JR(o){const e=[],i=[],r=[];let l=o;const c=o-co+1+zy.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let g=1/d;h>o-co?g=zy[h-o+co-1]:h===0&&(g=0),r.push(g);const p=1/(d-2),v=-p,m=1+p,y=[v,v,m,v,m,m,v,v,m,m,v,m],S=6,E=6,T=3,M=2,x=1,L=new Float32Array(T*E*S),N=new Float32Array(M*E*S),D=new Float32Array(x*E*S);for(let P=0;P<S;P++){const I=P%3*2/3-1,G=P>2?0:-1,w=[I,G,0,I+2/3,G,0,I+2/3,G+1,0,I,G,0,I+2/3,G+1,0,I,G+1,0];L.set(w,T*E*P),N.set(y,M*E*P);const C=[P,P,P,P,P,P];D.set(C,x*E*P)}const F=new An;F.setAttribute("position",new hi(L,T)),F.setAttribute("uv",new hi(N,M)),F.setAttribute("faceIndex",new hi(D,x)),e.push(F),l>co&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function Fy(o,e,i){const r=new ts(o,e,i);return r.texture.mapping=nf,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Vc(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function $R(o,e,i){const r=new Float32Array(Kr),l=new q(0,1,0);return new ea({name:"SphericalGaussianBlur",defines:{n:Kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Nm(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Hy(){return new ea({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nm(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Gy(){return new ea({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Nm(){return`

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
	`}function tC(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const g=d.mapping,p=g===Np||g===Lp,v=g===go||g===vo;if(p||v){let m=e.get(d);const y=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new By(o)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const S=d.image;return p&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new By(o)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function l(d){let g=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&g++;return g===p}function c(d){const g=d.target;g.removeEventListener("dispose",c);const p=e.get(g);p!==void 0&&(e.delete(g),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function eC(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Pl("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function nC(o,e,i,r){const l={},c=new WeakMap;function h(m){const y=m.target;y.index!==null&&e.remove(y.index);for(const E in y.attributes)e.remove(y.attributes[E]);y.removeEventListener("dispose",h),delete l[y.id];const S=c.get(y);S&&(e.remove(S),c.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(m,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function g(m){const y=m.attributes;for(const S in y)e.update(y[S],o.ARRAY_BUFFER)}function p(m){const y=[],S=m.index,E=m.attributes.position;let T=0;if(S!==null){const L=S.array;T=S.version;for(let N=0,D=L.length;N<D;N+=3){const F=L[N+0],P=L[N+1],I=L[N+2];y.push(F,P,P,I,I,F)}}else if(E!==void 0){const L=E.array;T=E.version;for(let N=0,D=L.length/3-1;N<D;N+=3){const F=N+0,P=N+1,I=N+2;y.push(F,P,P,I,I,F)}}else return;const M=new(Ex(y)?wx:Cx)(y,1);M.version=T;const x=c.get(m);x&&e.remove(x),c.set(m,M)}function v(m){const y=c.get(m);if(y){const S=m.index;S!==null&&y.version<S.version&&p(m)}else p(m);return c.get(m)}return{get:d,update:g,getWireframeAttribute:v}}function iC(o,e,i){let r;function l(y){r=y}let c,h;function d(y){c=y.type,h=y.bytesPerElement}function g(y,S){o.drawElements(r,S,c,y*h),i.update(S,r,1)}function p(y,S,E){E!==0&&(o.drawElementsInstanced(r,S,c,y*h,E),i.update(S,r,E))}function v(y,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,c,y,0,E);let M=0;for(let x=0;x<E;x++)M+=S[x];i.update(M,r,1)}function m(y,S,E,T){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<y.length;x++)p(y[x]/h,S[x],T[x]);else{M.multiDrawElementsInstancedWEBGL(r,S,0,c,y,0,T,0,E);let x=0;for(let L=0;L<E;L++)x+=S[L]*T[L];i.update(x,r,1)}}this.setMode=l,this.setIndex=d,this.render=g,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function aC(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function rC(o,e,i){const r=new WeakMap,l=new sn;function c(h,d,g){const p=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let y=r.get(d);if(y===void 0||y.count!==m){let w=function(){I.dispose(),r.delete(d),d.removeEventListener("dispose",w)};y!==void 0&&y.texture.dispose();const S=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,T=d.morphAttributes.color!==void 0,M=d.morphAttributes.position||[],x=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let N=0;S===!0&&(N=1),E===!0&&(N=2),T===!0&&(N=3);let D=d.attributes.position.count*N,F=1;D>e.maxTextureSize&&(F=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const P=new Float32Array(D*F*4*m),I=new Tx(P,D,F,m);I.type=Qi,I.needsUpdate=!0;const G=N*4;for(let C=0;C<m;C++){const V=M[C],et=x[C],lt=L[C],ht=D*F*4*C;for(let ft=0;ft<V.count;ft++){const k=ft*G;S===!0&&(l.fromBufferAttribute(V,ft),P[ht+k+0]=l.x,P[ht+k+1]=l.y,P[ht+k+2]=l.z,P[ht+k+3]=0),E===!0&&(l.fromBufferAttribute(et,ft),P[ht+k+4]=l.x,P[ht+k+5]=l.y,P[ht+k+6]=l.z,P[ht+k+7]=0),T===!0&&(l.fromBufferAttribute(lt,ft),P[ht+k+8]=l.x,P[ht+k+9]=l.y,P[ht+k+10]=l.z,P[ht+k+11]=lt.itemSize===4?l.w:1)}}y={count:m,texture:I,size:new $t(D,F)},r.set(d,y),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let S=0;for(let T=0;T<p.length;T++)S+=p[T];const E=d.morphTargetsRelative?1:1-S;g.getUniforms().setValue(o,"morphTargetBaseInfluence",E),g.getUniforms().setValue(o,"morphTargetInfluences",p)}g.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:c}}function sC(o,e,i,r){let l=new WeakMap;function c(g){const p=r.render.frame,v=g.geometry,m=e.get(g,v);if(l.get(m)!==p&&(e.update(m),l.set(m,p)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),l.get(g)!==p&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),l.set(g,p))),g.isSkinnedMesh){const y=g.skeleton;l.get(y)!==p&&(y.update(),l.set(y,p))}return m}function h(){l=new WeakMap}function d(g){const p=g.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:h}}const qx=new Ln,Vy=new Ix(1,1),Yx=new Tx,Wx=new c1,jx=new Nx,Xy=[],ky=[],qy=new Float32Array(16),Yy=new Float32Array(9),Wy=new Float32Array(4);function Mo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let c=Xy[l];if(c===void 0&&(c=new Float32Array(l),Xy[l]=c),e!==0){r.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function xn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function Sn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function rf(o,e){let i=ky[e];i===void 0&&(i=new Int32Array(e),ky[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function oC(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function lC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2fv(this.addr,e),Sn(i,e)}}function uC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(xn(i,e))return;o.uniform3fv(this.addr,e),Sn(i,e)}}function cC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4fv(this.addr,e),Sn(i,e)}}function fC(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(xn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Sn(i,e)}else{if(xn(i,r))return;Wy.set(r),o.uniformMatrix2fv(this.addr,!1,Wy),Sn(i,r)}}function hC(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(xn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Sn(i,e)}else{if(xn(i,r))return;Yy.set(r),o.uniformMatrix3fv(this.addr,!1,Yy),Sn(i,r)}}function dC(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(xn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Sn(i,e)}else{if(xn(i,r))return;qy.set(r),o.uniformMatrix4fv(this.addr,!1,qy),Sn(i,r)}}function pC(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function mC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2iv(this.addr,e),Sn(i,e)}}function gC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(xn(i,e))return;o.uniform3iv(this.addr,e),Sn(i,e)}}function vC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4iv(this.addr,e),Sn(i,e)}}function _C(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function yC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2uiv(this.addr,e),Sn(i,e)}}function xC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(xn(i,e))return;o.uniform3uiv(this.addr,e),Sn(i,e)}}function SC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4uiv(this.addr,e),Sn(i,e)}}function MC(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(Vy.compareFunction=Mx,c=Vy):c=qx,i.setTexture2D(e||c,l)}function EC(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||Wx,l)}function TC(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||jx,l)}function bC(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||Yx,l)}function AC(o){switch(o){case 5126:return oC;case 35664:return lC;case 35665:return uC;case 35666:return cC;case 35674:return fC;case 35675:return hC;case 35676:return dC;case 5124:case 35670:return pC;case 35667:case 35671:return mC;case 35668:case 35672:return gC;case 35669:case 35673:return vC;case 5125:return _C;case 36294:return yC;case 36295:return xC;case 36296:return SC;case 35678:case 36198:case 36298:case 36306:case 35682:return MC;case 35679:case 36299:case 36307:return EC;case 35680:case 36300:case 36308:case 36293:return TC;case 36289:case 36303:case 36311:case 36292:return bC}}function RC(o,e){o.uniform1fv(this.addr,e)}function CC(o,e){const i=Mo(e,this.size,2);o.uniform2fv(this.addr,i)}function wC(o,e){const i=Mo(e,this.size,3);o.uniform3fv(this.addr,i)}function DC(o,e){const i=Mo(e,this.size,4);o.uniform4fv(this.addr,i)}function UC(o,e){const i=Mo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function NC(o,e){const i=Mo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function LC(o,e){const i=Mo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function OC(o,e){o.uniform1iv(this.addr,e)}function zC(o,e){o.uniform2iv(this.addr,e)}function PC(o,e){o.uniform3iv(this.addr,e)}function IC(o,e){o.uniform4iv(this.addr,e)}function BC(o,e){o.uniform1uiv(this.addr,e)}function FC(o,e){o.uniform2uiv(this.addr,e)}function HC(o,e){o.uniform3uiv(this.addr,e)}function GC(o,e){o.uniform4uiv(this.addr,e)}function VC(o,e,i){const r=this.cache,l=e.length,c=rf(i,l);xn(r,c)||(o.uniform1iv(this.addr,c),Sn(r,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||qx,c[h])}function XC(o,e,i){const r=this.cache,l=e.length,c=rf(i,l);xn(r,c)||(o.uniform1iv(this.addr,c),Sn(r,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||Wx,c[h])}function kC(o,e,i){const r=this.cache,l=e.length,c=rf(i,l);xn(r,c)||(o.uniform1iv(this.addr,c),Sn(r,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||jx,c[h])}function qC(o,e,i){const r=this.cache,l=e.length,c=rf(i,l);xn(r,c)||(o.uniform1iv(this.addr,c),Sn(r,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Yx,c[h])}function YC(o){switch(o){case 5126:return RC;case 35664:return CC;case 35665:return wC;case 35666:return DC;case 35674:return UC;case 35675:return NC;case 35676:return LC;case 5124:case 35670:return OC;case 35667:case 35671:return zC;case 35668:case 35672:return PC;case 35669:case 35673:return IC;case 5125:return BC;case 36294:return FC;case 36295:return HC;case 36296:return GC;case 35678:case 36198:case 36298:case 36306:case 35682:return VC;case 35679:case 36299:case 36307:return XC;case 35680:case 36300:case 36308:case 36293:return kC;case 36289:case 36303:case 36311:case 36292:return qC}}class WC{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=AC(i.type)}}class jC{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=YC(i.type)}}class ZC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],r)}}}const Sp=/(\w+)(\])?(\[|\.)?/g;function jy(o,e){o.seq.push(e),o.map[e.id]=e}function KC(o,e,i){const r=o.name,l=r.length;for(Sp.lastIndex=0;;){const c=Sp.exec(r),h=Sp.lastIndex;let d=c[1];const g=c[2]==="]",p=c[3];if(g&&(d=d|0),p===void 0||p==="["&&h+2===l){jy(i,p===void 0?new WC(d,o,e):new jC(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new ZC(d),jy(i,m)),i=m}}}class jc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);KC(c,h,this)}}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],g=r[d.id];g.needsUpdate!==!1&&d.setValue(e,g.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&r.push(h)}return r}}function Zy(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const QC=37297;let JC=0;function $C(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const Ky=new pe;function t2(o){Ne._getMatrix(Ky,Ne.workingColorSpace,o);const e=`mat3( ${Ky.elements.map(i=>i.toFixed(4))} )`;switch(Ne.getTransfer(o)){case Qc:return[e,"LinearTransferOETF"];case ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Qy(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),c=(o.getShaderInfoLog(e)||"").trim();if(r&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+$C(o.getShaderSource(e),d)}else return c}function e2(o,e){const i=t2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function n2(o,e){let i;switch(e){case ST:i="Linear";break;case MT:i="Reinhard";break;case ET:i="Cineon";break;case TT:i="ACESFilmic";break;case AT:i="AgX";break;case RT:i="Neutral";break;case bT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Xc=new q;function i2(){Ne.getLuminanceCoefficients(Xc);const o=Xc.x.toFixed(4),e=Xc.y.toFixed(4),i=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function r2(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function s2(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function bl(o){return o!==""}function Jy(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $y(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const o2=/^[ \t]*#include +<([\w\d./]+)>/gm;function dm(o){return o.replace(o2,u2)}const l2=new Map;function u2(o,e){let i=me[e];if(i===void 0){const r=l2.get(e);if(r!==void 0)i=me[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return dm(i)}const c2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tx(o){return o.replace(c2,f2)}function f2(o,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function ex(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function h2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===fx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===tT?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ea&&(e="SHADOWMAP_TYPE_VSM"),e}function d2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case go:case vo:e="ENVMAP_TYPE_CUBE";break;case nf:e="ENVMAP_TYPE_CUBE_UV";break}return e}function p2(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===vo&&(e="ENVMAP_MODE_REFRACTION"),e}function m2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case hx:e="ENVMAP_BLENDING_MULTIPLY";break;case yT:e="ENVMAP_BLENDING_MIX";break;case xT:e="ENVMAP_BLENDING_ADD";break}return e}function g2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function v2(o,e,i,r){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const g=h2(i),p=d2(i),v=p2(i),m=m2(i),y=g2(i),S=a2(i),E=r2(c),T=l.createProgram();let M,x,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(bl).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(bl).join(`
`),x.length>0&&(x+=`
`)):(M=[ex(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),x=[ex(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==hr?"#define TONE_MAPPING":"",i.toneMapping!==hr?me.tonemapping_pars_fragment:"",i.toneMapping!==hr?n2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,e2("linearToOutputTexel",i.outputColorSpace),i2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(bl).join(`
`)),h=dm(h),h=Jy(h,i),h=$y(h,i),d=dm(d),d=Jy(d,i),d=$y(d,i),h=tx(h),d=tx(d),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===$_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===$_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const N=L+M+h,D=L+x+d,F=Zy(l,l.VERTEX_SHADER,N),P=Zy(l,l.FRAGMENT_SHADER,D);l.attachShader(T,F),l.attachShader(T,P),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function I(V){if(o.debug.checkShaderErrors){const et=l.getProgramInfoLog(T)||"",lt=l.getShaderInfoLog(F)||"",ht=l.getShaderInfoLog(P)||"",ft=et.trim(),k=lt.trim(),ct=ht.trim();let K=!0,Mt=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(K=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,F,P);else{const Tt=Qy(l,F,"vertex"),Vt=Qy(l,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+ft+`
`+Tt+`
`+Vt)}else ft!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ft):(k===""||ct==="")&&(Mt=!1);Mt&&(V.diagnostics={runnable:K,programLog:ft,vertexShader:{log:k,prefix:M},fragmentShader:{log:ct,prefix:x}})}l.deleteShader(F),l.deleteShader(P),G=new jc(l,T),w=s2(l,T)}let G;this.getUniforms=function(){return G===void 0&&I(this),G};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(T,QC)),C},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=JC++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=F,this.fragmentShader=P,this}let _2=0;class y2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new x2(e),i.set(e,r)),r}}class x2{constructor(e){this.id=_2++,this.code=e,this.usedTimes=0}}function S2(o,e,i,r,l,c,h){const d=new bx,g=new y2,p=new Set,v=[],m=l.logarithmicDepthBuffer,y=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(w){return p.add(w),w===0?"uv":`uv${w}`}function M(w,C,V,et,lt){const ht=et.fog,ft=lt.geometry,k=w.isMeshStandardMaterial?et.environment:null,ct=(w.isMeshStandardMaterial?i:e).get(w.envMap||k),K=ct&&ct.mapping===nf?ct.image.height:null,Mt=E[w.type];w.precision!==null&&(S=l.getMaxPrecision(w.precision),S!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",S,"instead."));const Tt=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Vt=Tt!==void 0?Tt.length:0;let re=0;ft.morphAttributes.position!==void 0&&(re=1),ft.morphAttributes.normal!==void 0&&(re=2),ft.morphAttributes.color!==void 0&&(re=3);let Se,B,dt,$;if(Mt){const be=Ki[Mt];Se=be.vertexShader,B=be.fragmentShader}else Se=w.vertexShader,B=w.fragmentShader,g.update(w),dt=g.getVertexShaderID(w),$=g.getFragmentShaderID(w);const at=o.getRenderTarget(),st=o.state.buffers.depth.getReversed(),_t=lt.isInstancedMesh===!0,yt=lt.isBatchedMesh===!0,xt=!!w.map,zt=!!w.matcap,z=!!ct,Te=!!w.aoMap,Yt=!!w.lightMap,Ot=!!w.bumpMap,Ut=!!w.normalMap,se=!!w.displacementMap,Gt=!!w.emissiveMap,le=!!w.metalnessMap,Ye=!!w.roughnessMap,je=w.anisotropy>0,U=w.clearcoat>0,A=w.dispersion>0,it=w.iridescence>0,gt=w.sheen>0,Et=w.transmission>0,pt=je&&!!w.anisotropyMap,qt=U&&!!w.clearcoatMap,wt=U&&!!w.clearcoatNormalMap,Kt=U&&!!w.clearcoatRoughnessMap,Jt=it&&!!w.iridescenceMap,Rt=it&&!!w.iridescenceThicknessMap,Pt=gt&&!!w.sheenColorMap,ae=gt&&!!w.sheenRoughnessMap,Qt=!!w.specularMap,It=!!w.specularColorMap,fe=!!w.specularIntensityMap,X=Et&&!!w.transmissionMap,Ct=Et&&!!w.thicknessMap,Nt=!!w.gradientMap,kt=!!w.alphaMap,bt=w.alphaTest>0,St=!!w.alphaHash,Zt=!!w.extensions;let ce=hr;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ce=o.toneMapping);const Ve={shaderID:Mt,shaderType:w.type,shaderName:w.name,vertexShader:Se,fragmentShader:B,defines:w.defines,customVertexShaderID:dt,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:S,batching:yt,batchingColor:yt&&lt._colorsTexture!==null,instancing:_t,instancingColor:_t&&lt.instanceColor!==null,instancingMorph:_t&&lt.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:at===null?o.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:_o,alphaToCoverage:!!w.alphaToCoverage,map:xt,matcap:zt,envMap:z,envMapMode:z&&ct.mapping,envMapCubeUVHeight:K,aoMap:Te,lightMap:Yt,bumpMap:Ot,normalMap:Ut,displacementMap:y&&se,emissiveMap:Gt,normalMapObjectSpace:Ut&&w.normalMapType===UT,normalMapTangentSpace:Ut&&w.normalMapType===Sx,metalnessMap:le,roughnessMap:Ye,anisotropy:je,anisotropyMap:pt,clearcoat:U,clearcoatMap:qt,clearcoatNormalMap:wt,clearcoatRoughnessMap:Kt,dispersion:A,iridescence:it,iridescenceMap:Jt,iridescenceThicknessMap:Rt,sheen:gt,sheenColorMap:Pt,sheenRoughnessMap:ae,specularMap:Qt,specularColorMap:It,specularIntensityMap:fe,transmission:Et,transmissionMap:X,thicknessMap:Ct,gradientMap:Nt,opaque:w.transparent===!1&&w.blending===fo&&w.alphaToCoverage===!1,alphaMap:kt,alphaTest:bt,alphaHash:St,combine:w.combine,mapUv:xt&&T(w.map.channel),aoMapUv:Te&&T(w.aoMap.channel),lightMapUv:Yt&&T(w.lightMap.channel),bumpMapUv:Ot&&T(w.bumpMap.channel),normalMapUv:Ut&&T(w.normalMap.channel),displacementMapUv:se&&T(w.displacementMap.channel),emissiveMapUv:Gt&&T(w.emissiveMap.channel),metalnessMapUv:le&&T(w.metalnessMap.channel),roughnessMapUv:Ye&&T(w.roughnessMap.channel),anisotropyMapUv:pt&&T(w.anisotropyMap.channel),clearcoatMapUv:qt&&T(w.clearcoatMap.channel),clearcoatNormalMapUv:wt&&T(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Kt&&T(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&T(w.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&T(w.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&T(w.sheenColorMap.channel),sheenRoughnessMapUv:ae&&T(w.sheenRoughnessMap.channel),specularMapUv:Qt&&T(w.specularMap.channel),specularColorMapUv:It&&T(w.specularColorMap.channel),specularIntensityMapUv:fe&&T(w.specularIntensityMap.channel),transmissionMapUv:X&&T(w.transmissionMap.channel),thicknessMapUv:Ct&&T(w.thicknessMap.channel),alphaMapUv:kt&&T(w.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(Ut||je),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:lt.isPoints===!0&&!!ft.attributes.uv&&(xt||kt),fog:!!ht,useFog:w.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:st,skinning:lt.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:Vt,morphTextureStride:re,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:ce,decodeVideoTexture:xt&&w.map.isVideoTexture===!0&&Ne.getTransfer(w.map.colorSpace)===ke,decodeVideoTextureEmissive:Gt&&w.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(w.emissiveMap.colorSpace)===ke,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ta,flipSided:w.side===Jn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Zt&&w.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&w.extensions.multiDraw===!0||yt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ve.vertexUv1s=p.has(1),Ve.vertexUv2s=p.has(2),Ve.vertexUv3s=p.has(3),p.clear(),Ve}function x(w){const C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(const V in w.defines)C.push(V),C.push(w.defines[V]);return w.isRawShaderMaterial===!1&&(L(C,w),N(C,w),C.push(o.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function L(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function N(w,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),C.gradientMap&&d.enable(22),w.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),w.push(d.mask)}function D(w){const C=E[w.type];let V;if(C){const et=Ki[C];V=E1.clone(et.uniforms)}else V=w.uniforms;return V}function F(w,C){let V;for(let et=0,lt=v.length;et<lt;et++){const ht=v[et];if(ht.cacheKey===C){V=ht,++V.usedTimes;break}}return V===void 0&&(V=new v2(o,C,w,c),v.push(V)),V}function P(w){if(--w.usedTimes===0){const C=v.indexOf(w);v[C]=v[v.length-1],v.pop(),w.destroy()}}function I(w){g.remove(w)}function G(){g.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:D,acquireProgram:F,releaseProgram:P,releaseShaderCache:I,programs:v,dispose:G}}function M2(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function l(h,d,g){o.get(h)[d]=g}function c(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function E2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function nx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function ix(){const o=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function h(m,y,S,E,T,M){let x=o[e];return x===void 0?(x={id:m.id,object:m,geometry:y,material:S,groupOrder:E,renderOrder:m.renderOrder,z:T,group:M},o[e]=x):(x.id=m.id,x.object=m,x.geometry=y,x.material=S,x.groupOrder=E,x.renderOrder=m.renderOrder,x.z=T,x.group=M),e++,x}function d(m,y,S,E,T,M){const x=h(m,y,S,E,T,M);S.transmission>0?r.push(x):S.transparent===!0?l.push(x):i.push(x)}function g(m,y,S,E,T,M){const x=h(m,y,S,E,T,M);S.transmission>0?r.unshift(x):S.transparent===!0?l.unshift(x):i.unshift(x)}function p(m,y){i.length>1&&i.sort(m||E2),r.length>1&&r.sort(y||nx),l.length>1&&l.sort(y||nx)}function v(){for(let m=e,y=o.length;m<y;m++){const S=o[m];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:d,unshift:g,finish:v,sort:p}}function T2(){let o=new WeakMap;function e(r,l){const c=o.get(r);let h;return c===void 0?(h=new ix,o.set(r,[h])):l>=c.length?(h=new ix,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function b2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new q,color:new xe};break;case"SpotLight":i={position:new q,direction:new q,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new q,color:new xe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new q,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":i={color:new xe,position:new q,halfWidth:new q,halfHeight:new q};break}return o[e.id]=i,i}}}function A2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let R2=0;function C2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function w2(o){const e=new b2,i=A2(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new q);const l=new q,c=new qe,h=new qe;function d(p){let v=0,m=0,y=0;for(let w=0;w<9;w++)r.probe[w].set(0,0,0);let S=0,E=0,T=0,M=0,x=0,L=0,N=0,D=0,F=0,P=0,I=0;p.sort(C2);for(let w=0,C=p.length;w<C;w++){const V=p[w],et=V.color,lt=V.intensity,ht=V.distance,ft=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)v+=et.r*lt,m+=et.g*lt,y+=et.b*lt;else if(V.isLightProbe){for(let k=0;k<9;k++)r.probe[k].addScaledVector(V.sh.coefficients[k],lt);I++}else if(V.isDirectionalLight){const k=e.get(V);if(k.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const ct=V.shadow,K=i.get(V);K.shadowIntensity=ct.intensity,K.shadowBias=ct.bias,K.shadowNormalBias=ct.normalBias,K.shadowRadius=ct.radius,K.shadowMapSize=ct.mapSize,r.directionalShadow[S]=K,r.directionalShadowMap[S]=ft,r.directionalShadowMatrix[S]=V.shadow.matrix,L++}r.directional[S]=k,S++}else if(V.isSpotLight){const k=e.get(V);k.position.setFromMatrixPosition(V.matrixWorld),k.color.copy(et).multiplyScalar(lt),k.distance=ht,k.coneCos=Math.cos(V.angle),k.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),k.decay=V.decay,r.spot[T]=k;const ct=V.shadow;if(V.map&&(r.spotLightMap[F]=V.map,F++,ct.updateMatrices(V),V.castShadow&&P++),r.spotLightMatrix[T]=ct.matrix,V.castShadow){const K=i.get(V);K.shadowIntensity=ct.intensity,K.shadowBias=ct.bias,K.shadowNormalBias=ct.normalBias,K.shadowRadius=ct.radius,K.shadowMapSize=ct.mapSize,r.spotShadow[T]=K,r.spotShadowMap[T]=ft,D++}T++}else if(V.isRectAreaLight){const k=e.get(V);k.color.copy(et).multiplyScalar(lt),k.halfWidth.set(V.width*.5,0,0),k.halfHeight.set(0,V.height*.5,0),r.rectArea[M]=k,M++}else if(V.isPointLight){const k=e.get(V);if(k.color.copy(V.color).multiplyScalar(V.intensity),k.distance=V.distance,k.decay=V.decay,V.castShadow){const ct=V.shadow,K=i.get(V);K.shadowIntensity=ct.intensity,K.shadowBias=ct.bias,K.shadowNormalBias=ct.normalBias,K.shadowRadius=ct.radius,K.shadowMapSize=ct.mapSize,K.shadowCameraNear=ct.camera.near,K.shadowCameraFar=ct.camera.far,r.pointShadow[E]=K,r.pointShadowMap[E]=ft,r.pointShadowMatrix[E]=V.shadow.matrix,N++}r.point[E]=k,E++}else if(V.isHemisphereLight){const k=e.get(V);k.skyColor.copy(V.color).multiplyScalar(lt),k.groundColor.copy(V.groundColor).multiplyScalar(lt),r.hemi[x]=k,x++}}M>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ft.LTC_FLOAT_1,r.rectAreaLTC2=Ft.LTC_FLOAT_2):(r.rectAreaLTC1=Ft.LTC_HALF_1,r.rectAreaLTC2=Ft.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=m,r.ambient[2]=y;const G=r.hash;(G.directionalLength!==S||G.pointLength!==E||G.spotLength!==T||G.rectAreaLength!==M||G.hemiLength!==x||G.numDirectionalShadows!==L||G.numPointShadows!==N||G.numSpotShadows!==D||G.numSpotMaps!==F||G.numLightProbes!==I)&&(r.directional.length=S,r.spot.length=T,r.rectArea.length=M,r.point.length=E,r.hemi.length=x,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=D+F-P,r.spotLightMap.length=F,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=I,G.directionalLength=S,G.pointLength=E,G.spotLength=T,G.rectAreaLength=M,G.hemiLength=x,G.numDirectionalShadows=L,G.numPointShadows=N,G.numSpotShadows=D,G.numSpotMaps=F,G.numLightProbes=I,r.version=R2++)}function g(p,v){let m=0,y=0,S=0,E=0,T=0;const M=v.matrixWorldInverse;for(let x=0,L=p.length;x<L;x++){const N=p[x];if(N.isDirectionalLight){const D=r.directional[m];D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),m++}else if(N.isSpotLight){const D=r.spot[S];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),S++}else if(N.isRectAreaLight){const D=r.rectArea[E];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),h.identity(),c.copy(N.matrixWorld),c.premultiply(M),h.extractRotation(c),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),E++}else if(N.isPointLight){const D=r.point[y];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),y++}else if(N.isHemisphereLight){const D=r.hemi[T];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(M),T++}}}return{setup:d,setupView:g,state:r}}function ax(o){const e=new w2(o),i=[],r=[];function l(v){p.camera=v,i.length=0,r.length=0}function c(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function g(v){e.setupView(i,v)}const p={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:g,pushLight:c,pushShadow:h}}function D2(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new ax(o),e.set(l,[d])):c>=h.length?(d=new ax(o),h.push(d)):d=h[c],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const U2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N2=`uniform sampler2D shadow_pass;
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
}`;function L2(o,e,i){let r=new Am;const l=new $t,c=new $t,h=new sn,d=new tb({depthPacking:DT}),g=new eb,p={},v=i.maxTextureSize,m={[dr]:Jn,[Jn]:dr,[Ta]:Ta},y=new ea({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:U2,fragmentShader:N2}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const E=new An;E.setAttribute("position",new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Qn(E,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fx;let x=this.type;this.render=function(P,I,G){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||P.length===0)return;const w=o.getRenderTarget(),C=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),et=o.state;et.setBlending(fr),et.buffers.depth.getReversed()===!0?et.buffers.color.setClear(0,0,0,0):et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const lt=x!==Ea&&this.type===Ea,ht=x===Ea&&this.type!==Ea;for(let ft=0,k=P.length;ft<k;ft++){const ct=P[ft],K=ct.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;l.copy(K.mapSize);const Mt=K.getFrameExtents();if(l.multiply(Mt),c.copy(K.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/Mt.x),l.x=c.x*Mt.x,K.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/Mt.y),l.y=c.y*Mt.y,K.mapSize.y=c.y)),K.map===null||lt===!0||ht===!0){const Vt=this.type!==Ea?{minFilter:fi,magFilter:fi}:{};K.map!==null&&K.map.dispose(),K.map=new ts(l.x,l.y,Vt),K.map.texture.name=ct.name+".shadowMap",K.camera.updateProjectionMatrix()}o.setRenderTarget(K.map),o.clear();const Tt=K.getViewportCount();for(let Vt=0;Vt<Tt;Vt++){const re=K.getViewport(Vt);h.set(c.x*re.x,c.y*re.y,c.x*re.z,c.y*re.w),et.viewport(h),K.updateMatrices(ct,Vt),r=K.getFrustum(),D(I,G,K.camera,ct,this.type)}K.isPointLightShadow!==!0&&this.type===Ea&&L(K,G),K.needsUpdate=!1}x=this.type,M.needsUpdate=!1,o.setRenderTarget(w,C,V)};function L(P,I){const G=e.update(T);y.defines.VSM_SAMPLES!==P.blurSamples&&(y.defines.VSM_SAMPLES=P.blurSamples,S.defines.VSM_SAMPLES=P.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new ts(l.x,l.y)),y.uniforms.shadow_pass.value=P.map.texture,y.uniforms.resolution.value=P.mapSize,y.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(I,null,G,y,T,null),S.uniforms.shadow_pass.value=P.mapPass.texture,S.uniforms.resolution.value=P.mapSize,S.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(I,null,G,S,T,null)}function N(P,I,G,w){let C=null;const V=G.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(V!==void 0)C=V;else if(C=G.isPointLight===!0?g:d,o.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const et=C.uuid,lt=I.uuid;let ht=p[et];ht===void 0&&(ht={},p[et]=ht);let ft=ht[lt];ft===void 0&&(ft=C.clone(),ht[lt]=ft,I.addEventListener("dispose",F)),C=ft}if(C.visible=I.visible,C.wireframe=I.wireframe,w===Ea?C.side=I.shadowSide!==null?I.shadowSide:I.side:C.side=I.shadowSide!==null?I.shadowSide:m[I.side],C.alphaMap=I.alphaMap,C.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,C.map=I.map,C.clipShadows=I.clipShadows,C.clippingPlanes=I.clippingPlanes,C.clipIntersection=I.clipIntersection,C.displacementMap=I.displacementMap,C.displacementScale=I.displacementScale,C.displacementBias=I.displacementBias,C.wireframeLinewidth=I.wireframeLinewidth,C.linewidth=I.linewidth,G.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const et=o.properties.get(C);et.light=G}return C}function D(P,I,G,w,C){if(P.visible===!1)return;if(P.layers.test(I.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&C===Ea)&&(!P.frustumCulled||r.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,P.matrixWorld);const lt=e.update(P),ht=P.material;if(Array.isArray(ht)){const ft=lt.groups;for(let k=0,ct=ft.length;k<ct;k++){const K=ft[k],Mt=ht[K.materialIndex];if(Mt&&Mt.visible){const Tt=N(P,Mt,w,C);P.onBeforeShadow(o,P,I,G,lt,Tt,K),o.renderBufferDirect(G,null,lt,Tt,P,K),P.onAfterShadow(o,P,I,G,lt,Tt,K)}}}else if(ht.visible){const ft=N(P,ht,w,C);P.onBeforeShadow(o,P,I,G,lt,ft,null),o.renderBufferDirect(G,null,lt,ft,P,null),P.onAfterShadow(o,P,I,G,lt,ft,null)}}const et=P.children;for(let lt=0,ht=et.length;lt<ht;lt++)D(et[lt],I,G,w,C)}function F(P){P.target.removeEventListener("dispose",F);for(const G in p){const w=p[G],C=P.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}const O2={[bp]:Ap,[Rp]:Dp,[Cp]:Up,[mo]:wp,[Ap]:bp,[Dp]:Rp,[Up]:Cp,[wp]:mo};function z2(o,e){function i(){let X=!1;const Ct=new sn;let Nt=null;const kt=new sn(0,0,0,0);return{setMask:function(bt){Nt!==bt&&!X&&(o.colorMask(bt,bt,bt,bt),Nt=bt)},setLocked:function(bt){X=bt},setClear:function(bt,St,Zt,ce,Ve){Ve===!0&&(bt*=ce,St*=ce,Zt*=ce),Ct.set(bt,St,Zt,ce),kt.equals(Ct)===!1&&(o.clearColor(bt,St,Zt,ce),kt.copy(Ct))},reset:function(){X=!1,Nt=null,kt.set(-1,0,0,0)}}}function r(){let X=!1,Ct=!1,Nt=null,kt=null,bt=null;return{setReversed:function(St){if(Ct!==St){const Zt=e.get("EXT_clip_control");St?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Ct=St;const ce=bt;bt=null,this.setClear(ce)}},getReversed:function(){return Ct},setTest:function(St){St?at(o.DEPTH_TEST):st(o.DEPTH_TEST)},setMask:function(St){Nt!==St&&!X&&(o.depthMask(St),Nt=St)},setFunc:function(St){if(Ct&&(St=O2[St]),kt!==St){switch(St){case bp:o.depthFunc(o.NEVER);break;case Ap:o.depthFunc(o.ALWAYS);break;case Rp:o.depthFunc(o.LESS);break;case mo:o.depthFunc(o.LEQUAL);break;case Cp:o.depthFunc(o.EQUAL);break;case wp:o.depthFunc(o.GEQUAL);break;case Dp:o.depthFunc(o.GREATER);break;case Up:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}kt=St}},setLocked:function(St){X=St},setClear:function(St){bt!==St&&(Ct&&(St=1-St),o.clearDepth(St),bt=St)},reset:function(){X=!1,Nt=null,kt=null,bt=null,Ct=!1}}}function l(){let X=!1,Ct=null,Nt=null,kt=null,bt=null,St=null,Zt=null,ce=null,Ve=null;return{setTest:function(be){X||(be?at(o.STENCIL_TEST):st(o.STENCIL_TEST))},setMask:function(be){Ct!==be&&!X&&(o.stencilMask(be),Ct=be)},setFunc:function(be,tn,vn){(Nt!==be||kt!==tn||bt!==vn)&&(o.stencilFunc(be,tn,vn),Nt=be,kt=tn,bt=vn)},setOp:function(be,tn,vn){(St!==be||Zt!==tn||ce!==vn)&&(o.stencilOp(be,tn,vn),St=be,Zt=tn,ce=vn)},setLocked:function(be){X=be},setClear:function(be){Ve!==be&&(o.clearStencil(be),Ve=be)},reset:function(){X=!1,Ct=null,Nt=null,kt=null,bt=null,St=null,Zt=null,ce=null,Ve=null}}}const c=new i,h=new r,d=new l,g=new WeakMap,p=new WeakMap;let v={},m={},y=new WeakMap,S=[],E=null,T=!1,M=null,x=null,L=null,N=null,D=null,F=null,P=null,I=new xe(0,0,0),G=0,w=!1,C=null,V=null,et=null,lt=null,ht=null;const ft=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ct=0;const K=o.getParameter(o.VERSION);K.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=ct>=1):K.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=ct>=2);let Mt=null,Tt={};const Vt=o.getParameter(o.SCISSOR_BOX),re=o.getParameter(o.VIEWPORT),Se=new sn().fromArray(Vt),B=new sn().fromArray(re);function dt(X,Ct,Nt,kt){const bt=new Uint8Array(4),St=o.createTexture();o.bindTexture(X,St),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Zt=0;Zt<Nt;Zt++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Ct,0,o.RGBA,1,1,kt,0,o.RGBA,o.UNSIGNED_BYTE,bt):o.texImage2D(Ct+Zt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,bt);return St}const $={};$[o.TEXTURE_2D]=dt(o.TEXTURE_2D,o.TEXTURE_2D,1),$[o.TEXTURE_CUBE_MAP]=dt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[o.TEXTURE_2D_ARRAY]=dt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),$[o.TEXTURE_3D]=dt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),at(o.DEPTH_TEST),h.setFunc(mo),Ot(!1),Ut(Z_),at(o.CULL_FACE),Te(fr);function at(X){v[X]!==!0&&(o.enable(X),v[X]=!0)}function st(X){v[X]!==!1&&(o.disable(X),v[X]=!1)}function _t(X,Ct){return m[X]!==Ct?(o.bindFramebuffer(X,Ct),m[X]=Ct,X===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Ct),X===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Ct),!0):!1}function yt(X,Ct){let Nt=S,kt=!1;if(X){Nt=y.get(Ct),Nt===void 0&&(Nt=[],y.set(Ct,Nt));const bt=X.textures;if(Nt.length!==bt.length||Nt[0]!==o.COLOR_ATTACHMENT0){for(let St=0,Zt=bt.length;St<Zt;St++)Nt[St]=o.COLOR_ATTACHMENT0+St;Nt.length=bt.length,kt=!0}}else Nt[0]!==o.BACK&&(Nt[0]=o.BACK,kt=!0);kt&&o.drawBuffers(Nt)}function xt(X){return E!==X?(o.useProgram(X),E=X,!0):!1}const zt={[Zr]:o.FUNC_ADD,[nT]:o.FUNC_SUBTRACT,[iT]:o.FUNC_REVERSE_SUBTRACT};zt[aT]=o.MIN,zt[rT]=o.MAX;const z={[sT]:o.ZERO,[oT]:o.ONE,[lT]:o.SRC_COLOR,[Ep]:o.SRC_ALPHA,[pT]:o.SRC_ALPHA_SATURATE,[hT]:o.DST_COLOR,[cT]:o.DST_ALPHA,[uT]:o.ONE_MINUS_SRC_COLOR,[Tp]:o.ONE_MINUS_SRC_ALPHA,[dT]:o.ONE_MINUS_DST_COLOR,[fT]:o.ONE_MINUS_DST_ALPHA,[mT]:o.CONSTANT_COLOR,[gT]:o.ONE_MINUS_CONSTANT_COLOR,[vT]:o.CONSTANT_ALPHA,[_T]:o.ONE_MINUS_CONSTANT_ALPHA};function Te(X,Ct,Nt,kt,bt,St,Zt,ce,Ve,be){if(X===fr){T===!0&&(st(o.BLEND),T=!1);return}if(T===!1&&(at(o.BLEND),T=!0),X!==eT){if(X!==M||be!==w){if((x!==Zr||D!==Zr)&&(o.blendEquation(o.FUNC_ADD),x=Zr,D=Zr),be)switch(X){case fo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case jr:o.blendFunc(o.ONE,o.ONE);break;case K_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Q_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case fo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case jr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case K_:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Q_:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}L=null,N=null,F=null,P=null,I.set(0,0,0),G=0,M=X,w=be}return}bt=bt||Ct,St=St||Nt,Zt=Zt||kt,(Ct!==x||bt!==D)&&(o.blendEquationSeparate(zt[Ct],zt[bt]),x=Ct,D=bt),(Nt!==L||kt!==N||St!==F||Zt!==P)&&(o.blendFuncSeparate(z[Nt],z[kt],z[St],z[Zt]),L=Nt,N=kt,F=St,P=Zt),(ce.equals(I)===!1||Ve!==G)&&(o.blendColor(ce.r,ce.g,ce.b,Ve),I.copy(ce),G=Ve),M=X,w=!1}function Yt(X,Ct){X.side===Ta?st(o.CULL_FACE):at(o.CULL_FACE);let Nt=X.side===Jn;Ct&&(Nt=!Nt),Ot(Nt),X.blending===fo&&X.transparent===!1?Te(fr):Te(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),h.setFunc(X.depthFunc),h.setTest(X.depthTest),h.setMask(X.depthWrite),c.setMask(X.colorWrite);const kt=X.stencilWrite;d.setTest(kt),kt&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Gt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?at(o.SAMPLE_ALPHA_TO_COVERAGE):st(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(X){C!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),C=X)}function Ut(X){X!==JE?(at(o.CULL_FACE),X!==V&&(X===Z_?o.cullFace(o.BACK):X===$E?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):st(o.CULL_FACE),V=X}function se(X){X!==et&&(k&&o.lineWidth(X),et=X)}function Gt(X,Ct,Nt){X?(at(o.POLYGON_OFFSET_FILL),(lt!==Ct||ht!==Nt)&&(o.polygonOffset(Ct,Nt),lt=Ct,ht=Nt)):st(o.POLYGON_OFFSET_FILL)}function le(X){X?at(o.SCISSOR_TEST):st(o.SCISSOR_TEST)}function Ye(X){X===void 0&&(X=o.TEXTURE0+ft-1),Mt!==X&&(o.activeTexture(X),Mt=X)}function je(X,Ct,Nt){Nt===void 0&&(Mt===null?Nt=o.TEXTURE0+ft-1:Nt=Mt);let kt=Tt[Nt];kt===void 0&&(kt={type:void 0,texture:void 0},Tt[Nt]=kt),(kt.type!==X||kt.texture!==Ct)&&(Mt!==Nt&&(o.activeTexture(Nt),Mt=Nt),o.bindTexture(X,Ct||$[X]),kt.type=X,kt.texture=Ct)}function U(){const X=Tt[Mt];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function A(){try{o.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function it(){try{o.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{o.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Et(){try{o.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pt(){try{o.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function qt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{o.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Kt(){try{o.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Jt(){try{o.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Rt(){try{o.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pt(X){Se.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),Se.copy(X))}function ae(X){B.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),B.copy(X))}function Qt(X,Ct){let Nt=p.get(Ct);Nt===void 0&&(Nt=new WeakMap,p.set(Ct,Nt));let kt=Nt.get(X);kt===void 0&&(kt=o.getUniformBlockIndex(Ct,X.name),Nt.set(X,kt))}function It(X,Ct){const kt=p.get(Ct).get(X);g.get(Ct)!==kt&&(o.uniformBlockBinding(Ct,kt,X.__bindingPointIndex),g.set(Ct,kt))}function fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},Mt=null,Tt={},m={},y=new WeakMap,S=[],E=null,T=!1,M=null,x=null,L=null,N=null,D=null,F=null,P=null,I=new xe(0,0,0),G=0,w=!1,C=null,V=null,et=null,lt=null,ht=null,Se.set(0,0,o.canvas.width,o.canvas.height),B.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:at,disable:st,bindFramebuffer:_t,drawBuffers:yt,useProgram:xt,setBlending:Te,setMaterial:Yt,setFlipSided:Ot,setCullFace:Ut,setLineWidth:se,setPolygonOffset:Gt,setScissorTest:le,activeTexture:Ye,bindTexture:je,unbindTexture:U,compressedTexImage2D:A,compressedTexImage3D:it,texImage2D:Jt,texImage3D:Rt,updateUBOMapping:Qt,uniformBlockBinding:It,texStorage2D:wt,texStorage3D:Kt,texSubImage2D:gt,texSubImage3D:Et,compressedTexSubImage2D:pt,compressedTexSubImage3D:qt,scissor:Pt,viewport:ae,reset:fe}}function P2(o,e,i,r,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new $t,v=new WeakMap;let m;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(U,A){return S?new OffscreenCanvas(U,A):zl("canvas")}function T(U,A,it){let gt=1;const Et=je(U);if((Et.width>it||Et.height>it)&&(gt=it/Math.max(Et.width,Et.height)),gt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const pt=Math.floor(gt*Et.width),qt=Math.floor(gt*Et.height);m===void 0&&(m=E(pt,qt));const wt=A?E(pt,qt):m;return wt.width=pt,wt.height=qt,wt.getContext("2d").drawImage(U,0,0,pt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+pt+"x"+qt+")."),wt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),U;return U}function M(U){return U.generateMipmaps}function x(U){o.generateMipmap(U)}function L(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(U,A,it,gt,Et=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let pt=A;if(A===o.RED&&(it===o.FLOAT&&(pt=o.R32F),it===o.HALF_FLOAT&&(pt=o.R16F),it===o.UNSIGNED_BYTE&&(pt=o.R8)),A===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.R8UI),it===o.UNSIGNED_SHORT&&(pt=o.R16UI),it===o.UNSIGNED_INT&&(pt=o.R32UI),it===o.BYTE&&(pt=o.R8I),it===o.SHORT&&(pt=o.R16I),it===o.INT&&(pt=o.R32I)),A===o.RG&&(it===o.FLOAT&&(pt=o.RG32F),it===o.HALF_FLOAT&&(pt=o.RG16F),it===o.UNSIGNED_BYTE&&(pt=o.RG8)),A===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RG8UI),it===o.UNSIGNED_SHORT&&(pt=o.RG16UI),it===o.UNSIGNED_INT&&(pt=o.RG32UI),it===o.BYTE&&(pt=o.RG8I),it===o.SHORT&&(pt=o.RG16I),it===o.INT&&(pt=o.RG32I)),A===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),it===o.UNSIGNED_INT&&(pt=o.RGB32UI),it===o.BYTE&&(pt=o.RGB8I),it===o.SHORT&&(pt=o.RGB16I),it===o.INT&&(pt=o.RGB32I)),A===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),it===o.UNSIGNED_INT&&(pt=o.RGBA32UI),it===o.BYTE&&(pt=o.RGBA8I),it===o.SHORT&&(pt=o.RGBA16I),it===o.INT&&(pt=o.RGBA32I)),A===o.RGB&&(it===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),it===o.UNSIGNED_INT_10F_11F_11F_REV&&(pt=o.R11F_G11F_B10F)),A===o.RGBA){const qt=Et?Qc:Ne.getTransfer(gt);it===o.FLOAT&&(pt=o.RGBA32F),it===o.HALF_FLOAT&&(pt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(pt=qt===ke?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function D(U,A){let it;return U?A===null||A===$r||A===Ul?it=o.DEPTH24_STENCIL8:A===Qi?it=o.DEPTH32F_STENCIL8:A===Dl&&(it=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===$r||A===Ul?it=o.DEPTH_COMPONENT24:A===Qi?it=o.DEPTH_COMPONENT32F:A===Dl&&(it=o.DEPTH_COMPONENT16),it}function F(U,A){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==fi&&U.minFilter!==Pi?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function P(U){const A=U.target;A.removeEventListener("dispose",P),G(A),A.isVideoTexture&&v.delete(A)}function I(U){const A=U.target;A.removeEventListener("dispose",I),C(A)}function G(U){const A=r.get(U);if(A.__webglInit===void 0)return;const it=U.source,gt=y.get(it);if(gt){const Et=gt[A.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&w(U),Object.keys(gt).length===0&&y.delete(it)}r.remove(U)}function w(U){const A=r.get(U);o.deleteTexture(A.__webglTexture);const it=U.source,gt=y.get(it);delete gt[A.__cacheKey],h.memory.textures--}function C(U){const A=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(A.__webglFramebuffer[gt]))for(let Et=0;Et<A.__webglFramebuffer[gt].length;Et++)o.deleteFramebuffer(A.__webglFramebuffer[gt][Et]);else o.deleteFramebuffer(A.__webglFramebuffer[gt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[gt])}else{if(Array.isArray(A.__webglFramebuffer))for(let gt=0;gt<A.__webglFramebuffer.length;gt++)o.deleteFramebuffer(A.__webglFramebuffer[gt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let gt=0;gt<A.__webglColorRenderbuffer.length;gt++)A.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[gt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const it=U.textures;for(let gt=0,Et=it.length;gt<Et;gt++){const pt=r.get(it[gt]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),h.memory.textures--),r.remove(it[gt])}r.remove(U)}let V=0;function et(){V=0}function lt(){const U=V;return U>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+l.maxTextures),V+=1,U}function ht(U){const A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function ft(U,A){const it=r.get(U);if(U.isVideoTexture&&le(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&it.__version!==U.version){const gt=U.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(it,U,A);return}}else U.isExternalTexture&&(it.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+A)}function k(U,A){const it=r.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&it.__version!==U.version){$(it,U,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+A)}function ct(U,A){const it=r.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&it.__version!==U.version){$(it,U,A);return}i.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+A)}function K(U,A){const it=r.get(U);if(U.version>0&&it.__version!==U.version){at(it,U,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+A)}const Mt={[wl]:o.REPEAT,[Qr]:o.CLAMP_TO_EDGE,[Op]:o.MIRRORED_REPEAT},Tt={[fi]:o.NEAREST,[CT]:o.NEAREST_MIPMAP_NEAREST,[fc]:o.NEAREST_MIPMAP_LINEAR,[Pi]:o.LINEAR,[Fd]:o.LINEAR_MIPMAP_NEAREST,[Jr]:o.LINEAR_MIPMAP_LINEAR},Vt={[NT]:o.NEVER,[BT]:o.ALWAYS,[LT]:o.LESS,[Mx]:o.LEQUAL,[OT]:o.EQUAL,[IT]:o.GEQUAL,[zT]:o.GREATER,[PT]:o.NOTEQUAL};function re(U,A){if(A.type===Qi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Pi||A.magFilter===Fd||A.magFilter===fc||A.magFilter===Jr||A.minFilter===Pi||A.minFilter===Fd||A.minFilter===fc||A.minFilter===Jr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,Mt[A.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,Mt[A.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,Mt[A.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,Tt[A.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,Tt[A.minFilter]),A.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Vt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===fi||A.minFilter!==fc&&A.minFilter!==Jr||A.type===Qi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const it=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Se(U,A){let it=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",P));const gt=A.source;let Et=y.get(gt);Et===void 0&&(Et={},y.set(gt,Et));const pt=ht(A);if(pt!==U.__cacheKey){Et[pt]===void 0&&(Et[pt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,it=!0),Et[pt].usedTimes++;const qt=Et[U.__cacheKey];qt!==void 0&&(Et[U.__cacheKey].usedTimes--,qt.usedTimes===0&&w(A)),U.__cacheKey=pt,U.__webglTexture=Et[pt].texture}return it}function B(U,A,it){return Math.floor(Math.floor(U/it)/A)}function dt(U,A,it,gt){const pt=U.updateRanges;if(pt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,A.width,A.height,it,gt,A.data);else{pt.sort((Rt,Pt)=>Rt.start-Pt.start);let qt=0;for(let Rt=1;Rt<pt.length;Rt++){const Pt=pt[qt],ae=pt[Rt],Qt=Pt.start+Pt.count,It=B(ae.start,A.width,4),fe=B(Pt.start,A.width,4);ae.start<=Qt+1&&It===fe&&B(ae.start+ae.count-1,A.width,4)===It?Pt.count=Math.max(Pt.count,ae.start+ae.count-Pt.start):(++qt,pt[qt]=ae)}pt.length=qt+1;const wt=o.getParameter(o.UNPACK_ROW_LENGTH),Kt=o.getParameter(o.UNPACK_SKIP_PIXELS),Jt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,A.width);for(let Rt=0,Pt=pt.length;Rt<Pt;Rt++){const ae=pt[Rt],Qt=Math.floor(ae.start/4),It=Math.ceil(ae.count/4),fe=Qt%A.width,X=Math.floor(Qt/A.width),Ct=It,Nt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,fe),o.pixelStorei(o.UNPACK_SKIP_ROWS,X),i.texSubImage2D(o.TEXTURE_2D,0,fe,X,Ct,Nt,it,gt,A.data)}U.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,wt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Kt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Jt)}}function $(U,A,it){let gt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(gt=o.TEXTURE_3D);const Et=Se(U,A),pt=A.source;i.bindTexture(gt,U.__webglTexture,o.TEXTURE0+it);const qt=r.get(pt);if(pt.version!==qt.__version||Et===!0){i.activeTexture(o.TEXTURE0+it);const wt=Ne.getPrimaries(Ne.workingColorSpace),Kt=A.colorSpace===cr?null:Ne.getPrimaries(A.colorSpace),Jt=A.colorSpace===cr||wt===Kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let Rt=T(A.image,!1,l.maxTextureSize);Rt=Ye(A,Rt);const Pt=c.convert(A.format,A.colorSpace),ae=c.convert(A.type);let Qt=N(A.internalFormat,Pt,ae,A.colorSpace,A.isVideoTexture);re(gt,A);let It;const fe=A.mipmaps,X=A.isVideoTexture!==!0,Ct=qt.__version===void 0||Et===!0,Nt=pt.dataReady,kt=F(A,Rt);if(A.isDepthTexture)Qt=D(A.format===Ll,A.type),Ct&&(X?i.texStorage2D(o.TEXTURE_2D,1,Qt,Rt.width,Rt.height):i.texImage2D(o.TEXTURE_2D,0,Qt,Rt.width,Rt.height,0,Pt,ae,null));else if(A.isDataTexture)if(fe.length>0){X&&Ct&&i.texStorage2D(o.TEXTURE_2D,kt,Qt,fe[0].width,fe[0].height);for(let bt=0,St=fe.length;bt<St;bt++)It=fe[bt],X?Nt&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,It.width,It.height,Pt,ae,It.data):i.texImage2D(o.TEXTURE_2D,bt,Qt,It.width,It.height,0,Pt,ae,It.data);A.generateMipmaps=!1}else X?(Ct&&i.texStorage2D(o.TEXTURE_2D,kt,Qt,Rt.width,Rt.height),Nt&&dt(A,Rt,Pt,ae)):i.texImage2D(o.TEXTURE_2D,0,Qt,Rt.width,Rt.height,0,Pt,ae,Rt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){X&&Ct&&i.texStorage3D(o.TEXTURE_2D_ARRAY,kt,Qt,fe[0].width,fe[0].height,Rt.depth);for(let bt=0,St=fe.length;bt<St;bt++)if(It=fe[bt],A.format!==Ii)if(Pt!==null)if(X){if(Nt)if(A.layerUpdates.size>0){const Zt=Oy(It.width,It.height,A.format,A.type);for(const ce of A.layerUpdates){const Ve=It.data.subarray(ce*Zt/It.data.BYTES_PER_ELEMENT,(ce+1)*Zt/It.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,ce,It.width,It.height,1,Pt,Ve)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,It.width,It.height,Rt.depth,Pt,It.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,bt,Qt,It.width,It.height,Rt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Nt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,It.width,It.height,Rt.depth,Pt,ae,It.data):i.texImage3D(o.TEXTURE_2D_ARRAY,bt,Qt,It.width,It.height,Rt.depth,0,Pt,ae,It.data)}else{X&&Ct&&i.texStorage2D(o.TEXTURE_2D,kt,Qt,fe[0].width,fe[0].height);for(let bt=0,St=fe.length;bt<St;bt++)It=fe[bt],A.format!==Ii?Pt!==null?X?Nt&&i.compressedTexSubImage2D(o.TEXTURE_2D,bt,0,0,It.width,It.height,Pt,It.data):i.compressedTexImage2D(o.TEXTURE_2D,bt,Qt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Nt&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,It.width,It.height,Pt,ae,It.data):i.texImage2D(o.TEXTURE_2D,bt,Qt,It.width,It.height,0,Pt,ae,It.data)}else if(A.isDataArrayTexture)if(X){if(Ct&&i.texStorage3D(o.TEXTURE_2D_ARRAY,kt,Qt,Rt.width,Rt.height,Rt.depth),Nt)if(A.layerUpdates.size>0){const bt=Oy(Rt.width,Rt.height,A.format,A.type);for(const St of A.layerUpdates){const Zt=Rt.data.subarray(St*bt/Rt.data.BYTES_PER_ELEMENT,(St+1)*bt/Rt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,St,Rt.width,Rt.height,1,Pt,ae,Zt)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Pt,ae,Rt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Qt,Rt.width,Rt.height,Rt.depth,0,Pt,ae,Rt.data);else if(A.isData3DTexture)X?(Ct&&i.texStorage3D(o.TEXTURE_3D,kt,Qt,Rt.width,Rt.height,Rt.depth),Nt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Pt,ae,Rt.data)):i.texImage3D(o.TEXTURE_3D,0,Qt,Rt.width,Rt.height,Rt.depth,0,Pt,ae,Rt.data);else if(A.isFramebufferTexture){if(Ct)if(X)i.texStorage2D(o.TEXTURE_2D,kt,Qt,Rt.width,Rt.height);else{let bt=Rt.width,St=Rt.height;for(let Zt=0;Zt<kt;Zt++)i.texImage2D(o.TEXTURE_2D,Zt,Qt,bt,St,0,Pt,ae,null),bt>>=1,St>>=1}}else if(fe.length>0){if(X&&Ct){const bt=je(fe[0]);i.texStorage2D(o.TEXTURE_2D,kt,Qt,bt.width,bt.height)}for(let bt=0,St=fe.length;bt<St;bt++)It=fe[bt],X?Nt&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,Pt,ae,It):i.texImage2D(o.TEXTURE_2D,bt,Qt,Pt,ae,It);A.generateMipmaps=!1}else if(X){if(Ct){const bt=je(Rt);i.texStorage2D(o.TEXTURE_2D,kt,Qt,bt.width,bt.height)}Nt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,ae,Rt)}else i.texImage2D(o.TEXTURE_2D,0,Qt,Pt,ae,Rt);M(A)&&x(gt),qt.__version=pt.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function at(U,A,it){if(A.image.length!==6)return;const gt=Se(U,A),Et=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+it);const pt=r.get(Et);if(Et.version!==pt.__version||gt===!0){i.activeTexture(o.TEXTURE0+it);const qt=Ne.getPrimaries(Ne.workingColorSpace),wt=A.colorSpace===cr?null:Ne.getPrimaries(A.colorSpace),Kt=A.colorSpace===cr||qt===wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);const Jt=A.isCompressedTexture||A.image[0].isCompressedTexture,Rt=A.image[0]&&A.image[0].isDataTexture,Pt=[];for(let St=0;St<6;St++)!Jt&&!Rt?Pt[St]=T(A.image[St],!0,l.maxCubemapSize):Pt[St]=Rt?A.image[St].image:A.image[St],Pt[St]=Ye(A,Pt[St]);const ae=Pt[0],Qt=c.convert(A.format,A.colorSpace),It=c.convert(A.type),fe=N(A.internalFormat,Qt,It,A.colorSpace),X=A.isVideoTexture!==!0,Ct=pt.__version===void 0||gt===!0,Nt=Et.dataReady;let kt=F(A,ae);re(o.TEXTURE_CUBE_MAP,A);let bt;if(Jt){X&&Ct&&i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,fe,ae.width,ae.height);for(let St=0;St<6;St++){bt=Pt[St].mipmaps;for(let Zt=0;Zt<bt.length;Zt++){const ce=bt[Zt];A.format!==Ii?Qt!==null?X?Nt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,0,0,ce.width,ce.height,Qt,ce.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,fe,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,0,0,ce.width,ce.height,Qt,It,ce.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,fe,ce.width,ce.height,0,Qt,It,ce.data)}}}else{if(bt=A.mipmaps,X&&Ct){bt.length>0&&kt++;const St=je(Pt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,fe,St.width,St.height)}for(let St=0;St<6;St++)if(Rt){X?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Pt[St].width,Pt[St].height,Qt,It,Pt[St].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,fe,Pt[St].width,Pt[St].height,0,Qt,It,Pt[St].data);for(let Zt=0;Zt<bt.length;Zt++){const Ve=bt[Zt].image[St].image;X?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,0,0,Ve.width,Ve.height,Qt,It,Ve.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,fe,Ve.width,Ve.height,0,Qt,It,Ve.data)}}else{X?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Qt,It,Pt[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,fe,Qt,It,Pt[St]);for(let Zt=0;Zt<bt.length;Zt++){const ce=bt[Zt];X?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,0,0,Qt,It,ce.image[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,fe,Qt,It,ce.image[St])}}}M(A)&&x(o.TEXTURE_CUBE_MAP),pt.__version=Et.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function st(U,A,it,gt,Et,pt){const qt=c.convert(it.format,it.colorSpace),wt=c.convert(it.type),Kt=N(it.internalFormat,qt,wt,it.colorSpace),Jt=r.get(A),Rt=r.get(it);if(Rt.__renderTarget=A,!Jt.__hasExternalTextures){const Pt=Math.max(1,A.width>>pt),ae=Math.max(1,A.height>>pt);Et===o.TEXTURE_3D||Et===o.TEXTURE_2D_ARRAY?i.texImage3D(Et,pt,Kt,Pt,ae,A.depth,0,qt,wt,null):i.texImage2D(Et,pt,Kt,Pt,ae,0,qt,wt,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),Gt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,Et,Rt.__webglTexture,0,se(A)):(Et===o.TEXTURE_2D||Et>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,Et,Rt.__webglTexture,pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function _t(U,A,it){if(o.bindRenderbuffer(o.RENDERBUFFER,U),A.depthBuffer){const gt=A.depthTexture,Et=gt&&gt.isDepthTexture?gt.type:null,pt=D(A.stencilBuffer,Et),qt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=se(A);Gt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,wt,pt,A.width,A.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,wt,pt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,pt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,qt,o.RENDERBUFFER,U)}else{const gt=A.textures;for(let Et=0;Et<gt.length;Et++){const pt=gt[Et],qt=c.convert(pt.format,pt.colorSpace),wt=c.convert(pt.type),Kt=N(pt.internalFormat,qt,wt,pt.colorSpace),Jt=se(A);it&&Gt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,Kt,A.width,A.height):Gt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Jt,Kt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Kt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function yt(U,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=r.get(A.depthTexture);gt.__renderTarget=A,(!gt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ft(A.depthTexture,0);const Et=gt.__webglTexture,pt=se(A);if(A.depthTexture.format===Nl)Gt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0);else if(A.depthTexture.format===Ll)Gt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function xt(U){const A=r.get(U),it=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){const gt=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),gt){const Et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,gt.removeEventListener("dispose",Et)};gt.addEventListener("dispose",Et),A.__depthDisposeCallback=Et}A.__boundDepthTexture=gt}if(U.depthTexture&&!A.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");const gt=U.texture.mipmaps;gt&&gt.length>0?yt(A.__webglFramebuffer[0],U):yt(A.__webglFramebuffer,U)}else if(it){A.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[gt]),A.__webglDepthbuffer[gt]===void 0)A.__webglDepthbuffer[gt]=o.createRenderbuffer(),_t(A.__webglDepthbuffer[gt],U,!1);else{const Et=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=A.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,pt)}}else{const gt=U.texture.mipmaps;if(gt&&gt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),_t(A.__webglDepthbuffer,U,!1);else{const Et=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,pt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function zt(U,A,it){const gt=r.get(U);A!==void 0&&st(gt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&xt(U)}function z(U){const A=U.texture,it=r.get(U),gt=r.get(A);U.addEventListener("dispose",I);const Et=U.textures,pt=U.isWebGLCubeRenderTarget===!0,qt=Et.length>1;if(qt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=A.version,h.memory.textures++),pt){it.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(A.mipmaps&&A.mipmaps.length>0){it.__webglFramebuffer[wt]=[];for(let Kt=0;Kt<A.mipmaps.length;Kt++)it.__webglFramebuffer[wt][Kt]=o.createFramebuffer()}else it.__webglFramebuffer[wt]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){it.__webglFramebuffer=[];for(let wt=0;wt<A.mipmaps.length;wt++)it.__webglFramebuffer[wt]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(qt)for(let wt=0,Kt=Et.length;wt<Kt;wt++){const Jt=r.get(Et[wt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=o.createTexture(),h.memory.textures++)}if(U.samples>0&&Gt(U)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let wt=0;wt<Et.length;wt++){const Kt=Et[wt];it.__webglColorRenderbuffer[wt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[wt]);const Jt=c.convert(Kt.format,Kt.colorSpace),Rt=c.convert(Kt.type),Pt=N(Kt.internalFormat,Jt,Rt,Kt.colorSpace,U.isXRRenderTarget===!0),ae=se(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,ae,Pt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,it.__webglColorRenderbuffer[wt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),_t(it.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){i.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),re(o.TEXTURE_CUBE_MAP,A);for(let wt=0;wt<6;wt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Kt=0;Kt<A.mipmaps.length;Kt++)st(it.__webglFramebuffer[wt][Kt],U,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt);else st(it.__webglFramebuffer[wt],U,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);M(A)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(qt){for(let wt=0,Kt=Et.length;wt<Kt;wt++){const Jt=Et[wt],Rt=r.get(Jt);let Pt=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Pt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Pt,Rt.__webglTexture),re(Pt,Jt),st(it.__webglFramebuffer,U,Jt,o.COLOR_ATTACHMENT0+wt,Pt,0),M(Jt)&&x(Pt)}i.unbindTexture()}else{let wt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(wt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(wt,gt.__webglTexture),re(wt,A),A.mipmaps&&A.mipmaps.length>0)for(let Kt=0;Kt<A.mipmaps.length;Kt++)st(it.__webglFramebuffer[Kt],U,A,o.COLOR_ATTACHMENT0,wt,Kt);else st(it.__webglFramebuffer,U,A,o.COLOR_ATTACHMENT0,wt,0);M(A)&&x(wt),i.unbindTexture()}U.depthBuffer&&xt(U)}function Te(U){const A=U.textures;for(let it=0,gt=A.length;it<gt;it++){const Et=A[it];if(M(Et)){const pt=L(U),qt=r.get(Et).__webglTexture;i.bindTexture(pt,qt),x(pt),i.unbindTexture()}}}const Yt=[],Ot=[];function Ut(U){if(U.samples>0){if(Gt(U)===!1){const A=U.textures,it=U.width,gt=U.height;let Et=o.COLOR_BUFFER_BIT;const pt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,qt=r.get(U),wt=A.length>1;if(wt)for(let Jt=0;Jt<A.length;Jt++)i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer);const Kt=U.texture.mipmaps;Kt&&Kt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Jt=0;Jt<A.length;Jt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Et|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Et|=o.STENCIL_BUFFER_BIT)),wt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Jt]);const Rt=r.get(A[Jt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Rt,0)}o.blitFramebuffer(0,0,it,gt,0,0,it,gt,Et,o.NEAREST),g===!0&&(Yt.length=0,Ot.length=0,Yt.push(o.COLOR_ATTACHMENT0+Jt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Yt.push(pt),Ot.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Ot)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Yt))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),wt)for(let Jt=0;Jt<A.length;Jt++){i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Jt]);const Rt=r.get(A[Jt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,Rt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&g){const A=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function se(U){return Math.min(l.maxSamples,U.samples)}function Gt(U){const A=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function le(U){const A=h.render.frame;v.get(U)!==A&&(v.set(U,A),U.update())}function Ye(U,A){const it=U.colorSpace,gt=U.format,Et=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||it!==_o&&it!==cr&&(Ne.getTransfer(it)===ke?(gt!==Ii||Et!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),A}function je(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(p.width=U.naturalWidth||U.width,p.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(p.width=U.displayWidth,p.height=U.displayHeight):(p.width=U.width,p.height=U.height),p}this.allocateTextureUnit=lt,this.resetTextureUnits=et,this.setTexture2D=ft,this.setTexture2DArray=k,this.setTexture3D=ct,this.setTextureCube=K,this.rebindTextures=zt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Gt}function I2(o,e){function i(r,l=cr){let c;const h=Ne.getTransfer(l);if(r===$i)return o.UNSIGNED_BYTE;if(r===_m)return o.UNSIGNED_SHORT_4_4_4_4;if(r===ym)return o.UNSIGNED_SHORT_5_5_5_1;if(r===gx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===vx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===px)return o.BYTE;if(r===mx)return o.SHORT;if(r===Dl)return o.UNSIGNED_SHORT;if(r===vm)return o.INT;if(r===$r)return o.UNSIGNED_INT;if(r===Qi)return o.FLOAT;if(r===Il)return o.HALF_FLOAT;if(r===_x)return o.ALPHA;if(r===yx)return o.RGB;if(r===Ii)return o.RGBA;if(r===Nl)return o.DEPTH_COMPONENT;if(r===Ll)return o.DEPTH_STENCIL;if(r===af)return o.RED;if(r===xm)return o.RED_INTEGER;if(r===xx)return o.RG;if(r===Sm)return o.RG_INTEGER;if(r===Mm)return o.RGBA_INTEGER;if(r===kc||r===qc||r===Yc||r===Wc)if(h===ke)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===kc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===qc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Yc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Wc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===kc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===qc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Yc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Wc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===zp||r===Pp||r===Ip||r===Bp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===zp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Pp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ip)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Bp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Fp||r===Hp||r===Gp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Fp||r===Hp)return h===ke?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Gp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Vp||r===Xp||r===kp||r===qp||r===Yp||r===Wp||r===jp||r===Zp||r===Kp||r===Qp||r===Jp||r===$p||r===tm||r===em)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Vp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Xp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===kp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===qp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Yp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Wp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===jp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Zp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Kp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Qp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Jp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===$p)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===tm)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===em)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===nm||r===im||r===am)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===nm)return h===ke?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===im)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===am)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===rm||r===sm||r===om||r===lm)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===rm)return c.COMPRESSED_RED_RGTC1_EXT;if(r===sm)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===om)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===lm)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ul?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const B2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F2=`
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

}`;class H2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new Bx(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new ea({vertexShader:B2,fragmentShader:F2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Qn(new Hl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class G2 extends So{constructor(e,i){super();const r=this;let l=null,c=1,h=null,d="local-floor",g=1,p=null,v=null,m=null,y=null,S=null,E=null;const T=typeof XRWebGLBinding<"u",M=new H2,x={},L=i.getContextAttributes();let N=null,D=null;const F=[],P=[],I=new $t;let G=null;const w=new Oi;w.viewport=new sn;const C=new Oi;C.viewport=new sn;const V=[w,C],et=new lb;let lt=null,ht=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let at=F[$];return at===void 0&&(at=new sp,F[$]=at),at.getTargetRaySpace()},this.getControllerGrip=function($){let at=F[$];return at===void 0&&(at=new sp,F[$]=at),at.getGripSpace()},this.getHand=function($){let at=F[$];return at===void 0&&(at=new sp,F[$]=at),at.getHandSpace()};function ft($){const at=P.indexOf($.inputSource);if(at===-1)return;const st=F[at];st!==void 0&&(st.update($.inputSource,$.frame,p||h),st.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){l.removeEventListener("select",ft),l.removeEventListener("selectstart",ft),l.removeEventListener("selectend",ft),l.removeEventListener("squeeze",ft),l.removeEventListener("squeezestart",ft),l.removeEventListener("squeezeend",ft),l.removeEventListener("end",k),l.removeEventListener("inputsourceschange",ct);for(let $=0;$<F.length;$++){const at=P[$];at!==null&&(P[$]=null,F[$].disconnect(at))}lt=null,ht=null,M.reset();for(const $ in x)delete x[$];e.setRenderTarget(N),S=null,y=null,m=null,l=null,D=null,dt.stop(),r.isPresenting=!1,e.setPixelRatio(G),e.setSize(I.width,I.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){c=$,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){d=$,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function($){p=$},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(l,i)),m},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function($){if(l=$,l!==null){if(N=e.getRenderTarget(),l.addEventListener("select",ft),l.addEventListener("selectstart",ft),l.addEventListener("selectend",ft),l.addEventListener("squeeze",ft),l.addEventListener("squeezestart",ft),l.addEventListener("squeezeend",ft),l.addEventListener("end",k),l.addEventListener("inputsourceschange",ct),L.xrCompatible!==!0&&await i.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(I),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,_t=null,yt=null;L.depth&&(yt=L.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,st=L.stencil?Ll:Nl,_t=L.stencil?Ul:$r);const xt={colorFormat:i.RGBA8,depthFormat:yt,scaleFactor:c};m=this.getBinding(),y=m.createProjectionLayer(xt),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),D=new ts(y.textureWidth,y.textureHeight,{format:Ii,type:$i,depthTexture:new Ix(y.textureWidth,y.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const st={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,st),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),D=new ts(S.framebufferWidth,S.framebufferHeight,{format:Ii,type:$i,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(g),p=null,h=await l.requestReferenceSpace(d),dt.setContext(l),dt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ct($){for(let at=0;at<$.removed.length;at++){const st=$.removed[at],_t=P.indexOf(st);_t>=0&&(P[_t]=null,F[_t].disconnect(st))}for(let at=0;at<$.added.length;at++){const st=$.added[at];let _t=P.indexOf(st);if(_t===-1){for(let xt=0;xt<F.length;xt++)if(xt>=P.length){P.push(st),_t=xt;break}else if(P[xt]===null){P[xt]=st,_t=xt;break}if(_t===-1)break}const yt=F[_t];yt&&yt.connect(st)}}const K=new q,Mt=new q;function Tt($,at,st){K.setFromMatrixPosition(at.matrixWorld),Mt.setFromMatrixPosition(st.matrixWorld);const _t=K.distanceTo(Mt),yt=at.projectionMatrix.elements,xt=st.projectionMatrix.elements,zt=yt[14]/(yt[10]-1),z=yt[14]/(yt[10]+1),Te=(yt[9]+1)/yt[5],Yt=(yt[9]-1)/yt[5],Ot=(yt[8]-1)/yt[0],Ut=(xt[8]+1)/xt[0],se=zt*Ot,Gt=zt*Ut,le=_t/(-Ot+Ut),Ye=le*-Ot;if(at.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ye),$.translateZ(le),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),yt[10]===-1)$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const je=zt+le,U=z+le,A=se-Ye,it=Gt+(_t-Ye),gt=Te*z/U*je,Et=Yt*z/U*je;$.projectionMatrix.makePerspective(A,it,gt,Et,je,U),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Vt($,at){at===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(at.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(l===null)return;let at=$.near,st=$.far;M.texture!==null&&(M.depthNear>0&&(at=M.depthNear),M.depthFar>0&&(st=M.depthFar)),et.near=C.near=w.near=at,et.far=C.far=w.far=st,(lt!==et.near||ht!==et.far)&&(l.updateRenderState({depthNear:et.near,depthFar:et.far}),lt=et.near,ht=et.far),et.layers.mask=$.layers.mask|6,w.layers.mask=et.layers.mask&3,C.layers.mask=et.layers.mask&5;const _t=$.parent,yt=et.cameras;Vt(et,_t);for(let xt=0;xt<yt.length;xt++)Vt(yt[xt],_t);yt.length===2?Tt(et,w,C):et.projectionMatrix.copy(w.projectionMatrix),re($,et,_t)};function re($,at,st){st===null?$.matrix.copy(at.matrixWorld):($.matrix.copy(st.matrixWorld),$.matrix.invert(),$.matrix.multiply(at.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ol*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return et},this.getFoveation=function(){if(!(y===null&&S===null))return g},this.setFoveation=function($){g=$,y!==null&&(y.fixedFoveation=$),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=$)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(et)},this.getCameraTexture=function($){return x[$]};let Se=null;function B($,at){if(v=at.getViewerPose(p||h),E=at,v!==null){const st=v.views;S!==null&&(e.setRenderTargetFramebuffer(D,S.framebuffer),e.setRenderTarget(D));let _t=!1;st.length!==et.cameras.length&&(et.cameras.length=0,_t=!0);for(let z=0;z<st.length;z++){const Te=st[z];let Yt=null;if(S!==null)Yt=S.getViewport(Te);else{const Ut=m.getViewSubImage(y,Te);Yt=Ut.viewport,z===0&&(e.setRenderTargetTextures(D,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(D))}let Ot=V[z];Ot===void 0&&(Ot=new Oi,Ot.layers.enable(z),Ot.viewport=new sn,V[z]=Ot),Ot.matrix.fromArray(Te.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Te.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),z===0&&(et.matrix.copy(Ot.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale)),_t===!0&&et.cameras.push(Ot)}const yt=l.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&T){m=r.getBinding();const z=m.getDepthInformation(st[0]);z&&z.isValid&&z.texture&&M.init(z,l.renderState)}if(yt&&yt.includes("camera-access")&&T){e.state.unbindTexture(),m=r.getBinding();for(let z=0;z<st.length;z++){const Te=st[z].camera;if(Te){let Yt=x[Te];Yt||(Yt=new Bx,x[Te]=Yt);const Ot=m.getCameraImage(Te);Yt.sourceTexture=Ot}}}}for(let st=0;st<F.length;st++){const _t=P[st],yt=F[st];_t!==null&&yt!==void 0&&yt.update(_t,at,p||h)}Se&&Se($,at),at.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:at}),E=null}const dt=new kx;dt.setAnimationLoop(B),this.setAnimationLoop=function($){Se=$},this.dispose=function(){}}}const qr=new ta,V2=new qe;function X2(o,e){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function r(M,x){x.color.getRGB(M.fogColor.value,Dx(o)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,L,N,D){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(M,x):x.isMeshToonMaterial?(c(M,x),m(M,x)):x.isMeshPhongMaterial?(c(M,x),v(M,x)):x.isMeshStandardMaterial?(c(M,x),y(M,x),x.isMeshPhysicalMaterial&&S(M,x,D)):x.isMeshMatcapMaterial?(c(M,x),E(M,x)):x.isMeshDepthMaterial?c(M,x):x.isMeshDistanceMaterial?(c(M,x),T(M,x)):x.isMeshNormalMaterial?c(M,x):x.isLineBasicMaterial?(h(M,x),x.isLineDashedMaterial&&d(M,x)):x.isPointsMaterial?g(M,x,L,N):x.isSpriteMaterial?p(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===Jn&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===Jn&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const L=e.get(x),N=L.envMap,D=L.envMapRotation;N&&(M.envMap.value=N,qr.copy(D),qr.x*=-1,qr.y*=-1,qr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),M.envMapRotation.value.setFromMatrix4(V2.makeRotationFromEuler(qr)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function h(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function d(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function g(M,x,L,N){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*L,M.scale.value=N*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function p(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function v(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function m(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function y(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function S(M,x,L){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Jn&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=L.texture,M.transmissionSamplerSize.value.set(L.width,L.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,x){x.matcap&&(M.matcap.value=x.matcap)}function T(M,x){const L=e.get(x).light;M.referencePosition.value.setFromMatrixPosition(L.matrixWorld),M.nearDistance.value=L.shadow.camera.near,M.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function k2(o,e,i,r){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(L,N){const D=N.program;r.uniformBlockBinding(L,D)}function p(L,N){let D=l[L.id];D===void 0&&(E(L),D=v(L),l[L.id]=D,L.addEventListener("dispose",M));const F=N.program;r.updateUBOMapping(L,F);const P=e.render.frame;c[L.id]!==P&&(y(L),c[L.id]=P)}function v(L){const N=m();L.__bindingPointIndex=N;const D=o.createBuffer(),F=L.__size,P=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,F,P),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,D),D}function m(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(L){const N=l[L.id],D=L.uniforms,F=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let P=0,I=D.length;P<I;P++){const G=Array.isArray(D[P])?D[P]:[D[P]];for(let w=0,C=G.length;w<C;w++){const V=G[w];if(S(V,P,w,F)===!0){const et=V.__offset,lt=Array.isArray(V.value)?V.value:[V.value];let ht=0;for(let ft=0;ft<lt.length;ft++){const k=lt[ft],ct=T(k);typeof k=="number"||typeof k=="boolean"?(V.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,et+ht,V.__data)):k.isMatrix3?(V.__data[0]=k.elements[0],V.__data[1]=k.elements[1],V.__data[2]=k.elements[2],V.__data[3]=0,V.__data[4]=k.elements[3],V.__data[5]=k.elements[4],V.__data[6]=k.elements[5],V.__data[7]=0,V.__data[8]=k.elements[6],V.__data[9]=k.elements[7],V.__data[10]=k.elements[8],V.__data[11]=0):(k.toArray(V.__data,ht),ht+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,et,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(L,N,D,F){const P=L.value,I=N+"_"+D;if(F[I]===void 0)return typeof P=="number"||typeof P=="boolean"?F[I]=P:F[I]=P.clone(),!0;{const G=F[I];if(typeof P=="number"||typeof P=="boolean"){if(G!==P)return F[I]=P,!0}else if(G.equals(P)===!1)return G.copy(P),!0}return!1}function E(L){const N=L.uniforms;let D=0;const F=16;for(let I=0,G=N.length;I<G;I++){const w=Array.isArray(N[I])?N[I]:[N[I]];for(let C=0,V=w.length;C<V;C++){const et=w[C],lt=Array.isArray(et.value)?et.value:[et.value];for(let ht=0,ft=lt.length;ht<ft;ht++){const k=lt[ht],ct=T(k),K=D%F,Mt=K%ct.boundary,Tt=K+Mt;D+=Mt,Tt!==0&&F-Tt<ct.storage&&(D+=F-Tt),et.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=D,D+=ct.storage}}}const P=D%F;return P>0&&(D+=F-P),L.__size=D,L.__cache={},this}function T(L){const N={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(N.boundary=4,N.storage=4):L.isVector2?(N.boundary=8,N.storage=8):L.isVector3||L.isColor?(N.boundary=16,N.storage=12):L.isVector4?(N.boundary=16,N.storage=16):L.isMatrix3?(N.boundary=48,N.storage=48):L.isMatrix4?(N.boundary=64,N.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),N}function M(L){const N=L.target;N.removeEventListener("dispose",M);const D=h.indexOf(N.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function x(){for(const L in l)o.deleteBuffer(l[L]);h=[],l={},c={}}return{bind:g,update:p,dispose:x}}class q2{constructor(e={}){const{canvas:i=i1(),context:r=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=h;const E=new Uint32Array(4),T=new Int32Array(4);let M=null,x=null;const L=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let F=!1;this._outputColorSpace=Ti;let P=0,I=0,G=null,w=-1,C=null;const V=new sn,et=new sn;let lt=null;const ht=new xe(0);let ft=0,k=i.width,ct=i.height,K=1,Mt=null,Tt=null;const Vt=new sn(0,0,k,ct),re=new sn(0,0,k,ct);let Se=!1;const B=new Am;let dt=!1,$=!1;const at=new qe,st=new q,_t=new sn,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xt=!1;function zt(){return G===null?K:1}let z=r;function Te(R,Q){return i.getContext(R,Q)}try{const R={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${gm}`),i.addEventListener("webglcontextlost",Nt,!1),i.addEventListener("webglcontextrestored",kt,!1),i.addEventListener("webglcontextcreationerror",bt,!1),z===null){const Q="webgl2";if(z=Te(Q,R),z===null)throw Te(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Yt,Ot,Ut,se,Gt,le,Ye,je,U,A,it,gt,Et,pt,qt,wt,Kt,Jt,Rt,Pt,ae,Qt,It,fe;function X(){Yt=new eC(z),Yt.init(),Qt=new I2(z,Yt),Ot=new jR(z,Yt,e,Qt),Ut=new z2(z,Yt),Ot.reversedDepthBuffer&&y&&Ut.buffers.depth.setReversed(!0),se=new aC(z),Gt=new M2,le=new P2(z,Yt,Ut,Gt,Ot,Qt,se),Ye=new KR(D),je=new tC(D),U=new cb(z),It=new YR(z,U),A=new nC(z,U,se,It),it=new sC(z,A,U,se),Rt=new rC(z,Ot,le),wt=new ZR(Gt),gt=new S2(D,Ye,je,Yt,Ot,It,wt),Et=new X2(D,Gt),pt=new T2,qt=new D2(Yt),Jt=new qR(D,Ye,je,Ut,it,S,g),Kt=new L2(D,it,Ot),fe=new k2(z,se,Ot,Ut),Pt=new WR(z,Yt,se),ae=new iC(z,Yt,se),se.programs=gt.programs,D.capabilities=Ot,D.extensions=Yt,D.properties=Gt,D.renderLists=pt,D.shadowMap=Kt,D.state=Ut,D.info=se}X();const Ct=new G2(D,z);this.xr=Ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const R=Yt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Yt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R!==void 0&&(K=R,this.setSize(k,ct,!1))},this.getSize=function(R){return R.set(k,ct)},this.setSize=function(R,Q,ot=!0){if(Ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,ct=Q,i.width=Math.floor(R*K),i.height=Math.floor(Q*K),ot===!0&&(i.style.width=R+"px",i.style.height=Q+"px"),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(k*K,ct*K).floor()},this.setDrawingBufferSize=function(R,Q,ot){k=R,ct=Q,K=ot,i.width=Math.floor(R*ot),i.height=Math.floor(Q*ot),this.setViewport(0,0,R,Q)},this.getCurrentViewport=function(R){return R.copy(V)},this.getViewport=function(R){return R.copy(Vt)},this.setViewport=function(R,Q,ot,ut){R.isVector4?Vt.set(R.x,R.y,R.z,R.w):Vt.set(R,Q,ot,ut),Ut.viewport(V.copy(Vt).multiplyScalar(K).round())},this.getScissor=function(R){return R.copy(re)},this.setScissor=function(R,Q,ot,ut){R.isVector4?re.set(R.x,R.y,R.z,R.w):re.set(R,Q,ot,ut),Ut.scissor(et.copy(re).multiplyScalar(K).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(R){Ut.setScissorTest(Se=R)},this.setOpaqueSort=function(R){Mt=R},this.setTransparentSort=function(R){Tt=R},this.getClearColor=function(R){return R.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(R=!0,Q=!0,ot=!0){let ut=0;if(R){let J=!1;if(G!==null){const At=G.texture.format;J=At===Mm||At===Sm||At===xm}if(J){const At=G.texture.type,Bt=At===$i||At===$r||At===Dl||At===Ul||At===_m||At===ym,Ht=Jt.getClearColor(),Dt=Jt.getClearAlpha(),Wt=Ht.r,ie=Ht.g,ee=Ht.b;Bt?(E[0]=Wt,E[1]=ie,E[2]=ee,E[3]=Dt,z.clearBufferuiv(z.COLOR,0,E)):(T[0]=Wt,T[1]=ie,T[2]=ee,T[3]=Dt,z.clearBufferiv(z.COLOR,0,T))}else ut|=z.COLOR_BUFFER_BIT}Q&&(ut|=z.DEPTH_BUFFER_BIT),ot&&(ut|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Nt,!1),i.removeEventListener("webglcontextrestored",kt,!1),i.removeEventListener("webglcontextcreationerror",bt,!1),Jt.dispose(),pt.dispose(),qt.dispose(),Gt.dispose(),Ye.dispose(),je.dispose(),it.dispose(),It.dispose(),fe.dispose(),gt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",vn),Ct.removeEventListener("sessionend",On),na.stop()};function Nt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const R=se.autoReset,Q=Kt.enabled,ot=Kt.autoUpdate,ut=Kt.needsUpdate,J=Kt.type;X(),se.autoReset=R,Kt.enabled=Q,Kt.autoUpdate=ot,Kt.needsUpdate=ut,Kt.type=J}function bt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function St(R){const Q=R.target;Q.removeEventListener("dispose",St),Zt(Q)}function Zt(R){ce(R),Gt.remove(R)}function ce(R){const Q=Gt.get(R).programs;Q!==void 0&&(Q.forEach(function(ot){gt.releaseProgram(ot)}),R.isShaderMaterial&&gt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,ot,ut,J,At){Q===null&&(Q=yt);const Bt=J.isMesh&&J.matrixWorld.determinant()<0,Ht=Xl(R,Q,ot,ut,J);Ut.setMaterial(ut,Bt);let Dt=ot.index,Wt=1;if(ut.wireframe===!0){if(Dt=A.getWireframeAttribute(ot),Dt===void 0)return;Wt=2}const ie=ot.drawRange,ee=ot.attributes.position;let ye=ie.start*Wt,Pe=(ie.start+ie.count)*Wt;At!==null&&(ye=Math.max(ye,At.start*Wt),Pe=Math.min(Pe,(At.start+At.count)*Wt)),Dt!==null?(ye=Math.max(ye,0),Pe=Math.min(Pe,Dt.count)):ee!=null&&(ye=Math.max(ye,0),Pe=Math.min(Pe,ee.count));const Je=Pe-ye;if(Je<0||Je===1/0)return;It.setup(J,ut,Ht,ot,Dt);let Le,we=Pt;if(Dt!==null&&(Le=U.get(Dt),we=ae,we.setIndex(Le)),J.isMesh)ut.wireframe===!0?(Ut.setLineWidth(ut.wireframeLinewidth*zt()),we.setMode(z.LINES)):we.setMode(z.TRIANGLES);else if(J.isLine){let ne=ut.linewidth;ne===void 0&&(ne=1),Ut.setLineWidth(ne*zt()),J.isLineSegments?we.setMode(z.LINES):J.isLineLoop?we.setMode(z.LINE_LOOP):we.setMode(z.LINE_STRIP)}else J.isPoints?we.setMode(z.POINTS):J.isSprite&&we.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Pl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))we.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const ne=J._multiDrawStarts,Oe=J._multiDrawCounts,ge=J._multiDrawCount,_n=Dt?U.get(Dt).bytesPerElement:1,$n=Gt.get(ut).currentProgram.getUniforms();for(let De=0;De<ge;De++)$n.setValue(z,"_gl_DrawID",De),we.render(ne[De]/_n,Oe[De])}else if(J.isInstancedMesh)we.renderInstances(ye,Je,J.count);else if(ot.isInstancedBufferGeometry){const ne=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Oe=Math.min(ot.instanceCount,ne);we.renderInstances(ye,Je,Oe)}else we.render(ye,Je)};function Ve(R,Q,ot){R.transparent===!0&&R.side===Ta&&R.forceSinglePass===!1?(R.side=Jn,R.needsUpdate=!0,di(R,Q,ot),R.side=dr,R.needsUpdate=!0,di(R,Q,ot),R.side=Ta):di(R,Q,ot)}this.compile=function(R,Q,ot=null){ot===null&&(ot=R),x=qt.get(ot),x.init(Q),N.push(x),ot.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),R!==ot&&R.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),x.setupLights();const ut=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const At=J.material;if(At)if(Array.isArray(At))for(let Bt=0;Bt<At.length;Bt++){const Ht=At[Bt];Ve(Ht,ot,J),ut.add(Ht)}else Ve(At,ot,J),ut.add(At)}),x=N.pop(),ut},this.compileAsync=function(R,Q,ot=null){const ut=this.compile(R,Q,ot);return new Promise(J=>{function At(){if(ut.forEach(function(Bt){Gt.get(Bt).currentProgram.isReady()&&ut.delete(Bt)}),ut.size===0){J(R);return}setTimeout(At,10)}Yt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let be=null;function tn(R){be&&be(R)}function vn(){na.stop()}function On(){na.start()}const na=new kx;na.setAnimationLoop(tn),typeof self<"u"&&na.setContext(self),this.setAnimationLoop=function(R){be=R,Ct.setAnimationLoop(R),R===null?na.stop():na.start()},Ct.addEventListener("sessionstart",vn),Ct.addEventListener("sessionend",On),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(Q),Q=Ct.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,Q,G),x=qt.get(R,N.length),x.init(Q),N.push(x),at.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),B.setFromProjectionMatrix(at,Ji,Q.reversedDepth),$=this.localClippingEnabled,dt=wt.init(this.clippingPlanes,$),M=pt.get(R,L.length),M.init(),L.push(M),Ct.enabled===!0&&Ct.isPresenting===!0){const At=D.xr.getDepthSensingMesh();At!==null&&Eo(At,Q,-1/0,D.sortObjects)}Eo(R,Q,0,D.sortObjects),M.finish(),D.sortObjects===!0&&M.sort(Mt,Tt),xt=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,xt&&Jt.addToRenderList(M,R),this.info.render.frame++,dt===!0&&wt.beginShadows();const ot=x.state.shadowsArray;Kt.render(ot,R,Q),dt===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=M.opaque,J=M.transmissive;if(x.setupLights(),Q.isArrayCamera){const At=Q.cameras;if(J.length>0)for(let Bt=0,Ht=At.length;Bt<Ht;Bt++){const Dt=At[Bt];gr(ut,J,R,Dt)}xt&&Jt.render(R);for(let Bt=0,Ht=At.length;Bt<Ht;Bt++){const Dt=At[Bt];Vl(M,R,Dt,Dt.viewport)}}else J.length>0&&gr(ut,J,R,Q),xt&&Jt.render(R),Vl(M,R,Q);G!==null&&I===0&&(le.updateMultisampleRenderTarget(G),le.updateRenderTargetMipmap(G)),R.isScene===!0&&R.onAfterRender(D,R,Q),It.resetDefaultState(),w=-1,C=null,N.pop(),N.length>0?(x=N[N.length-1],dt===!0&&wt.setGlobalState(D.clippingPlanes,x.state.camera)):x=null,L.pop(),L.length>0?M=L[L.length-1]:M=null};function Eo(R,Q,ot,ut){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||B.intersectsSprite(R)){ut&&_t.setFromMatrixPosition(R.matrixWorld).applyMatrix4(at);const Bt=it.update(R),Ht=R.material;Ht.visible&&M.push(R,Bt,Ht,ot,_t.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||B.intersectsObject(R))){const Bt=it.update(R),Ht=R.material;if(ut&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),_t.copy(R.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),_t.copy(Bt.boundingSphere.center)),_t.applyMatrix4(R.matrixWorld).applyMatrix4(at)),Array.isArray(Ht)){const Dt=Bt.groups;for(let Wt=0,ie=Dt.length;Wt<ie;Wt++){const ee=Dt[Wt],ye=Ht[ee.materialIndex];ye&&ye.visible&&M.push(R,Bt,ye,ot,_t.z,ee)}}else Ht.visible&&M.push(R,Bt,Ht,ot,_t.z,null)}}const At=R.children;for(let Bt=0,Ht=At.length;Bt<Ht;Bt++)Eo(At[Bt],Q,ot,ut)}function Vl(R,Q,ot,ut){const J=R.opaque,At=R.transmissive,Bt=R.transparent;x.setupLightsView(ot),dt===!0&&wt.setGlobalState(D.clippingPlanes,ot),ut&&Ut.viewport(V.copy(ut)),J.length>0&&ia(J,Q,ot),At.length>0&&ia(At,Q,ot),Bt.length>0&&ia(Bt,Q,ot),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function gr(R,Q,ot,ut){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ut.id]===void 0&&(x.state.transmissionRenderTarget[ut.id]=new ts(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?Il:$i,minFilter:Jr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));const At=x.state.transmissionRenderTarget[ut.id],Bt=ut.viewport||V;At.setSize(Bt.z*D.transmissionResolutionScale,Bt.w*D.transmissionResolutionScale);const Ht=D.getRenderTarget(),Dt=D.getActiveCubeFace(),Wt=D.getActiveMipmapLevel();D.setRenderTarget(At),D.getClearColor(ht),ft=D.getClearAlpha(),ft<1&&D.setClearColor(16777215,.5),D.clear(),xt&&Jt.render(ot);const ie=D.toneMapping;D.toneMapping=hr;const ee=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),x.setupLightsView(ut),dt===!0&&wt.setGlobalState(D.clippingPlanes,ut),ia(R,ot,ut),le.updateMultisampleRenderTarget(At),le.updateRenderTargetMipmap(At),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Pe=0,Je=Q.length;Pe<Je;Pe++){const Le=Q[Pe],we=Le.object,ne=Le.geometry,Oe=Le.material,ge=Le.group;if(Oe.side===Ta&&we.layers.test(ut.layers)){const _n=Oe.side;Oe.side=Jn,Oe.needsUpdate=!0,vr(we,ot,ut,ne,Oe,ge),Oe.side=_n,Oe.needsUpdate=!0,ye=!0}}ye===!0&&(le.updateMultisampleRenderTarget(At),le.updateRenderTargetMipmap(At))}D.setRenderTarget(Ht,Dt,Wt),D.setClearColor(ht,ft),ee!==void 0&&(ut.viewport=ee),D.toneMapping=ie}function ia(R,Q,ot){const ut=Q.isScene===!0?Q.overrideMaterial:null;for(let J=0,At=R.length;J<At;J++){const Bt=R[J],Ht=Bt.object,Dt=Bt.geometry,Wt=Bt.group;let ie=Bt.material;ie.allowOverride===!0&&ut!==null&&(ie=ut),Ht.layers.test(ot.layers)&&vr(Ht,Q,ot,Dt,ie,Wt)}}function vr(R,Q,ot,ut,J,At){R.onBeforeRender(D,Q,ot,ut,J,At),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(D,Q,ot,ut,R,At),J.transparent===!0&&J.side===Ta&&J.forceSinglePass===!1?(J.side=Jn,J.needsUpdate=!0,D.renderBufferDirect(ot,Q,ut,J,R,At),J.side=dr,J.needsUpdate=!0,D.renderBufferDirect(ot,Q,ut,J,R,At),J.side=Ta):D.renderBufferDirect(ot,Q,ut,J,R,At),R.onAfterRender(D,Q,ot,ut,J,At)}function di(R,Q,ot){Q.isScene!==!0&&(Q=yt);const ut=Gt.get(R),J=x.state.lights,At=x.state.shadowsArray,Bt=J.state.version,Ht=gt.getParameters(R,J.state,At,Q,ot),Dt=gt.getProgramCacheKey(Ht);let Wt=ut.programs;ut.environment=R.isMeshStandardMaterial?Q.environment:null,ut.fog=Q.fog,ut.envMap=(R.isMeshStandardMaterial?je:Ye).get(R.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",St),Wt=new Map,ut.programs=Wt);let ie=Wt.get(Dt);if(ie!==void 0){if(ut.currentProgram===ie&&ut.lightsStateVersion===Bt)return Da(R,Ht),ie}else Ht.uniforms=gt.getUniforms(R),R.onBeforeCompile(Ht,D),ie=gt.acquireProgram(Ht,Dt),Wt.set(Dt,ie),ut.uniforms=Ht.uniforms;const ee=ut.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ee.clippingPlanes=wt.uniform),Da(R,Ht),ut.needsLights=kl(R),ut.lightsStateVersion=Bt,ut.needsLights&&(ee.ambientLightColor.value=J.state.ambient,ee.lightProbe.value=J.state.probe,ee.directionalLights.value=J.state.directional,ee.directionalLightShadows.value=J.state.directionalShadow,ee.spotLights.value=J.state.spot,ee.spotLightShadows.value=J.state.spotShadow,ee.rectAreaLights.value=J.state.rectArea,ee.ltc_1.value=J.state.rectAreaLTC1,ee.ltc_2.value=J.state.rectAreaLTC2,ee.pointLights.value=J.state.point,ee.pointLightShadows.value=J.state.pointShadow,ee.hemisphereLights.value=J.state.hemi,ee.directionalShadowMap.value=J.state.directionalShadowMap,ee.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ee.spotShadowMap.value=J.state.spotShadowMap,ee.spotLightMatrix.value=J.state.spotLightMatrix,ee.spotLightMap.value=J.state.spotLightMap,ee.pointShadowMap.value=J.state.pointShadowMap,ee.pointShadowMatrix.value=J.state.pointShadowMatrix),ut.currentProgram=ie,ut.uniformsList=null,ie}function _r(R){if(R.uniformsList===null){const Q=R.currentProgram.getUniforms();R.uniformsList=jc.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function Da(R,Q){const ot=Gt.get(R);ot.outputColorSpace=Q.outputColorSpace,ot.batching=Q.batching,ot.batchingColor=Q.batchingColor,ot.instancing=Q.instancing,ot.instancingColor=Q.instancingColor,ot.instancingMorph=Q.instancingMorph,ot.skinning=Q.skinning,ot.morphTargets=Q.morphTargets,ot.morphNormals=Q.morphNormals,ot.morphColors=Q.morphColors,ot.morphTargetsCount=Q.morphTargetsCount,ot.numClippingPlanes=Q.numClippingPlanes,ot.numIntersection=Q.numClipIntersection,ot.vertexAlphas=Q.vertexAlphas,ot.vertexTangents=Q.vertexTangents,ot.toneMapping=Q.toneMapping}function Xl(R,Q,ot,ut,J){Q.isScene!==!0&&(Q=yt),le.resetTextureUnits();const At=Q.fog,Bt=ut.isMeshStandardMaterial?Q.environment:null,Ht=G===null?D.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:_o,Dt=(ut.isMeshStandardMaterial?je:Ye).get(ut.envMap||Bt),Wt=ut.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ie=!!ot.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),ee=!!ot.morphAttributes.position,ye=!!ot.morphAttributes.normal,Pe=!!ot.morphAttributes.color;let Je=hr;ut.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Je=D.toneMapping);const Le=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,we=Le!==void 0?Le.length:0,ne=Gt.get(ut),Oe=x.state.lights;if(dt===!0&&($===!0||R!==C)){const nn=R===C&&ut.id===w;wt.setState(ut,R,nn)}let ge=!1;ut.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Oe.state.version||ne.outputColorSpace!==Ht||J.isBatchedMesh&&ne.batching===!1||!J.isBatchedMesh&&ne.batching===!0||J.isBatchedMesh&&ne.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ne.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ne.instancing===!1||!J.isInstancedMesh&&ne.instancing===!0||J.isSkinnedMesh&&ne.skinning===!1||!J.isSkinnedMesh&&ne.skinning===!0||J.isInstancedMesh&&ne.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ne.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ne.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ne.instancingMorph===!1&&J.morphTexture!==null||ne.envMap!==Dt||ut.fog===!0&&ne.fog!==At||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==wt.numPlanes||ne.numIntersection!==wt.numIntersection)||ne.vertexAlphas!==Wt||ne.vertexTangents!==ie||ne.morphTargets!==ee||ne.morphNormals!==ye||ne.morphColors!==Pe||ne.toneMapping!==Je||ne.morphTargetsCount!==we)&&(ge=!0):(ge=!0,ne.__version=ut.version);let _n=ne.currentProgram;ge===!0&&(_n=di(ut,Q,J));let $n=!1,De=!1,Ua=!1;const Ze=_n.getUniforms(),Fn=ne.uniforms;if(Ut.useProgram(_n.program)&&($n=!0,De=!0,Ua=!0),ut.id!==w&&(w=ut.id,De=!0),$n||C!==R){Ut.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ze.setValue(z,"projectionMatrix",R.projectionMatrix),Ze.setValue(z,"viewMatrix",R.matrixWorldInverse);const zn=Ze.map.cameraPosition;zn!==void 0&&zn.setValue(z,st.setFromMatrixPosition(R.matrixWorld)),Ot.logarithmicDepthBuffer&&Ze.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Ze.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,De=!0,Ua=!0)}if(J.isSkinnedMesh){Ze.setOptional(z,J,"bindMatrix"),Ze.setOptional(z,J,"bindMatrixInverse");const nn=J.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Ze.setValue(z,"boneTexture",nn.boneTexture,le))}J.isBatchedMesh&&(Ze.setOptional(z,J,"batchingTexture"),Ze.setValue(z,"batchingTexture",J._matricesTexture,le),Ze.setOptional(z,J,"batchingIdTexture"),Ze.setValue(z,"batchingIdTexture",J._indirectTexture,le),Ze.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&Ze.setValue(z,"batchingColorTexture",J._colorsTexture,le));const cn=ot.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&Rt.update(J,ot,_n),(De||ne.receiveShadow!==J.receiveShadow)&&(ne.receiveShadow=J.receiveShadow,Ze.setValue(z,"receiveShadow",J.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(Fn.envMap.value=Dt,Fn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&Q.environment!==null&&(Fn.envMapIntensity.value=Q.environmentIntensity),De&&(Ze.setValue(z,"toneMappingExposure",D.toneMappingExposure),ne.needsLights&&sf(Fn,Ua),At&&ut.fog===!0&&Et.refreshFogUniforms(Fn,At),Et.refreshMaterialUniforms(Fn,ut,K,ct,x.state.transmissionRenderTarget[R.id]),jc.upload(z,_r(ne),Fn,le)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(jc.upload(z,_r(ne),Fn,le),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Ze.setValue(z,"center",J.center),Ze.setValue(z,"modelViewMatrix",J.modelViewMatrix),Ze.setValue(z,"normalMatrix",J.normalMatrix),Ze.setValue(z,"modelMatrix",J.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const nn=ut.uniformsGroups;for(let zn=0,is=nn.length;zn<is;zn++){const Bi=nn[zn];fe.update(Bi,_n),fe.bind(Bi,_n)}}return _n}function sf(R,Q){R.ambientLightColor.needsUpdate=Q,R.lightProbe.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function kl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,Q,ot){const ut=Gt.get(R);ut.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Gt.get(R.texture).__webglTexture=Q,Gt.get(R.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:ot,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Q){const ot=Gt.get(R);ot.__webglFramebuffer=Q,ot.__useDefaultFramebuffer=Q===void 0};const To=z.createFramebuffer();this.setRenderTarget=function(R,Q=0,ot=0){G=R,P=Q,I=ot;let ut=!0,J=null,At=!1,Bt=!1;if(R){const Dt=Gt.get(R);if(Dt.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(z.FRAMEBUFFER,null),ut=!1;else if(Dt.__webglFramebuffer===void 0)le.setupRenderTarget(R);else if(Dt.__hasExternalTextures)le.rebindTextures(R,Gt.get(R.texture).__webglTexture,Gt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ee=R.depthTexture;if(Dt.__boundDepthTexture!==ee){if(ee!==null&&Gt.has(ee)&&(R.width!==ee.image.width||R.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(R)}}const Wt=R.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Bt=!0);const ie=Gt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ie[Q])?J=ie[Q][ot]:J=ie[Q],At=!0):R.samples>0&&le.useMultisampledRTT(R)===!1?J=Gt.get(R).__webglMultisampledFramebuffer:Array.isArray(ie)?J=ie[ot]:J=ie,V.copy(R.viewport),et.copy(R.scissor),lt=R.scissorTest}else V.copy(Vt).multiplyScalar(K).floor(),et.copy(re).multiplyScalar(K).floor(),lt=Se;if(ot!==0&&(J=To),Ut.bindFramebuffer(z.FRAMEBUFFER,J)&&ut&&Ut.drawBuffers(R,J),Ut.viewport(V),Ut.scissor(et),Ut.setScissorTest(lt),At){const Dt=Gt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt.__webglTexture,ot)}else if(Bt){const Dt=Q;for(let Wt=0;Wt<R.textures.length;Wt++){const ie=Gt.get(R.textures[Wt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Wt,ie.__webglTexture,ot,Dt)}}else if(R!==null&&ot!==0){const Dt=Gt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Dt.__webglTexture,ot)}w=-1},this.readRenderTargetPixels=function(R,Q,ot,ut,J,At,Bt,Ht=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt]),Dt){Ut.bindFramebuffer(z.FRAMEBUFFER,Dt);try{const Wt=R.textures[Ht],ie=Wt.format,ee=Wt.type;if(!Ot.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-ut&&ot>=0&&ot<=R.height-J&&(R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ht),z.readPixels(Q,ot,ut,J,Qt.convert(ie),Qt.convert(ee),At))}finally{const Wt=G!==null?Gt.get(G).__webglFramebuffer:null;Ut.bindFramebuffer(z.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,Q,ot,ut,J,At,Bt,Ht=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt]),Dt)if(Q>=0&&Q<=R.width-ut&&ot>=0&&ot<=R.height-J){Ut.bindFramebuffer(z.FRAMEBUFFER,Dt);const Wt=R.textures[Ht],ie=Wt.format,ee=Wt.type;if(!Ot.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ye=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ye),z.bufferData(z.PIXEL_PACK_BUFFER,At.byteLength,z.STREAM_READ),R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ht),z.readPixels(Q,ot,ut,J,Qt.convert(ie),Qt.convert(ee),0);const Pe=G!==null?Gt.get(G).__webglFramebuffer:null;Ut.bindFramebuffer(z.FRAMEBUFFER,Pe);const Je=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await a1(z,Je,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ye),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,At),z.deleteBuffer(ye),z.deleteSync(Je),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Q=null,ot=0){const ut=Math.pow(2,-ot),J=Math.floor(R.image.width*ut),At=Math.floor(R.image.height*ut),Bt=Q!==null?Q.x:0,Ht=Q!==null?Q.y:0;le.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,ot,0,0,Bt,Ht,J,At),Ut.unbindTexture()};const yr=z.createFramebuffer(),of=z.createFramebuffer();this.copyTextureToTexture=function(R,Q,ot=null,ut=null,J=0,At=null){At===null&&(J!==0?(Pl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=J,J=0):At=0);let Bt,Ht,Dt,Wt,ie,ee,ye,Pe,Je;const Le=R.isCompressedTexture?R.mipmaps[At]:R.image;if(ot!==null)Bt=ot.max.x-ot.min.x,Ht=ot.max.y-ot.min.y,Dt=ot.isBox3?ot.max.z-ot.min.z:1,Wt=ot.min.x,ie=ot.min.y,ee=ot.isBox3?ot.min.z:0;else{const cn=Math.pow(2,-J);Bt=Math.floor(Le.width*cn),Ht=Math.floor(Le.height*cn),R.isDataArrayTexture?Dt=Le.depth:R.isData3DTexture?Dt=Math.floor(Le.depth*cn):Dt=1,Wt=0,ie=0,ee=0}ut!==null?(ye=ut.x,Pe=ut.y,Je=ut.z):(ye=0,Pe=0,Je=0);const we=Qt.convert(Q.format),ne=Qt.convert(Q.type);let Oe;Q.isData3DTexture?(le.setTexture3D(Q,0),Oe=z.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(le.setTexture2DArray(Q,0),Oe=z.TEXTURE_2D_ARRAY):(le.setTexture2D(Q,0),Oe=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Q.unpackAlignment);const ge=z.getParameter(z.UNPACK_ROW_LENGTH),_n=z.getParameter(z.UNPACK_IMAGE_HEIGHT),$n=z.getParameter(z.UNPACK_SKIP_PIXELS),De=z.getParameter(z.UNPACK_SKIP_ROWS),Ua=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Le.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Le.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Wt),z.pixelStorei(z.UNPACK_SKIP_ROWS,ie),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ee);const Ze=R.isDataArrayTexture||R.isData3DTexture,Fn=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isDepthTexture){const cn=Gt.get(R),nn=Gt.get(Q),zn=Gt.get(cn.__renderTarget),is=Gt.get(nn.__renderTarget);Ut.bindFramebuffer(z.READ_FRAMEBUFFER,zn.__webglFramebuffer),Ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,is.__webglFramebuffer);for(let Bi=0;Bi<Dt;Bi++)Ze&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(R).__webglTexture,J,ee+Bi),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(Q).__webglTexture,At,Je+Bi)),z.blitFramebuffer(Wt,ie,Bt,Ht,ye,Pe,Bt,Ht,z.DEPTH_BUFFER_BIT,z.NEAREST);Ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||Gt.has(R)){const cn=Gt.get(R),nn=Gt.get(Q);Ut.bindFramebuffer(z.READ_FRAMEBUFFER,yr),Ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,of);for(let zn=0;zn<Dt;zn++)Ze?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,cn.__webglTexture,J,ee+zn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,cn.__webglTexture,J),Fn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nn.__webglTexture,At,Je+zn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,nn.__webglTexture,At),J!==0?z.blitFramebuffer(Wt,ie,Bt,Ht,ye,Pe,Bt,Ht,z.COLOR_BUFFER_BIT,z.NEAREST):Fn?z.copyTexSubImage3D(Oe,At,ye,Pe,Je+zn,Wt,ie,Bt,Ht):z.copyTexSubImage2D(Oe,At,ye,Pe,Wt,ie,Bt,Ht);Ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Fn?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Oe,At,ye,Pe,Je,Bt,Ht,Dt,we,ne,Le.data):Q.isCompressedArrayTexture?z.compressedTexSubImage3D(Oe,At,ye,Pe,Je,Bt,Ht,Dt,we,Le.data):z.texSubImage3D(Oe,At,ye,Pe,Je,Bt,Ht,Dt,we,ne,Le):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,At,ye,Pe,Bt,Ht,we,ne,Le.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,At,ye,Pe,Le.width,Le.height,we,Le.data):z.texSubImage2D(z.TEXTURE_2D,At,ye,Pe,Bt,Ht,we,ne,Le);z.pixelStorei(z.UNPACK_ROW_LENGTH,ge),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_n),z.pixelStorei(z.UNPACK_SKIP_PIXELS,$n),z.pixelStorei(z.UNPACK_SKIP_ROWS,De),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ua),At===0&&Q.generateMipmaps&&z.generateMipmap(Oe),Ut.unbindTexture()},this.initRenderTarget=function(R){Gt.get(R).__webglFramebuffer===void 0&&le.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?le.setTextureCube(R,0):R.isData3DTexture?le.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?le.setTexture2DArray(R,0):le.setTexture2D(R,0),Ut.unbindTexture()},this.resetState=function(){P=0,I=0,G=null,Ut.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ne._getUnpackColorSpace()}}const pm=Math.PI,Zc=q,Y2=(o,e)=>new Zc().setFromSphericalCoords(1.01,(90-o)*pm/180,e*pm/180),W2="varying vec2 coord;varying vec3 n;void main(){coord=uv+vec2(.25,0.);n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",j2=`
varying vec2 coord;varying vec3 n;uniform sampler2D atlas;uniform float time,mode;
#ifdef CLOUD_LUT
uniform sampler2D noiseMap;
float field(vec2 st){
 vec2 f=fract(st);
 return texture2D(noiseMap,(floor(st)+f*f*(3.-2.*f)+.5)/256.).r;
}
#else
float hash(vec2 v){return fract(sin(dot(v,vec2(43.1,78.27)))*43758.54);}
float field(vec2 st){
 vec2 p=floor(st),f=fract(st);f=f*f*(3.-2.*f);
 return mix(mix(hash(p),hash(p+vec2(1,0)),f.x),mix(hash(p+vec2(0,1)),hash(p+1.),f.x),f.y);
}
#endif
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
}`,rx=()=>({yaw:.61,pitch:.37,zoom:1,mode:1,last:-1/0}),Kc=[["North Bay, Ontario, Canada",46.3,-79.46],["India",22.5,79],["London",51,0],["Tokyo",35,139],["São Paulo",-23,-46],["Vancouver",49,-123],["Lagos",6,3],["Singapore",1,104],["Sydney",-34,151],["Cape Town",-34,18],["Mexico City",19,-99],["New York",41,-74],["Paris",49,2],["Lima",-12,-77],["Dakar",15,-17],["Los Angeles",34,-118]];async function Z2(o,e,i){const r=o.querySelector("canvas"),l=r.getContext("webgl2",{alpha:!0,antialias:!Xs,powerPreference:"low-power"});if(!l)throw Error("Use static scene");const c=new q2({canvas:r,context:l,alpha:!0,antialias:!Xs}),h=new w1,d=new Um(-3,3,1.8,-1.8,.1,30);d.position.z=9;const g=await new rb().loadAsync("/night.webp").catch(st=>{throw c.dispose(),st});g.wrapS=wl;const p=Xs?new zx(new Uint8Array(65536),256,256,af):null;if(p){const st=p.image.data;for(let _t=0;_t<st.length;_t++){const yt=Math.sin(_t%256*43.1+(_t>>8)*78.27)*43758.54;st[_t]=(yt-Math.floor(yt))*256}p.wrapS=p.wrapT=wl,p.minFilter=p.magFilter=Pi,p.needsUpdate=!0}const v={noiseMap:{value:p},atlas:{value:g},time:{value:0},mode:{value:e.mode}},m=new ba,y=new ba;h.add(y),y.add(m),y.position.y=.12,m.add(new Qn(new wm(1,112,72),new ea({defines:Xs?{CLOUD_LUT:1}:{},uniforms:v,vertexShader:W2,fragmentShader:j2})));function S(st){const _t=document.createElement("canvas");return _t.width=_t.height=256,st(_t.getContext("2d")),new P1(_t)}const E=S(st=>{const _t=st.createRadialGradient(128,128,0,128,128,128);["#fff","#e7f3ffbf","#cee4ff27","#008cff00"].forEach((yt,xt)=>_t.addColorStop([0,.14,.5,1][xt],yt)),st.fillStyle=_t,st.fillRect(0,0,256,256)});function T(st,_t,yt,xt,zt,z=1){const Te=new xy(new Lx({map:E,transparent:!0,opacity:z,blending:jr,depthWrite:!1}));return Te.scale.set(_t,yt,1),Te.position.set(0,xt,zt),st.add(Te),Te}const M=new Qn(new Hl(2.6,2.6),new ea({uniforms:{time:v.time},transparent:!0,depthWrite:!1,blending:jr,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float time;varying vec2 p;void main(){float d=length(p)-1.;float sun=clamp(.52+.6*dot(p,vec2(-.65,.8)),.12,1.);float a=(.87*exp(-d*78.)+.33*exp(-d*14.))*sun;float k=pow(max(0.,dot(normalize(p),normalize(vec2(.72,.69+.055*sin(time*.31))))),5.);gl_FragColor=vec4(mix(vec3(.52,.73,1.),vec3(1.,.68,.4),k),a+k*(1.+.1*sin(time*.47))*(1.3*exp(-d*34.)+.42*exp(-d*10.)));}"}));M.position.z=-.01,y.add(M);function x(st,_t,yt){st.add(new fm(new An().setFromPoints(_t),new cm({color:13755903,transparent:!0,opacity:yt,blending:jr,depthWrite:!1})))}const L=new ba;y.add(L),L.visible=e.mode===1,L.position.y=.225;const N=(st,_t,yt)=>new Zc(Math.cos(st)*_t,-Math.sin(st)*yt,Math.sin(st)*_t).applyAxisAngle(new Zc(0,0,1),.28);for(const[st,_t,yt]of[[1.55,.44,.36],[1.54,.45,.12],[1.49,.48,.16],[1.39,.81,.105]])x(L,Array.from({length:257},(xt,zt)=>N(zt*pm/128,st,_t)),yt);const D=[3.53,.41,1.6].map((st,_t)=>{const yt=new ba;L.add(yt);for(const[xt,zt]of[[.28,.28],[.29,.028],[.042,.042]]){const z=T(yt,xt,zt,0,0,.93);z.material.rotation=_t===0?1.14:.52,z.material.color.set(_t===1?16768701:12639743)}return{group:yt,a:st}}),F=o.querySelectorAll("line"),P=new ba;m.add(P);const I=Kc.map(([,st,_t])=>Y2(st,_t)),G=Array.from(o.querySelectorAll(".node")),w=[],C=I.flatMap((st,_t)=>I.map((yt,xt)=>({q:yt,j:xt})).filter(({q:yt,j:xt})=>xt>_t&&st.distanceTo(yt)<1.23).map(({q:yt})=>{const xt=new Cm(st,st.clone().add(yt).normalize().multiplyScalar(1.11+st.distanceToSquared(yt)*.28),yt),zt=xt.getPoints(40);for(let z=1;z<zt.length;z++)w.push(zt[z-1],zt[z]);return xt}));P.add(new z1(new An().setFromPoints(w),new cm({color:13165055,opacity:.26,transparent:!0,blending:jr,depthWrite:!1})));const V=new hi(new Float32Array(C.length*3),3).setUsage(FT),et=new Px({map:E,transparent:!0,size:14,depthWrite:!1,blending:jr,sizeAttenuation:!1}),lt=new wy(new An().setAttribute("position",V),et);lt.frustumCulled=!1,P.add(lt);const ht=QE();let ft=!0,k=0,ct=0,K=0,Mt=1,Tt=0,Vt=0;function re(){const st=o.clientWidth,_t=o.clientHeight;if(!_t)return;d.right=1.8*st/_t,d.left=-d.right,L.scale.x=Math.min(1,d.right/2.28),d.updateProjectionMatrix(),Tt=st,Vt=_t;const yt=Mt*Math.min(devicePixelRatio,Xs?Math.min(1.85,Math.sqrt(19e5/(st*_t))):innerWidth<720?1.4:1.5);et.size=Math.max(9,Math.min(21,_t*.031))*yt,c.setDrawingBufferSize(st,_t,yt),e.invalidate?.()}const Se=new ResizeObserver(re);Se.observe(o),re(),m.rotation.y=e.yaw,m.rotation.x=e.pitch,m.rotation.order="XYZ";const B=new Zc;function dt(st){if(k=requestAnimationFrame(dt),st-ct<1e3/65)return;const _t=st-ct,yt=_t<500?Math.min(.15,_t/1e3):0;ct=st;const xt=ht(_t);xt!==Mt&&devicePixelRatio>1&&(Mt=xt,re()),K+=yt;const zt=n1.smoothstep(st-e.last,3e3,4050);e.yaw+=yt*.021*zt;const z=1-Math.exp(-yt*10);m.rotation.x+=(e.pitch-m.rotation.x)*z,m.rotation.y+=(e.yaw-m.rotation.y)*z,y.scale.setScalar(y.scale.x+(e.zoom-y.scale.x)*z),y.position.y=0;const Te=Math.min(scrollY/innerHeight,1);if(d.zoom=1.425+.09*Te,d.position.x=Te*.23,d.updateProjectionMatrix(),y.rotation.z=Math.min(scrollY/innerHeight,.8)*.26,L.visible=e.mode===1,L.rotation.z=.048*Math.sin(K*.5),L.visible)for(const{group:Yt,a:Ot}of D)Yt.position.copy(N(Ot+K*.026,1.55,.44));v.time.value=K,v.mode.value=e.mode,P.visible=e.mode===1,P.visible&&(C.forEach((Yt,Ot)=>{Yt.getPoint((K*(.14+Ot%4*.026)+Ot*.173)%1,B),V.setXYZ(Ot,B.x,B.y,B.z)}),V.needsUpdate=!0),c.render(h,d),G.forEach((Yt,Ot)=>{if(Ot>1&&!P.visible){Yt.hidden=!0;return}if(B.copy(I[Ot]).applyMatrix4(m.matrixWorld),Yt.hidden=B.z<.035||Ot>1&&e.mode!==1,Ot<2&&(F[Ot].style.opacity=Yt.hidden?"0":"1"),!Yt.hidden){if(B.project(d),Math.abs(B.x)>.985||Math.abs(B.y)>.985){Yt.hidden=!0,Ot<2&&(F[Ot].style.opacity="0");return}if(Ot<2){const Ut=F[Ot];Ut.setAttribute("x1",Ot?"85%":"24%"),Ut.setAttribute("y1",Ot?"56%":"23%"),Ut.setAttribute("x2",(B.x+1)*50+"%"),Ut.setAttribute("y2",(1-B.y)*50+"%")}Xs?(Yt.style.left=Yt.style.top="0",Yt.style.translate=(B.x+1)*Tt/2+"px "+(1-B.y)*Vt/2+"px"):(Yt.style.left=(B.x+1)*50+"%",Yt.style.top=(1-B.y)*50+"%")}})}const $=new IntersectionObserver(([st])=>{ft=st.isIntersecting,at()});function at(){cancelAnimationFrame(k),k=0,ft&&!document.hidden&&(k=requestAnimationFrame(dt))}return e.invalidate=()=>{!k&&ft&&!document.hidden&&(k=requestAnimationFrame(dt))},$.observe(o),document.addEventListener("visibilitychange",at),at(),i(!0),()=>{cancelAnimationFrame(k),e.invalidate=void 0,Se.disconnect(),$.disconnect(),document.removeEventListener("visibilitychange",at),h.traverse(st=>{(st instanceof Qn||st instanceof fm||st instanceof wy||st instanceof xy)&&(st.geometry.dispose(),st.material.dispose())}),p?.dispose(),[g,E,c].forEach(st=>st.dispose())}}function K2(){return Y.jsxs("svg",{className:"india-flag","aria-hidden":"true",viewBox:"0 0 90 60",children:[Y.jsx("path",{fill:"#ff9933",d:"M0 0h90v20H0z"}),Y.jsx("path",{fill:"#fff",d:"M0 20h90v20H0z"}),Y.jsx("path",{fill:"#138808",d:"M0 40h90v20H0z"}),Y.jsxs("g",{transform:"translate(45 30)",fill:"#000080",children:[Y.jsx("circle",{r:"8.85",fill:"none",stroke:"#000080",strokeWidth:"1.1"}),Y.jsx("circle",{r:"1.65"}),Array.from({length:24},(o,e)=>Y.jsx("path",{transform:`rotate(${15*e})`,d:"M0 -8.7 L.35 -3.2 L.14 -1 H-.14 L-.35 -3.2 Z"},e))]})]})}function Q2({poster:o}){const e=un.useRef(null),i=un.useRef(rx()),r=i.current,[l,c]=un.useState(!1),[h,d]=un.useState(!1),g=un.useRef(new Map).current;un.useEffect(()=>{let E,T=!1;const M=e.current.querySelector("canvas");function x(){E?.(),E=void 0,c(!1),d(!0)}return M.addEventListener("webglcontextlost",x),Z2(e.current,r,c).then(L=>T?L():E=L).catch(()=>d(!0)),()=>{T=!0,M.removeEventListener("webglcontextlost",x),E?.()}},[]);function p(){r.last=performance.now(),r.invalidate?.()}function v(E){p(),r.zoom=Math.min(1.32,Math.max(.73,r.zoom+E))}function m(E,T){p(),r.yaw+=E,r.pitch=Math.min(1.4,Math.max(-1.4,r.pitch+T))}function y(E){if(p(),E>=0){const[,T,M]=Kc[E];r.yaw+=Math.atan2(Math.sin(-M*Math.PI/180-r.yaw),Math.cos(-M*Math.PI/180-r.yaw)),r.pitch=T*Math.PI/180}}function S(){let[E,T]=Array.from(g.values());return Math.hypot(E[0]-T[0],E[1]-T[1])}return Y.jsxs("div",{className:"stage original-earth",children:[Y.jsx("img",{alt:"","data-poster":o,loading:"lazy"}),Y.jsxs("div",{className:"space "+(l?"ready":""),ref:e,children:[Y.jsx("canvas",{"aria-hidden":!0}),h&&Y.jsx("img",{src:o,className:"earth-backup",alt:"Earth at night"}),Y.jsxs("svg",{className:"leaders","aria-hidden":!0,children:[Y.jsx("line",{}),Y.jsx("line",{})]}),Kc.slice(0,2).map(([E],T)=>Y.jsxs("button",{className:"location glass loc"+T,onClick:()=>y(T),"aria-label":"Focus "+E,children:[T?Y.jsx(K2,{}):Y.jsx("i",{"aria-hidden":!0,children:"🍁"}),Y.jsxs("span",{children:[T?"India":"North Bay, ON",!T&&Y.jsx("small",{children:"Canada"})]})]},E)),l&&Y.jsx("div",{className:"drag",role:"group","aria-label":"Rotate globe with arrows, zoom with plus or minus",tabIndex:0,onKeyDown:E=>{let T=E.key;T==="Escape"&&y(-1),T.startsWith("Arrow")&&(E.preventDefault(),m(T==="ArrowLeft"?-.25:T==="ArrowRight"?.25:0,T==="ArrowUp"?-.18:T==="ArrowDown"?.18:0)),(T==="+"||T==="=")&&v(.12),T==="-"&&v(-.12)},onPointerDown:E=>{E.currentTarget.setPointerCapture(E.pointerId),g.set(E.pointerId,[E.clientX,E.clientY]),p(),r.last=1/0},onPointerMove:E=>{let T=g.get(E.pointerId);if(!T)return;let M=g.size>1?S():0;g.set(E.pointerId,[E.clientX,E.clientY]),M?v((S()-M)*.006):m((E.clientX-T[0])*.012,(E.clientY-T[1])*.012),r.last=1/0},onLostPointerCapture:E=>{g.delete(E.pointerId),p(),g.size&&(r.last=1/0)}}),Kc.map(([E],T)=>Y.jsx("button",{hidden:!0,tabIndex:-1,className:"node "+(T<2?"pin":""),"aria-label":E,"data-label":E,title:E,onClick:()=>y(T)},E)),Y.jsx("div",{className:"toolbar controls",role:"group","aria-label":"Globe controls",children:l&&Y.jsxs(Y.Fragment,{children:[Y.jsx("button",{"aria-label":"Zoom out",onClick:()=>v(-.15),children:Y.jsx(ox,{})}),Y.jsx("button",{"aria-label":"Zoom in",onClick:()=>v(.15),children:Y.jsx(lx,{})}),Y.jsx("button",{"aria-label":"Reset Earth",onClick:()=>{Object.assign(r,rx()),r.invalidate?.()},children:Y.jsx(ux,{})})]})})]})]})}const Zx=["/0.webp","/1.webp","/2.webp","/3.webp","/4.webp","/5.webp"];function Gl({i:o,children:e}){return Y.jsxs("div",{className:"stage",children:[Y.jsx("img",{loading:"lazy",alt:"","data-poster":Zx[o]}),e]})}function J2(){return Y.jsxs("section",{id:"journey",children:[Y.jsx("span",{"aria-hidden":"true",className:"floor"}),Y.jsxs("div",{className:"copy",children:[Y.jsx("h2",{children:"From India to Canada."}),Y.jsxs("ul",{children:[Y.jsx("li",{children:Y.jsx("b",{children:"2019 — Moved from India to Canada."})}),Y.jsxs("li",{children:[Y.jsx("b",{children:"Canadore College"}),"Computer Systems Networking Technician Diploma"]}),Y.jsxs("li",{children:[Y.jsx("b",{children:"Nipissing University"}),"BSc Honours Specialization in Computer Science studies"]})]})]}),Y.jsx(Gl,{i:1})]})}const $2=["CPU","RAM","Cooling","GPU","Storage"],tw=["The processor fetches and executes instructions.","RAM holds the data and code in active use.","Fans move air across heat sinks to carry heat away.","The GPU processes many operations in parallel to render graphics.","An M.2 SSD keeps files in flash memory when power is off."];function ew(){const[o,e]=un.useState(-1);return Y.jsxs("section",{id:"work",children:[Y.jsx("span",{className:"floor","aria-hidden":"true"}),Y.jsxs("div",{className:"copy",children:[Y.jsx("h2",{children:"Hands-on technology."}),Y.jsx("div",{className:"dash"}),Y.jsxs("p",{children:[Y.jsx("b",{children:"Former IT Technician"}),Y.jsx("br",{}),"North Bay Computer Services Inc."]}),Y.jsxs("p",{children:[Y.jsx("b",{children:"User Support Representative"}),Y.jsx("br",{}),"Sto & Go Mini Storage"]}),Y.jsx("small",{children:"Hardware diagnostics, repairs, troubleshooting, networking and technical support."})]}),Y.jsx(Gl,{i:2,children:Y.jsxs("div",{className:"parts",children:[Y.jsx("div",{className:"toolbar",children:$2.map((i,r)=>Y.jsx("button",{"aria-pressed":o===r,onClick:()=>{Ca.part=o===r?-1:r,e(Ca.part),xo()},children:i},i))}),Y.jsx("output",{children:tw[o]})]})})]})}function nw(){const[o,e]=un.useState(3),[i,r]=un.useState(!1),l=un.useRef(0);function c(h,d=!1){clearTimeout(l.current),e(h),r(d),Ca.count=h,Ca.failed=d?h-1:-1,xo(),d&&(l.current=window.setTimeout(()=>c(h),2200))}return Y.jsxs("section",{id:"lab",children:[Y.jsxs("div",{className:"copy",children:[Y.jsx("span",{className:"eyebrow",children:"Academic projects · Simulations"}),Y.jsx("h2",{children:"Engineering lab."}),Y.jsx("h3",{children:"Kubernetes reconciliation"}),Y.jsx("p",{children:"What happens when a node fails? Choose a replica count, take a node offline and watch the controller restore the missing replica."})]}),Y.jsx(Gl,{i:3,children:Y.jsxs("div",{className:"cluster",children:[Y.jsxs("div",{className:"toolbar",children:[Y.jsx("span",{children:"Scale"}),Y.jsx("button",{disabled:o<=1||i,"aria-label":"Decrease replicas",onClick:()=>c(o-1),children:Y.jsx(ox,{})}),Y.jsx("strong",{children:o}),Y.jsx("button",{disabled:o>=5||i,"aria-label":"Increase replicas",onClick:()=>c(o+1),children:Y.jsx(lx,{})}),Y.jsxs("button",{disabled:i,onClick:()=>c(o,!0),children:[Y.jsx(KE,{})," Fail node"]}),Y.jsx("button",{"aria-label":"Reset cluster",onClick:()=>c(3),children:Y.jsx(ux,{})})]}),Y.jsxs("output",{children:[o-Number(i)," of ",o," running ·"," ",i?"Replacing failed replica…":"Desired state reached"]})]})})]})}function iw(){const[o,e]=un.useState("cafe"),[i,r]=un.useState(""),l=JSON.stringify({from:"alvitt",text:o}),c=new TextEncoder().encode(l),h=new Uint8Array(4+c.length),d=new DataView(h.buffer);d.setUint32(0,c.length,!1),h.set(c,4);const g=[...h.slice(0,4)].map(m=>m.toString(16).padStart(2,"0")).join(" "),p=i.startsWith("Sending")||i.startsWith("Received");function v(){Ca.sent=performance.now(),xo(),r("Sending "+h.length+" bytes…"),setTimeout(()=>{const m=d.getUint32(0,!1);r("Received "+m+" payload bytes"),setTimeout(()=>{const y=JSON.parse(new TextDecoder().decode(h.subarray(4,4+m)));r("Decoded · "+y.from+" says “"+y.text+"”")},820)},950)}return Y.jsxs("section",{id:"packet",children:[Y.jsxs("div",{className:"copy",children:[Y.jsx("span",{className:"eyebrow",children:"Academic simulation"}),Y.jsx("h3",{children:"Distributed systems."}),Y.jsx("p",{children:"Try sending “cafe” and then “café”. The four-byte prefix tells the receiver how many UTF-8 bytes to read. One accent changes that count."}),Y.jsxs("label",{children:["Message",Y.jsx("input",{disabled:p,value:o,onChange:m=>{r(""),e(m.target.value)},maxLength:16})]})]}),Y.jsxs(Gl,{i:4,children:[Y.jsxs("div",{className:"frame",children:[Y.jsxs("span",{children:["4-byte prefix",Y.jsx("br",{}),"(big-endian)",Y.jsx("code",{children:g})]}),Y.jsxs("span",{children:["JSON · ",c.length," bytes",Y.jsx("code",{children:l})]})]}),Y.jsxs("div",{className:"send",children:[Y.jsxs("button",{onClick:v,disabled:p||!o.trim(),children:[Y.jsx(ZE,{}),"Send packet"]}),Y.jsx("output",{children:i})]})]})]})}function aw(){const[o,e]=un.useState(-1);function i(r){Ca.item=r,Ca.turn=r===0?.78:r===2?-.33:.33,e(r),xo()}return Y.jsxs("section",{id:"life",children:[Y.jsx("span",{className:"floor","aria-hidden":"true"}),Y.jsxs("div",{className:"copy",children:[Y.jsx("h2",{children:"Beyond technology."}),Y.jsx("div",{className:"dash"}),Y.jsx("p",{children:"I play soccer, enjoy music and movies, and I’m exploring boxing."}),Y.jsx("output",{children:["Soccer","Boxing","Music","Movies"][o]})]}),Y.jsx(Gl,{i:5,children:["Soccer","Boxing","Music","Movies"].map((r,l)=>Y.jsx("button",{className:"object controls item"+l,"aria-label":r,"aria-pressed":o===l,onPointerEnter:c=>{c.pointerType==="mouse"&&i(l)},onPointerLeave:c=>{c.pointerType==="mouse"&&i(-1)},onFocus:()=>i(l),onBlur:()=>i(-1),onClick:()=>i(l)},r))})]})}function rw(){const o=un.useRef(null);return Y.jsxs(Y.Fragment,{children:[Y.jsxs("header",{children:[Y.jsx("a",{href:"#top","aria-label":"Alvitt Jijo, home",className:"logo",children:"AJ"}),Y.jsxs("nav",{"aria-label":"Main",children:[Y.jsx("a",{href:"#journey",children:"Journey"}),Y.jsx("a",{href:"#work",children:"Work"}),Y.jsx("a",{href:"#lab",children:"Lab"}),Y.jsx("a",{href:"#contact",children:"Contact"})]}),Y.jsxs("button",{"aria-haspopup":"dialog",className:"quick-link",onClick:()=>o.current?.showModal(),children:["Quick View ",Y.jsx(Bd,{"aria-hidden":!0})]}),Y.jsx("div",{className:"progress","aria-hidden":"true"})]}),Y.jsx("dialog",{ref:o,"aria-labelledby":"quick-title",onClick:e=>{e.target===o.current&&o.current.close()},children:Y.jsxs("article",{children:[Y.jsx("button",{onClick:()=>o.current?.close(),children:"Close ×"}),Y.jsx("span",{className:"eyebrow",children:"Quick View"}),Y.jsx("h2",{id:"quick-title",children:"Alvitt Jijo"}),Y.jsx("p",{children:"I learn by taking systems apart and testing what happens next. Here are two experiments you can run in your browser."}),Y.jsxs("nav",{"aria-label":"Interactive experiments",onClick:()=>o.current?.close(),children:[Y.jsxs("a",{href:"#lab",children:[Y.jsxs("span",{children:[Y.jsx("b",{children:"Kubernetes reconciliation"}),Y.jsx("small",{children:"Fail a node and watch the controller restore a replica."})]}),Y.jsx(Bd,{"aria-hidden":!0})]}),Y.jsxs("a",{href:"#packet",children:[Y.jsxs("span",{children:[Y.jsx("b",{children:"Message framing"}),Y.jsx("small",{children:"Send a message and see how the receiver knows where it ends."})]}),Y.jsx(Bd,{"aria-hidden":!0})]})]}),Y.jsx("h3",{children:"Education"}),Y.jsx("p",{children:"Canadore College — Computer Systems Networking Technician Diploma"}),Y.jsx("p",{children:"Nipissing University — BSc Honours Specialization in Computer Science studies"}),Y.jsx("h3",{children:"Experience"}),Y.jsx("p",{children:"Former IT Technician — North Bay Computer Services Inc."}),Y.jsx("p",{children:"User Support Representative — Sto & Go Mini Storage"})]})})]})}const Mp=[["Networking","Networking and infrastructure","My networking diploma and IT support work taught me to trace a connection from the physical cable to the service at the other end."],["Cybersecurity","Cybersecurity","I’m learning how sign-in logs and network activity can help distinguish a routine access problem from a security incident."],["Cloud","Cloud computing","I’m exploring how replica placement affects availability when a server or a whole cloud zone goes offline."],["OT security","Operational technology security","I’m interested in how teams monitor industrial networks while keeping physical processes running safely."],["Neural networks","Artificial neural networks","In my computer science studies, I’ve explored how neural networks learn patterns from training examples."],["Databases","Databases","My academic work includes database management. I’m interested in how a schema and its constraints keep related records consistent."]];function sw(){const[o,e]=un.useState(0);function i(r){Ca.topic=r,e(r),xo()}return Y.jsxs("section",{id:"explore",children:[Y.jsxs("div",{className:"copy",children:[Y.jsx("span",{className:"eyebrow",children:"Studies and interests"}),Y.jsx("h2",{children:"Always exploring."}),Y.jsxs("div",{"aria-live":"polite",children:[Y.jsx("h3",{children:Mp[o][1]}),Y.jsx("p",{children:Mp[o][2]})]})]}),Y.jsx("div",{className:"stage sky",role:"group","aria-label":"Areas of interest",children:Mp.map(([r],l)=>Y.jsx("button",{className:"topic","aria-pressed":o===l,onMouseEnter:()=>i(l),onFocus:()=>i(l),onClick:()=>i(l),children:r},r))})]})}function ow(){return un.useEffect(()=>{const o=document.querySelector("canvas");function e(){document.body.classList.add("flat"),document.querySelectorAll("[data-poster]").forEach(l=>l.src=l.dataset.poster)}o.addEventListener("webglcontextlost",e);let i,r=!0;return LE(()=>import("./gallery-DcOiCE3I.js"),[]).then(l=>{r&&(i=l.start(o))}).catch(l=>{console.error(l),e()}),()=>{r=!1,i?.(),o.removeEventListener("webglcontextlost",e)}},[]),Y.jsx(Y.Fragment,{children:Y.jsxs("main",{children:[Y.jsx("div",{className:"scene-window","aria-hidden":"true",children:Y.jsx("canvas",{})}),Y.jsx("div",{className:"notice",children:"3D is unavailable. Showing still views with interactive simulations."}),Y.jsx(rw,{}),Y.jsxs("section",{id:"top",children:[Y.jsxs("div",{className:"copy",children:[Y.jsx("span",{className:"eyebrow",children:"A World Within a Signal."}),Y.jsxs("h1",{children:["Alvitt",Y.jsx("br",{}),"Jijo"]}),Y.jsx("div",{className:"dash"}),Y.jsx("b",{children:"Computer Systems & IT Professional"}),Y.jsx("br",{}),"North Bay, Ontario, Canada",Y.jsxs("div",{className:"hero-links",children:[Y.jsx("a",{className:"start",href:"#lab",children:"Try the lab ↓"}),Y.jsx("a",{className:"start",href:"#journey",children:"My journey ↓"})]})]}),Y.jsx(Q2,{poster:Zx[0]}),Y.jsx("small",{className:"sim",children:"Simulated network routes"})]}),Y.jsx(J2,{}),Y.jsx(ew,{}),Y.jsx(nw,{}),Y.jsx(iw,{}),Y.jsx(sw,{}),Y.jsx(aw,{}),Y.jsxs("footer",{id:"contact",children:[Y.jsxs("h2",{children:["Always curious.",Y.jsx("br",{}),"Always learning."]}),Y.jsxs("nav",{children:[Y.jsxs("a",{target:"_blank",rel:"noopener noreferrer",href:"https://ca.linkedin.com/in/alvitt-jijo-454435190",children:[Y.jsx(jE,{}),"LinkedIn"]}),Y.jsxs("a",{target:"_blank",rel:"noopener noreferrer",href:"https://www.instagram.com/dslayer_007/",children:[Y.jsx(WE,{}),"Instagram"]})]}),Y.jsx("a",{className:"logo",id:"end",href:"#top","aria-label":"Back to top",children:"AJ"})]})]})})}XE.createRoot(document.getElementById("root")).render(Y.jsx(ow,{}));export{jr as A,Fl as B,P1 as C,Ta as D,Np as E,on as F,ba as G,hw as H,uw as I,z1 as L,$1 as M,fo as N,Um as O,By as P,wl as R,Ti as S,Vx as T,q as V,q2 as W,An as a,hi as b,xy as c,Lx as d,xe as e,qe as f,n1 as g,B1 as h,Rx as i,wy as j,Px as k,cm as l,Qn as m,fw as n,Fx as o,wm as p,cw as q,Gx as r,w1 as s,dw as t,ea as u,lw as v,Xs as w,Ln as x,Ca as y,QE as z};
