var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,n)=>{let r={};for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n||t(r,Symbol.toStringTag,{value:`Module`}),r},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function D(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function O(e,t){return D(e.type,t,e.props)}function ee(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function te(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ne=/\/+/g;function k(e,t){return typeof e==`object`&&e&&e.key!=null?te(``+e.key):t.toString(36)}function re(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ie(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ie(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+k(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(ne,`$&/`)+`/`),ie(o,r,i,``,function(e){return e})):o!=null&&(ee(o)&&(o=O(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ne,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+k(a,u),c+=ie(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+k(a,u++),c+=ie(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ie(re(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ae(e,t,n){if(e==null)return e;var r=[],i=0;return ie(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function A(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var oe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function se(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,oe)}catch(e){oe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function ce(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else se(ce.bind(null,e))}var le={map:ae,forEach:function(e,t,n){ae(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ae(e,function(){t++}),t},toArray:function(e){return ae(e,function(e){return e})||[]},only:function(e){if(!ee(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=le,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=ce,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!E.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return D(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)E.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return D(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ee,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:A}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=se,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.1`})),d=o(((e,t)=>{t.exports=u()})),f=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&ne(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ne(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var ee=new MessageChannel,te=ee.port2;ee.port1.onmessage=D,O=function(){te.postMessage(null)}}else O=function(){_(D,0)};function ne(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,ne(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),p=o(((e,t)=>{t.exports=f()})),m=o((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),h=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=o((e=>{var t=p(),n=d(),r=h();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function u(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f(e),t!==null)return t;e=e.sibling}return null}function m(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&m(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function w(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function E(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var D=Object.assign,O=Symbol.for(`react.element`),ee=Symbol.for(`react.transitional.element`),te=Symbol.for(`react.portal`),ne=Symbol.for(`react.fragment`),k=Symbol.for(`react.strict_mode`),re=Symbol.for(`react.profiler`),ie=Symbol.for(`react.consumer`),ae=Symbol.for(`react.context`),A=Symbol.for(`react.forward_ref`),oe=Symbol.for(`react.suspense`),se=Symbol.for(`react.suspense_list`),ce=Symbol.for(`react.memo`),le=Symbol.for(`react.lazy`),ue=Symbol.for(`react.activity`),de=Symbol.for(`react.legacy_hidden`),fe=Symbol.for(`react.memo_cache_sentinel`),pe=Symbol.for(`react.view_transition`),me=Symbol.for(`react.recoverable`),he=Symbol.iterator;function ge(e){return typeof e!=`object`||!e?null:(e=he&&e[he]||e[`@@iterator`],typeof e==`function`?e:null)}var _e=Symbol.for(`react.client.reference`);function ve(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===_e?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ne:return`Fragment`;case re:return`Profiler`;case k:return`StrictMode`;case oe:return`Suspense`;case se:return`SuspenseList`;case ue:return`Activity`;case pe:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case te:return`Portal`;case ae:return e.displayName||`Context`;case ie:return(e._context.displayName||`Context`)+`.Consumer`;case A:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case ce:return t=e.displayName||null,t===null?ve(e.type)||`Memo`:t;case le:t=e._payload,e=e._init;try{return ve(e(t))}catch{}}return null}var ye=Array.isArray,j=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,M=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,be={pending:!1,data:null,method:null,action:null},xe=[],Se=-1;function Ce(e){return{current:e}}function we(e){0>Se||(e.current=xe[Se],xe[Se]=null,Se--)}function Te(e,t){Se++,xe[Se]=e.current,e.current=t}var Ee=Ce(null),De=Ce(null),Oe=Ce(null),ke=Ce(null);function Ae(e,t){switch(Te(Oe,t),Te(De,e),Te(Ee,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?mp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=mp(t),e=hp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}we(Ee),Te(Ee,e)}function je(){we(Ee),we(De),we(Oe)}function Me(e){var t=e.memoizedState;t!==null&&(dh._currentValue=t.memoizedState,Te(ke,e)),t=Ee.current;var n=hp(t,e.type);t!==n&&(Te(De,e),Te(Ee,n))}function Ne(e){De.current===e&&(we(Ee),we(De)),ke.current===e&&(we(ke),dh._currentValue=be)}var Pe,Fe;function Ie(e){if(Pe===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Pe=t&&t[1]||``,Fe=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Pe+e+Fe}var Le=!1;function Re(e,t){if(!e||Le)return``;Le=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Le=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ie(n):``}function ze(e,t){switch(e.tag){case 26:case 27:case 5:return Ie(e.type);case 16:return Ie(`Lazy`);case 13:return e.child!==t&&t!==null?Ie(`Suspense Fallback`):Ie(`Suspense`);case 19:return Ie(`SuspenseList`);case 0:case 15:return Re(e.type,!1);case 11:return Re(e.type.render,!1);case 1:return Re(e.type,!0);case 31:return Ie(`Activity`);case 30:return Ie(`ViewTransition`);default:return``}}function Be(e){try{var t=``,n=null;do t+=ze(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ve=Object.prototype.hasOwnProperty,He=t.unstable_scheduleCallback,Ue=t.unstable_cancelCallback,We=t.unstable_shouldYield,Ge=t.unstable_requestPaint,Ke=t.unstable_now,qe=t.unstable_getCurrentPriorityLevel,Je=t.unstable_ImmediatePriority,Ye=t.unstable_UserBlockingPriority,Xe=t.unstable_NormalPriority,Ze=t.unstable_LowPriority,Qe=t.unstable_IdlePriority,$e=t.log,et=t.unstable_setDisableYieldValue,tt=null,nt=null;function rt(e){if(typeof $e==`function`&&et(e),nt&&typeof nt.setStrictMode==`function`)try{nt.setStrictMode(tt,e)}catch{}}var it=Math.clz32?Math.clz32:st,at=Math.log,ot=Math.LN2;function st(e){return e>>>=0,e===0?32:31-(at(e)/ot|0)|0}var ct=256,lt=262144,ut=4194304;function dt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ft(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=dt(n))):i=dt(o):i=dt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=dt(n))):i=dt(o)):i=dt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function pt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function mt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-it(n),i=1<<r;t|=e[r],n&=~i}return t}function ht(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gt(){var e=ut;return ut<<=1,!(ut&62914560)&&(ut=4194304),e}function _t(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function vt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function yt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-it(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&bt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function bt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-it(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function xt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-it(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function St(e,t){var n=t&-t;return n=n&42?1:Ct(n),(n&(e.suspendedLanes|t))===0?n:0}function Ct(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function wt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Tt(){var e=M.p;return e===0?(e=window.event,e===void 0?32:Dh(e.type)):e}function Et(e,t){var n=M.p;try{return M.p=e,t()}finally{M.p=n}}var Dt=Math.random().toString(36).slice(2),Ot=`__reactFiber$`+Dt,kt=`__reactProps$`+Dt,At=`__reactContainer$`+Dt,jt=`__reactEvents$`+Dt,Mt=`__reactListeners$`+Dt,Nt=`__reactHandles$`+Dt,Pt=`__reactResources$`+Dt,Ft=`__reactMarker$`+Dt,It=`__reactLoad$`+Dt;function Lt(e){delete e[Ot],delete e[kt],delete e[Mt],delete e[Nt]}function Rt(e){var t;if(t=e[Ot])return t;for(var n=e.parentNode;n;){if(t=n[At]||n[Ot]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=gm(e);e!==null;){if(n=e[Ot])return n;e=gm(e)}return t}e=n,n=e.parentNode}return null}function zt(e){if(e=e[Ot]||e[At]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Bt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Vt(e){var t=e[Pt];return t||=e[Pt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Ht(e){e[Ft]=!0}function Ut(e){e[It]=void 0}var Wt=new Set,Gt={};function Kt(e,t){qt(e,t),qt(e+`Capture`,t)}function qt(e,t){for(Gt[e]=t,e=0;e<t.length;e++)Wt.add(t[e])}var Jt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Yt={},Xt={};function Zt(e){return Ve.call(Xt,e)?!0:Ve.call(Yt,e)?!1:Jt.test(e)?Xt[e]=!0:(Yt[e]=!0,!1)}var N=!1;function Qt(){var e=N;return N=!1,e}function $t(e,t,n){if(Zt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function en(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function tn(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function nn(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function rn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function an(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function on(e){if(!e._valueTracker){var t=rn(e)?`checked`:`value`;e._valueTracker=an(e,t,``+e[t])}}function sn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=rn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var cn=/[\n"\\]/g;function ln(e){return e.replace(cn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function un(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+nn(t)):e.value!==``+nn(t)&&(e.value=``+nn(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):fn(e,nn(n)):o===`number`&&e.value==t?fn(e,nn(e.value)):fn(e,nn(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+nn(s):e.removeAttribute(`name`)}function dn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){on(e);return}n=n==null?``:``+nn(n),t=t==null?n:``+nn(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),on(e)}function fn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function pn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+nn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function mn(e,t,n){t!=null&&(t=``+nn(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+nn(n)}function hn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ye(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=nn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),on(e)}function gn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var _n=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function vn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||_n.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function yn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,N=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(vn(e,a,r),N=!0)}else for(var o in t)t.hasOwnProperty(o)&&vn(e,o,t[o])}function bn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var xn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Sn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Cn(e){return Sn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function wn(){}var Tn=null;function En(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Dn=null,On=null;function kn(e){var t=zt(e);if(t&&(e=t.stateNode)){var n=e[kt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(un(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+ln(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[kt]||null;if(!a)throw Error(i(90));un(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&sn(r)}break a;case`textarea`:mn(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&pn(e,!!n.multiple,t,!1)}}}var An=!1;function jn(e,t,n){if(An)return e(t,n);An=!0;try{return e(t)}finally{if(An=!1,(Dn!==null||On!==null)&&(Ud(),Dn&&(t=Dn,e=On,On=Dn=null,kn(t),e)))for(t=0;t<e.length;t++)kn(e[t])}}function Mn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[kt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var Nn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Pn=!1;if(Nn)try{var Fn={};Object.defineProperty(Fn,"passive",{get:function(){Pn=!0}}),window.addEventListener(`test`,Fn,Fn),window.removeEventListener(`test`,Fn,Fn)}catch{Pn=!1}var In=null,Ln=null,Rn=null;function zn(){if(Rn)return Rn;var e,t=Ln,n=t.length,r,i=`value`in In?In.value:In.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Rn=i.slice(e,1<r?1-r:void 0)}function Bn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Vn(){return!0}function P(){return!1}function Hn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Vn:P,this.isPropagationStopped=P,this}return D(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Vn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Vn)},persist:function(){},isPersistent:Vn}),t}var Un={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wn=Hn(Un),Gn=D({},Un,{view:0,detail:0}),Kn=Hn(Gn),qn,Jn,Yn,Xn=D({},Gn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Yn&&(Yn&&e.type===`mousemove`?(qn=e.screenX-Yn.screenX,Jn=e.screenY-Yn.screenY):Jn=qn=0,Yn=e),qn)},movementY:function(e){return`movementY`in e?e.movementY:Jn}}),Zn=Hn(Xn),Qn=Hn(D({},Xn,{dataTransfer:0})),$n=Hn(D({},Gn,{relatedTarget:0})),er=Hn(D({},Un,{animationName:0,elapsedTime:0,pseudoElement:0})),tr=Hn(D({},Un,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),nr=Hn(D({},Un,{data:0})),rr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},ir={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},ar={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function or(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ar[e])?!!t[e]:!1}function sr(){return or}var cr=Hn(D({},Gn,{key:function(e){if(e.key){var t=rr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Bn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?ir[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sr,charCode:function(e){return e.type===`keypress`?Bn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Bn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),lr=Hn(D({},Xn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),ur=Hn(D({},Un,{submitter:0})),dr=Hn(D({},Gn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sr})),fr=Hn(D({},Un,{propertyName:0,elapsedTime:0,pseudoElement:0})),pr=Hn(D({},Xn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),mr=Hn(D({},Un,{newState:0,oldState:0,source:0})),hr=[9,13,27,32],gr=Nn&&`CompositionEvent`in window,_r=null;Nn&&`documentMode`in document&&(_r=document.documentMode);var vr=Nn&&`TextEvent`in window&&!_r,yr=Nn&&(!gr||_r&&8<_r&&11>=_r),br=` `,xr=!1;function Sr(e,t){switch(e){case`keyup`:return hr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Cr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var wr=!1;function Tr(e,t){switch(e){case`compositionend`:return Cr(t);case`keypress`:return t.which===32?(xr=!0,br):null;case`textInput`:return e=t.data,e===br&&xr?null:e;default:return null}}function Er(e,t){if(wr)return e===`compositionend`||!gr&&Sr(e,t)?(e=zn(),Rn=Ln=In=null,wr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return yr&&t.locale!==`ko`?null:t.data;default:return null}}var Dr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Or(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Dr[e.type]:t===`textarea`}function kr(e,t,n,r){Dn?On?On.push(r):On=[r]:Dn=r,t=Zf(t,`onChange`),0<t.length&&(n=new Wn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Ar=null,jr=null;function Mr(e){Wf(e,0)}function Nr(e){if(sn(Bt(e)))return e}function Pr(e,t){if(e===`change`)return t}var Fr=!1;if(Nn){var Ir;if(Nn){var Lr=`oninput`in document;if(!Lr){var Rr=document.createElement(`div`);Rr.setAttribute(`oninput`,`return;`),Lr=typeof Rr.oninput==`function`}Ir=Lr}else Ir=!1;Fr=Ir&&(!document.documentMode||9<document.documentMode)}function zr(){Ar&&(Ar.detachEvent(`onpropertychange`,Br),jr=Ar=null)}function Br(e){if(e.propertyName===`value`&&Nr(jr)){var t=[];kr(t,jr,e,En(e)),jn(Mr,t)}}function Vr(e,t,n){e===`focusin`?(zr(),Ar=t,jr=n,Ar.attachEvent(`onpropertychange`,Br)):e===`focusout`&&zr()}function Hr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Nr(jr)}function Ur(e,t){if(e===`click`)return Nr(t)}function Wr(e,t){if(e===`input`||e===`change`)return Nr(t)}function Gr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var F=typeof Object.is==`function`?Object.is:Gr;function Kr(e,t){if(F(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ve.call(t,i)||!F(e[i],t[i]))return!1}return!0}function qr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Jr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Yr(e,t){var n=Jr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Jr(n)}}function Xr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Xr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Zr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=qr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=qr(e.document)}return t}function Qr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var $r=Nn&&`documentMode`in document&&11>=document.documentMode,ei=null,ti=null,ni=null,ri=!1;function ii(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ri||ei==null||ei!==qr(r)||(r=ei,`selectionStart`in r&&Qr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ni&&Kr(ni,r)||(ni=r,r=Zf(ti,`onSelect`),0<r.length&&(t=new Wn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ei)))}function ai(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var oi={animationend:ai(`Animation`,`AnimationEnd`),animationiteration:ai(`Animation`,`AnimationIteration`),animationstart:ai(`Animation`,`AnimationStart`),transitionrun:ai(`Transition`,`TransitionRun`),transitionstart:ai(`Transition`,`TransitionStart`),transitioncancel:ai(`Transition`,`TransitionCancel`),transitionend:ai(`Transition`,`TransitionEnd`)},si={},ci={};Nn&&(ci=document.createElement(`div`).style,`AnimationEvent`in window||(delete oi.animationend.animation,delete oi.animationiteration.animation,delete oi.animationstart.animation),`TransitionEvent`in window||delete oi.transitionend.transition);function li(e){if(si[e])return si[e];if(!oi[e])return e;var t=oi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ci)return si[e]=t[n];return e}var ui=li(`animationend`),di=li(`animationiteration`),fi=li(`animationstart`),pi=li(`transitionrun`),mi=li(`transitionstart`),hi=li(`transitioncancel`),gi=li(`transitionend`),_i=new Map,vi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);vi.push(`scrollEnd`);function yi(e,t){_i.set(e,t),Kt(t,[e])}var bi=0;function xi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=Ed.identifierPrefix;var n=bi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Si(e){if(e==null||typeof e==`string`)return e;var t=null,n=Nd;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Ci(e,t){return e=Si(e),t=Si(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var wi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Ti=[],Ei=0,Di=0;function Oi(){for(var e=Ei,t=Di=Ei=0;t<e;){var n=Ti[t];Ti[t++]=null;var r=Ti[t];Ti[t++]=null;var i=Ti[t];Ti[t++]=null;var a=Ti[t];if(Ti[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Mi(n,i,a)}}function ki(e,t,n,r){Ti[Ei++]=e,Ti[Ei++]=t,Ti[Ei++]=n,Ti[Ei++]=r,Di|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ai(e,t,n,r){return ki(e,t,n,r),Ni(e)}function ji(e,t){return ki(e,null,null,t),Ni(e)}function Mi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-it(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Ni(e){if(50<Pd)throw Pd=0,Fd=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Pi={};function Fi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ii(e,t,n,r){return new Fi(e,t,n,r)}function Li(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ri(e,t){var n=e.alternate;return n===null?(n=Ii(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function zi(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Bi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Li(r)&&(s=1);else if(typeof r==`string`)s=Zm(e,n,Ee.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(r){case ue:return e=Ii(31,n,t,a),e.elementType=ue,e.lanes=o,e;case ne:return Vi(n.children,a,o,t);case k:s=8,a|=24;break;case re:return e=Ii(12,n,t,a|2),e.elementType=re,e.lanes=o,e;case oe:return e=Ii(13,n,t,a),e.elementType=oe,e.lanes=o,e;case se:return e=Ii(19,n,t,a),e.elementType=se,e.lanes=o,e;case de:case pe:return e=a|32,e=Ii(30,n,t,e),e.elementType=pe,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ae:s=10;break a;case ie:s=9;break a;case A:s=11;break a;case ce:s=14;break a;case le:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Ii(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Vi(e,t,n,r){return e=Ii(7,e,r,t),e.lanes=n,e}function Hi(e,t,n){return e=Ii(6,e,null,t),e.lanes=n,e}function Ui(e){var t=Ii(18,null,null,0);return t.stateNode=e,t}function Wi(e,t,n){return t=Ii(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Gi=new WeakMap;function Ki(e,t){if(typeof e==`object`&&e){var n=Gi.get(e);return n===void 0?(t={value:e,source:t,stack:Be(t)},Gi.set(e,t),t):n}return{value:e,source:t,stack:Be(t)}}var qi=[],Ji=0,Yi=null,Xi=0,Zi=[],Qi=0,$i=null,ea=1,ta=``;function na(e,t){qi[Ji++]=Xi,qi[Ji++]=Yi,Yi=e,Xi=t}function ra(e,t,n){Zi[Qi++]=ea,Zi[Qi++]=ta,Zi[Qi++]=$i,$i=e;var r=ea;e=ta;var i=32-it(r)-1;r&=~(1<<i),n+=1;var a=32-it(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ea=1<<32-it(t)+i|n<<i|r,ta=a+e}else ea=1<<a|n<<i|r,ta=e}function ia(e){e.return!==null&&(na(e,1),ra(e,1,0))}function aa(e){for(;e===Yi;)Yi=qi[--Ji],qi[Ji]=null,Xi=qi[--Ji],qi[Ji]=null;for(;e===$i;)$i=Zi[--Qi],Zi[Qi]=null,ta=Zi[--Qi],Zi[Qi]=null,ea=Zi[--Qi],Zi[Qi]=null}function oa(e,t){Zi[Qi++]=ea,Zi[Qi++]=ta,Zi[Qi++]=$i,ea=t.id,ta=t.overflow,$i=e}var sa=null,ca=null,I=!1,la=null,ua=!1,da=Error(i(519));function fa(e){throw va(Ki(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),da}function pa(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Ot]=e,t[kt]=r,n){case`dialog`:Y(`cancel`,t),Y(`close`,t);break;case`iframe`:case`object`:case`embed`:Y(`load`,t);break;case`video`:case`audio`:for(n=0;n<Hf.length;n++)Y(Hf[n],t);break;case`source`:Y(`error`,t);break;case`img`:case`image`:case`link`:Y(`error`,t),Y(`load`,t);break;case`details`:Y(`toggle`,t);break;case`input`:Y(`invalid`,t),dn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Y(`invalid`,t);break;case`textarea`:Y(`invalid`,t),hn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||rp(t.textContent,n)?(r.popover!=null&&(Y(`beforetoggle`,t),Y(`toggle`,t)),r.onScroll!=null&&Y(`scroll`,t),r.onScrollEnd!=null&&Y(`scrollend`,t),r.onClick!=null&&(t.onclick=wn),t=!0):t=!1,t||fa(e,!0)}function ma(e){for(sa=e.return;sa;)switch(sa.tag){case 5:case 31:case 13:ua=!1;return;case 27:case 3:ua=!0;return;default:sa=sa.return}}function ha(e){if(e!==sa)return!1;if(!I)return ma(e),I=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||_p(e.type,e.memoizedProps)),n=!n),n&&ca&&fa(e),ma(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));ca=hm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));ca=hm(e)}else t===27?(t=ca,Ep(e.type)?(e=mm,mm=null,ca=e):ca=t):ca=sa?pm(e.stateNode.nextSibling):null;return!0}function ga(){ca=sa=null,I=!1}function _a(){var e=la;return e!==null&&(yd===null?yd=e:yd.push.apply(yd,e),la=null),e}function va(e){la===null?la=[e]:la.push(e)}var ya=Ce(null),ba=null,xa=null;function Sa(e,t,n){Te(ya,t._currentValue),t._currentValue=n}function Ca(e){e._currentValue=ya.current,we(ya)}function wa(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Ta(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),wa(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),wa(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),wa(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Ea(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;F(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ke.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[dh]:e.push(dh))}a=a.return}return e!==null&&Ta(t,e,n,r),t.flags|=262144,e!==null}function Da(e){for(e=e.firstContext;e!==null;){if(!F(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Oa(e){ba=e,xa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ka(e){return ja(ba,e)}function Aa(e,t){return ba===null&&Oa(e),ja(e,t)}function ja(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},xa===null){if(e===null)throw Error(i(308));xa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else xa=xa.next=t;return n}var Ma=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Na=t.unstable_scheduleCallback,Pa=t.unstable_NormalPriority,Fa={$$typeof:ae,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ia(){return{controller:new Ma,data:new Map,refCount:0}}function La(e){e.refCount--,e.refCount===0&&Na(Pa,function(){e.controller.abort()})}function Ra(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var za=null;function Ba(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Va=null,Ha=0,Ua=0,Wa=null;function Ga(e,t){if(Va===null){var n=Va=[];Ha=0,Ua=Lf(),Wa={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ha++,t.then(Ka,Ka),t}function Ka(){if(--Ha===0&&(za=null,Va!==null)){Wa!==null&&(Wa.status=`fulfilled`);var e=Va;Va=null,Ua=0,Wa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function qa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ja=j.S;j.S=function(e,t){if(W=Ke(),typeof t==`object`&&t&&typeof t.then==`function`&&Ga(e,t),za!==null)for(var n=Cf;n!==null;)Ra(n,za),n=n.next;if(n=e.types,n!==null){for(var r=Cf;r!==null;)Ra(r,n),r=r.next;if(Ua!==0){r=za,r===null&&(r=za=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ja!==null&&Ja(e,t)};var Ya=Ce(null);function Xa(){var e=Ya.current;return e===null?od.pooledCache:e}function Za(e,t){t===null?Te(Ya,Ya.current):Te(Ya,t.pool)}function Qa(){var e=Xa();return e===null?null:{parent:Fa._currentValue,pool:e}}var $a=Error(i(460)),eo=Error(i(474)),to=Error(i(542)),no={then:function(){}};function ro(e){return e=e.status,e===`fulfilled`||e===`rejected`}function io(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(wn,wn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,co(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(wn,wn);else{if(e=od,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,co(e),e}throw oo=t,$a}}function ao(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(oo=e,$a):e}}var oo=null;function so(){if(oo===null)throw Error(i(459));var e=oo;return oo=null,e}function co(e){if(e===$a||e===to)throw Error(i(483))}var lo=null,uo=0;function fo(e){var t=uo;return uo+=1,lo===null&&(lo=[]),io(lo,e,t)}function po(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function mo(e,t){throw t.$$typeof===O?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function ho(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Ri(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=134217730,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=134217730),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Hi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===ne?(e=d(e,t,n.props.children,r,n.key),po(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===le&&ao(i)===t.type)?(t=a(t,n.props),po(t,n),t.return=e,t):(t=Bi(n.type,n.key,n.props,null,e.mode,r),po(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Wi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Vi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Hi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ee:return n=Bi(t.type,t.key,t.props,null,e.mode,n),po(n,t),n.return=e,n;case te:return t=Wi(t,e.mode,n),t.return=e,t;case le:return t=ao(t),f(e,t,n)}if(ye(t)||ge(t))return t=Vi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,fo(t),n);if(t.$$typeof===ae)return f(e,Aa(e,t),n);mo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ee:return n.key===i?l(e,t,n,r):null;case te:return n.key===i?u(e,t,n,r):null;case le:return n=ao(n),p(e,t,n,r)}if(ye(n)||ge(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,fo(n),r);if(n.$$typeof===ae)return p(e,t,Aa(e,n),r);mo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ee:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case te:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case le:return r=ao(r),m(e,t,n,r,i)}if(ye(r)||ge(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,fo(r),i);if(r.$$typeof===ae)return m(e,t,n,Aa(t,r),i);mo(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),I&&na(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return I&&na(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),I&&na(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),I&&na(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return I&&na(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),I&&na(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===ne&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ee:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===ne){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),po(c,o),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===le&&ao(l)===r.type){n(e,r.sibling),c=a(r,o.props),po(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===ne?(c=Vi(o.props.children,e.mode,c,o.key),po(c,o),c.return=e,e=c):(c=Bi(o.type,o.key,o.props,null,e.mode,c),po(c,o),c.return=e,e=c)}return s(e);case te:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=Wi(o,e.mode,c),c.return=e,e=c}return s(e);case le:return o=ao(o),_(e,r,o,c)}if(ye(o))return h(e,r,o,c);if(ge(o)){if(l=ge(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,fo(o),c);if(o.$$typeof===ae)return _(e,r,Aa(e,o),c);mo(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Hi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{uo=0;var i=_(e,t,n,r);return lo=null,i}catch(t){if(t===$a||t===to)throw t;var a=Ii(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var go=ho(!0),_o=ho(!1),vo=!1;function yo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function bo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function xo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function So(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,B&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Ni(e),Mi(e,null,n),t}return ki(e,r,t,n),Ni(e)}function Co(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,xt(e,n)}}function wo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var To=!1;function Eo(){if(To){var e=Wa;if(e!==null)throw e}}function Do(e,t,n,r){To=!1;var i=e.updateQueue;vo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(H&f)===f:(r&f)===f){f!==0&&f===Ua&&(To=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break a;d=D({},d,f);break a;case 2:vo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),pd|=o,e.lanes=o,e.memoizedState=d}}function Oo(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function ko(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Oo(n[e],t)}var Ao=Ce(null),jo=Ce(0);function Mo(e,t){e=fd,Te(jo,e),Te(Ao,t),fd=e|t.baseLanes}function No(){Te(jo,fd),Te(Ao,Ao.current)}function Po(){fd=jo.current,we(Ao),we(jo)}var Fo=Ce(null),Io=null;function Lo(e){var t=e.alternate;Te(Ho,Ho.current&1),Te(Fo,e),Io===null&&(t===null||Ao.current!==null||t.memoizedState!==null)&&(Io=e)}function Ro(e){Te(Ho,Ho.current),Te(Fo,e),Io===null&&(Io=e)}function zo(e){e.tag===22?(Te(Ho,Ho.current),Te(Fo,e),Io===null&&(Io=e)):Bo()}function Bo(){Te(Ho,Ho.current),Te(Fo,Fo.current)}function Vo(e){we(Fo),Io===e&&(Io=null),we(Ho)}var Ho=Ce(0);function Uo(e,t){Te(Fo,Fo.current),Te(Ho,t)}function Wo(e){we(Ho),we(Fo),Io===e&&(Io=null)}function Go(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||um(n)||dm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ko=0,L=null,qo=null,Jo=null,Yo=!1,Xo=!1,Zo=!1,Qo=0,$o=0,es=null,ts=0;function ns(){throw Error(i(321))}function rs(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!F(e[n],t[n]))return!1;return!0}function is(e,t,n,r,i,a){return Ko=a,L=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,j.H=e===null||e.memoizedState===null?xc:Sc,Zo=!1,a=n(r,i),Zo=!1,Xo&&(a=os(t,n,r,i)),as(e),a}function as(e){j.H=bc;var t=qo!==null&&qo.next!==null;if(Ko=0,Jo=qo=L=null,Yo=!1,$o=0,es=null,t)throw Error(i(300));e===null||zc||(e=e.dependencies,e!==null&&Da(e)&&(zc=!0))}function os(e,t,n,r){L=e;var a=0;do{if(Xo&&(es=null),$o=0,Xo=!1,25<=a)throw Error(i(301));if(a+=1,Jo=qo=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}j.H=Cc,o=t(n,r)}while(Xo);return o}function ss(){var e=j.H,t=e.useState()[0];return t=typeof t.then==`function`?ms(t):t,e=e.useState()[0],(qo===null?null:qo.memoizedState)!==e&&(L.flags|=1024),t}function cs(){var e=Qo!==0;return Qo=0,e}function ls(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function us(e){if(Yo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Yo=!1}Ko=0,Jo=qo=L=null,Xo=!1,$o=Qo=0,es=null}function ds(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Jo===null?L.memoizedState=Jo=e:Jo=Jo.next=e,Jo}function fs(){if(qo===null){var e=L.alternate;e=e===null?null:e.memoizedState}else e=qo.next;var t=Jo===null?L.memoizedState:Jo.next;if(t!==null)Jo=t,qo=e;else{if(e===null)throw L.alternate===null?Error(i(467)):Error(i(310));qo=e,e={memoizedState:qo.memoizedState,baseState:qo.baseState,baseQueue:qo.baseQueue,queue:qo.queue,next:null},Jo===null?L.memoizedState=Jo=e:Jo=Jo.next=e}return Jo}function ps(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ms(e){var t=$o;return $o+=1,es===null&&(es=[]),e=io(es,e,t),t=L,(Jo===null?t.memoizedState:Jo.next)===null&&(t=t.alternate,j.H=t===null||t.memoizedState===null?xc:Sc),e}function hs(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ms(e);if(e.$$typeof===me)return;if(e.$$typeof===ae)return ka(e)}throw Error(i(438,String(e)))}function gs(e){var t=null,n=L.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=L.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ps(),L.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=fe;return t.index++,n}function _s(e,t){return typeof t==`function`?t(e):t}function vs(e){return ys(fs(),qo,e)}function ys(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Ko&f)===f:(H&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ua&&(d=!0);else if((Ko&p)===p){u=u.next,p===Ua&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,L.lanes|=p,pd|=p;f=u.action,Zo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,L.lanes|=f,pd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!F(o,e.memoizedState)&&(zc=!0,d&&(n=Wa,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function bs(e){var t=fs(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);F(o,t.memoizedState)||(zc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function xs(e,t,n){var r=L,a=fs(),o=I;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!F((qo||a).memoizedState,n);if(s&&(a.memoizedState=n,zc=!0),a=a.queue,Ks(ws.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Jo!==null&&!!(Jo.memoizedState.tag&1),Vs(e?9:8,{destroy:void 0},Cs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,od===null)throw Error(i(349));o||Ko&127||Ss(r,t,n)}return n}function Ss(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=L.updateQueue,t===null?(t=ps(),L.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Cs(e,t,n,r){t.value=n,t.getSnapshot=r,Ts(t)&&Es(e)}function ws(e,t,n){return n(function(){Ts(t)&&Es(e)})}function Ts(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!F(e,n)}catch{return!0}}function Es(e){var t=ji(e,2);t!==null&&zd(t,e,2)}function Ds(e){var t=ds();if(typeof e==`function`){var n=e;if(e=n(),Zo){rt(!0);try{n()}finally{rt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_s,lastRenderedState:e},t}function Os(e,t,n,r){return e.baseState=n,ys(e,qo,typeof r==`function`?r:_s)}function ks(e,t,n,r,a){if(_c(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};j.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,As(t,o)):(o.next=n.next,t.pending=n.next=o)}}function As(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=j.T,o={};o.types=a===null?null:a.types,j.T=o;try{var s=n(i,r),c=j.S;c!==null&&c(o,s),js(e,t,s)}catch(n){Ns(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),j.T=a}}else try{a=n(i,r),js(e,t,a)}catch(n){Ns(e,t,n)}}function js(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Ms(e,t,n)},function(n){return Ns(e,t,n)}):Ms(e,t,n)}function Ms(e,t,n){t.status=`fulfilled`,t.value=n,Ps(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,As(e,n)))}function Ns(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ps(t),t=t.next;while(t!==r)}e.action=null}function Ps(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Fs(e,t){return t}function Is(e,t){if(I){var n=od.formState;if(n!==null){a:{var r=L;if(I){if(ca){b:{for(var i=ca,a=ua;i.nodeType!==8;)if(!a||(i=pm(i.nextSibling),i===null)){i=null;break b}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){ca=pm(i.nextSibling),r=i.data===`F!`;break a}}fa(r)}r=!1}r&&(t=n[0])}}return n=ds(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fs,lastRenderedState:t},n.queue=r,n=mc.bind(null,L,r),r.dispatch=n,r=Ds(!1),a=gc.bind(null,L,!1,r.queue),r=ds(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=ks.bind(null,L,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ls(e){return Rs(fs(),qo,e)}function Rs(e,t,n){if(t=ys(e,t,Fs)[0],e=vs(_s)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ms(t)}catch(e){throw e===$a?to:e}else r=t;t=fs();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(L.flags|=2048,Vs(9,{destroy:void 0},zs.bind(null,i,n),null)),[r,a,e]}function zs(e,t){e.action=t}function Bs(e){var t=fs(),n=qo;if(n!==null)return Rs(t,n,e);fs(),t=t.memoizedState,n=fs();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Vs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=L.updateQueue,t===null&&(t=ps(),L.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Hs(){return fs().memoizedState}function Us(e,t,n,r){var i=ds();L.flags|=e,i.memoizedState=Vs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Ws(e,t,n,r){var i=fs();r=r===void 0?null:r;var a=i.memoizedState.inst;qo!==null&&r!==null&&rs(r,qo.memoizedState.deps)?i.memoizedState=Vs(t,a,n,r):(L.flags|=e,i.memoizedState=Vs(1|t,a,n,r))}function Gs(e,t){Us(8390656,8,e,t)}function Ks(e,t){Ws(2048,8,e,t)}function qs(e){L.flags|=4;var t=L.updateQueue;if(t===null)t=ps(),L.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Js(e){var t=fs().memoizedState;return qs({ref:t,nextImpl:e}),function(){if(B&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Ys(e,t){return Ws(4,2,e,t)}function Xs(e,t){return Ws(4,4,e,t)}function Zs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Qs(e,t,n){n=n==null?null:n.concat([e]),Ws(4,4,Zs.bind(null,t,e),n)}function $s(){}function ec(e,t){var n=fs();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&rs(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function tc(e,t){var n=fs();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&rs(t,r[1]))return r[0];if(r=e(),Zo){rt(!0);try{e()}finally{rt(!1)}}return n.memoizedState=[r,t],r}function nc(e,t,n){return n===void 0||Ko&1073741824&&!(H&261930)?e.memoizedState=t:(e.memoizedState=n,e=Ld(),L.lanes|=e,pd|=e,n)}function rc(e,t,n,r){return F(n,t)?n:Ao.current===null?!(Ko&106)||Ko&1073741824&&!(H&261930)?(zc=!0,e.memoizedState=n):(e=Ld(),L.lanes|=e,pd|=e,t):(e=nc(e,n,r),F(e,t)||(zc=!0),e)}function ic(e,t,n,r,i){var a=M.p;M.p=a!==0&&8>a?a:8;var o=j.T,s={};s.types=o===null?null:o.types,j.T=s,gc(e,!1,t,n);try{var c=i(),l=j.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?hc(e,t,qa(c,r),Id(e)):hc(e,t,r,Id(e))}catch(n){hc(e,t,{then:function(){},status:`rejected`,reason:n},Id())}finally{M.p=a,o!==null&&s.types!==null&&(o.types=s.types),j.T=o}}function ac(){}function oc(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=sc(e).queue;ic(e,a,t,be,n===null?ac:function(){return cc(e),n(r)})}function sc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:be,baseState:be,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_s,lastRenderedState:be},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_s,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function cc(e){var t=sc(e);t.next===null&&(t=e.alternate.memoizedState),hc(e,t.next.queue,{},Id())}function lc(){return ka(dh)}function uc(){return fs().memoizedState}function dc(){return fs().memoizedState}function fc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Id();e=xo(n);var r=So(t,e,n);r!==null&&(zd(r,t,n),Co(r,t,n)),t={cache:Ia()},e.payload=t;return}t=t.return}}function pc(e,t,n){var r=Id();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},_c(e)?vc(t,n):(n=Ai(e,t,n,r),n!==null&&(zd(n,e,r),yc(n,t,r)))}function mc(e,t,n){hc(e,t,n,Id())}function hc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(_c(e))vc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,F(s,o))return ki(e,t,i,0),od===null&&Oi(),!1}catch{}if(n=Ai(e,t,i,r),n!==null)return zd(n,e,r),yc(n,t,r),!0}return!1}function gc(e,t,n,r){if(r={lane:2,revertLane:Lf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},_c(e)){if(t)throw Error(i(479))}else t=Ai(e,n,r,2),t!==null&&zd(t,e,2)}function _c(e){var t=e.alternate;return e===L||t!==null&&t===L}function vc(e,t){Xo=Yo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function yc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,xt(e,n)}}var bc={readContext:ka,use:hs,useCallback:ns,useContext:ns,useEffect:ns,useImperativeHandle:ns,useLayoutEffect:ns,useInsertionEffect:ns,useMemo:ns,useReducer:ns,useRef:ns,useState:ns,useDebugValue:ns,useDeferredValue:ns,useTransition:ns,useSyncExternalStore:ns,useId:ns,useHostTransitionStatus:ns,useFormState:ns,useActionState:ns,useOptimistic:ns,useMemoCache:ns,useCacheRefresh:ns,useEffectEvent:ns},xc={readContext:ka,use:hs,useCallback:function(e,t){return ds().memoizedState=[e,t===void 0?null:t],e},useContext:ka,useEffect:Gs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Us(4194308,4,Zs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Us(4194308,4,e,t)},useInsertionEffect:function(e,t){Us(4,2,e,t)},useMemo:function(e,t){var n=ds();t=t===void 0?null:t;var r=e();if(Zo){rt(!0);try{e()}finally{rt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ds();if(n!==void 0){var i=n(t);if(Zo){rt(!0);try{n(t)}finally{rt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=pc.bind(null,L,e),[r.memoizedState,e]},useRef:function(e){var t=ds();return e={current:e},t.memoizedState=e},useState:function(e){e=Ds(e);var t=e.queue,n=mc.bind(null,L,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:$s,useDeferredValue:function(e,t){return nc(ds(),e,t)},useTransition:function(){var e=Ds(!1);return e=ic.bind(null,L,e.queue,!0,!1),ds().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=L,a=ds();if(I){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),od===null)throw Error(i(349));H&127||Ss(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Gs(ws.bind(null,r,o,e),[e]),r.flags|=2048,Vs(9,{destroy:void 0},Cs.bind(null,r,o,n,t),null),n},useId:function(){var e=ds(),t=od.identifierPrefix;if(I){var n=ta,r=ea;n=(r&~(1<<32-it(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Qo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=ts++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:lc,useFormState:Is,useActionState:Is,useOptimistic:function(e){var t=ds();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=gc.bind(null,L,!0,n),n.dispatch=t,[e,t]},useMemoCache:gs,useCacheRefresh:function(){return ds().memoizedState=fc.bind(null,L)},useEffectEvent:function(e){var t=ds(),n={impl:e};return t.memoizedState=n,function(){if(B&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Sc={readContext:ka,use:hs,useCallback:ec,useContext:ka,useEffect:Ks,useImperativeHandle:Qs,useInsertionEffect:Ys,useLayoutEffect:Xs,useMemo:tc,useReducer:vs,useRef:Hs,useState:function(){return vs(_s)},useDebugValue:$s,useDeferredValue:function(e,t){return rc(fs(),qo.memoizedState,e,t)},useTransition:function(){var e=vs(_s)[0],t=fs().memoizedState;return[typeof e==`boolean`?e:ms(e),t]},useSyncExternalStore:xs,useId:uc,useHostTransitionStatus:lc,useFormState:Ls,useActionState:Ls,useOptimistic:function(e,t){return Os(fs(),qo,e,t)},useMemoCache:gs,useCacheRefresh:dc,useEffectEvent:Js},Cc={readContext:ka,use:hs,useCallback:ec,useContext:ka,useEffect:Ks,useImperativeHandle:Qs,useInsertionEffect:Ys,useLayoutEffect:Xs,useMemo:tc,useReducer:bs,useRef:Hs,useState:function(){return bs(_s)},useDebugValue:$s,useDeferredValue:function(e,t){var n=fs();return qo===null?nc(n,e,t):rc(n,qo.memoizedState,e,t)},useTransition:function(){var e=bs(_s)[0],t=fs().memoizedState;return[typeof e==`boolean`?e:ms(e),t]},useSyncExternalStore:xs,useId:uc,useHostTransitionStatus:lc,useFormState:Bs,useActionState:Bs,useOptimistic:function(e,t){var n=fs();return qo===null?(n.baseState=e,[e,n.queue.dispatch]):Os(n,qo,e,t)},useMemoCache:gs,useCacheRefresh:dc,useEffectEvent:Js};function wc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:D({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Tc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Id(),i=xo(r);i.payload=t,n!=null&&(i.callback=n),t=So(e,i,r),t!==null&&(zd(t,e,r),Co(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Id(),i=xo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=So(e,i,r),t!==null&&(zd(t,e,r),Co(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Id(),r=xo(n);r.tag=2,t!=null&&(r.callback=t),t=So(e,r,n),t!==null&&(zd(t,e,n),Co(t,e,n))}};function Ec(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Kr(n,r)||!Kr(i,a):!0}function Dc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Tc.enqueueReplaceState(t,t.state,null)}function Oc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=D({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function kc(e){wi(e)}function Ac(e){console.error(e)}function jc(e){wi(e)}function Mc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Nc(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Pc(e,t,n){return n=xo(n),n.tag=3,n.payload={element:null},n.callback=function(){Mc(e,t)},n}function Fc(e){return e=xo(e),e.tag=3,e}function Ic(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Nc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Nc(t,n,r),typeof i!=`function`&&(wd===null?wd=new Set([this]):wd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Lc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Ea(t,n,a,!0),n=Fo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Io===null?Xd():n.alternate===null&&U===0&&(U=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===no?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),_f(e,r,a)),!1;case 22:return n.flags|=65536,r===no?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),_f(e,r,a)),!1}throw Error(i(435,n.tag))}return _f(e,r,a),Xd(),!1}if(I)return t=Fo.current,t===null?(r!==da&&(t=Error(i(423),{cause:r}),va(Ki(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ki(r,n),a=Pc(e.stateNode,r,a),wo(e,a),U!==4&&(U=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==da&&(e=Error(i(422),{cause:r}),va(Ki(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Ki(o,n),vd===null?vd=[o]:vd.push(o),U!==4&&(U=2),t===null)return!0;r=Ki(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Pc(n.stateNode,r,e),wo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(wd===null||!wd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Fc(a),Ic(a,e,n,r),wo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Rc=Error(i(461)),zc=!1;function Bc(e,t,n,r){t.child=e===null?_o(t,null,n,r):go(t,e.child,n,r)}function Vc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Oa(t),r=is(e,t,n,o,a,i),s=cs(),e!==null&&!zc?(ls(e,t,i),hl(e,t,i)):(I&&s&&ia(t),t.flags|=1,Bc(e,t,r,i),t.child)}function Hc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Li(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Uc(e,t,a,r,i)):(e=Bi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!gl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Kr:n,n(o,r)&&e.ref===t.ref)return hl(e,t,i)}return t.flags|=1,e=Ri(a,r),e.ref=t.ref,e.return=t,t.child=e}function Uc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Kr(a,r)&&e.ref===t.ref){if(zc=!1,t.pendingProps=r=a,gl(e,i))e.flags&131072&&(zc=!0);else return t.lanes=e.lanes,hl(e,t,i)}}return Zc(e,t,n,r,i)}function Wc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Kc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Za(t,a===null?null:a.cachePool),a===null?No():Mo(t,a),zo(t);else return r=t.lanes=536870912,Kc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Za(t,null),No(),Bo()):(Za(t,a.cachePool),Mo(t,a),Bo(),t.memoizedState=null);return Bc(e,t,i,n),t.child}function Gc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Kc(e,t,n,r,i){var a=Xa();return a=a===null?null:{parent:Fa._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Za(t,null),No(),zo(t),e!==null&&Ea(e,t,r,!0),t.childLanes=i,null}function qc(e,t){return t=ol({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Jc(e,t,n){return go(t,e.child,null,n),e=qc(t,t.pendingProps),e.flags|=2,Vo(t),t.memoizedState=null,e}function Yc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(I){if(r.mode===`hidden`)return e=qc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Gc(null,e);if(Ro(t),(e=ca)?(e=lm(e,ua),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:$i===null?null:{id:ea,overflow:ta},retryLane:536870912,hydrationErrors:null},n=Ui(e),n.return=t,t.child=n,sa=t,ca=null)):e=null,e===null)throw fa(t);return t.lanes=536870912,null}return qc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Ro(t),a){if(t.flags&256)t.flags&=-257,t=Jc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(zc||Ea(e,t,n,!1),a=(n&e.childLanes)!==0,zc||a){if(Ao.current===null){if(r=od,r!==null&&(s=St(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ji(e,s),zd(r,e,s),Rc;Xd()}t=Jc(e,t,n)}else e=o.treeContext,ca=pm(s.nextSibling),sa=t,I=!0,la=null,ua=!1,e!==null&&oa(t,e),t=qc(t,r),t.flags|=134221824;return t}return e=Ri(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Xc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Zc(e,t,n,r,i){return Oa(t),n=is(e,t,n,r,void 0,i),r=cs(),e!==null&&!zc?(ls(e,t,i),hl(e,t,i)):(I&&r&&ia(t),t.flags|=1,Bc(e,t,n,i),t.child)}function Qc(e,t,n,r,i,a){return Oa(t),t.updateQueue=null,n=os(t,r,n,i),as(e),r=cs(),e!==null&&!zc?(ls(e,t,a),hl(e,t,a)):(I&&r&&ia(t),t.flags|=1,Bc(e,t,n,a),t.child)}function $c(e,t,n,r,i){if(Oa(t),t.stateNode===null){var a=Pi,o=n.contextType;typeof o==`object`&&o&&(a=ka(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Tc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},yo(t),o=n.contextType,a.context=typeof o==`object`&&o?ka(o):Pi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(wc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Tc.enqueueReplaceState(a,a.state,null),Do(t,r,a,i),Eo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Oc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Pi,typeof u==`object`&&u&&(o=ka(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Dc(t,a,r,o),vo=!1;var f=t.memoizedState;a.state=f,Do(t,r,a,i),Eo(),l=t.memoizedState,s||f!==l||vo?(typeof d==`function`&&(wc(t,n,d,r),l=t.memoizedState),(c=vo||Ec(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,bo(e,t),o=t.memoizedProps,u=Oc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Pi,typeof l==`object`&&l&&(c=ka(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Dc(t,a,r,c),vo=!1,f=t.memoizedState,a.state=f,Do(t,r,a,i),Eo();var p=t.memoizedState;o!==d||f!==p||vo||e!==null&&e.dependencies!==null&&Da(e.dependencies)?(typeof s==`function`&&(wc(t,n,s,r),p=t.memoizedState),(u=vo||Ec(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Da(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Xc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=go(t,e.child,null,i),t.child=go(t,null,n,i)):Bc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=hl(e,t,i),e}function el(e,t,n,r){return ga(),t.flags|=256,Bc(e,t,n,r),t.child}var tl={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function nl(e){return{baseLanes:e,cachePool:Qa()}}function rl(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=gd),e}function il(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Ho.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(I){if(i?Lo(t):Bo(),(e=ca)?(e=lm(e,ua),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:$i===null?null:{id:ea,overflow:ta},retryLane:536870912,hydrationErrors:null},n=Ui(e),n.return=t,t.child=n,sa=t,ca=null)):e=null,e===null)throw fa(t);return t.lanes=dm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Bo(),i=t.mode,a=ol({mode:`hidden`,children:a},i),r=Vi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=nl(n),r.childLanes=rl(e,o,n),t.memoizedState=tl,Gc(null,r)):(Lo(t),al(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return cl(e,t,a,o,r,c,s,n)}return i?(Bo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ri(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&1206910976,c===null?(i=Vi(i,a,n,null),i.flags|=2):i=Ri(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Gc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=nl(n):(a=i.cachePool,a===null?a=Qa():(s=Fa._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=rl(e,o,n),t.memoizedState=tl,Gc(e.child,r)):(Lo(t),n=e.child,e=n.sibling,n=Ri(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function al(e,t){return t=ol({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function ol(e,t){return e=Ii(22,e,null,t),e.lanes=0,e}function sl(e,t,n){return go(t,e.child,null,n),e=al(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function cl(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Lo(t),t.flags&=-257,sl(e,t,c)):t.memoizedState===null?(Bo(),o=a.fallback,s=t.mode,a=ol({mode:`visible`,children:a.children},s),o=Vi(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,go(t,e.child,null,c),a=t.child,a.memoizedState=nl(c),a.childLanes=rl(e,r,c),t.memoizedState=tl,Gc(null,a)):(Bo(),t.child=e.child,t.flags|=128,null);if(Lo(t),dm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,va({value:a,source:null,stack:null})),sl(e,t,c)}if(zc||Ea(e,t,c,!1),r=(c&e.childLanes)!==0,zc||r){if(Ao.current!==null)return sl(e,t,c);if(r=od,r!==null&&(a=St(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,ji(e,a),zd(r,e,a),Rc;return um(o)||Xd(),sl(e,t,c)}return um(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,ca=pm(o.nextSibling),sa=t,I=!0,la=null,ua=!1,e!==null&&oa(t,e),t=al(t,a.children),t.flags|=134221824,t)}function ll(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),wa(e.return,t,n)}function ul(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Go(n)===null&&(t=e),e=e.sibling}return t}function dl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function fl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function pl(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Ho.current;if(t.flags&128)return Uo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Uo(t,o),i===`backwards`&&e!==null?(fl(e),Bc(e,t,r,n),fl(e)):Bc(e,t,r,n),r=I?Xi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ll(e,n,t);else if(e.tag===19)ll(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=ul(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,fl(t)),dl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Go(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}dl(t,!0,n,null,a,r);break;case`together`:dl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=ul(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),dl(t,!1,i,n,a,r)}return t.child}function ml(e,t,n){var r=t.pendingProps;return Sa(t,t.type,r.value),Bc(e,t,r.children,n),t.child}function hl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),pd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Ea(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Ri(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ri(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function gl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Da(e)))}function _l(e,t,n){switch(t.tag){case 3:Ae(t,t.stateNode.containerInfo),Sa(t,Fa,e.memoizedState.cache),ga();break;case 27:case 5:Me(t);break;case 4:Ae(t,t.stateNode.containerInfo);break;case 10:Sa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ro(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Lo(t),t.flags|=128,null;r=Ea(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?il(e,t,n):(Lo(t),e=hl(e,t,n),e===null?null:e.sibling)}Lo(t);break;case 19:if(t.flags&128)return pl(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Ea(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return pl(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Uo(t,Ho.current),r)break;return null;case 22:return t.lanes=0,Wc(e,t,n,t.pendingProps);case 24:Sa(t,Fa,e.memoizedState.cache)}return hl(e,t,n)}function vl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)zc=!0;else{if(!gl(e,n)&&!(t.flags&128))return zc=!1,_l(e,t,n);zc=!!(e.flags&131072)}}else zc=!1,I&&t.flags&1048576&&ra(t,Xi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=ao(t.elementType),t.type=e,typeof e==`function`)Li(e)?(r=Oc(e,r),t.tag=1,t=$c(null,t,e,r,n)):(t.tag=0,t=Zc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===A){t.tag=11,t=Vc(null,t,e,r,n);break a}if(a===ce){t.tag=14,t=Hc(null,t,e,r,n);break a}if(a===ae){t.tag=10,t.type=e,t=ml(null,t,n);break a}}throw t=ve(e)||e,Error(i(306,t,``))}}return t;case 0:return Zc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Oc(r,t.pendingProps),$c(e,t,r,a,n);case 3:a:{if(Ae(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,bo(e,t),Do(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Sa(t,Fa,r),r!==o.cache&&Ta(t,[Fa],n,!0),Eo(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=el(e,t,r,n);break a}if(r!==a){a=Ki(Error(i(424)),t),va(a),t=el(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(ca=pm(e.firstChild),sa=t,I=!0,la=null,ua=!0,n=_o(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(ga(),r===a){t=hl(e,t,n);break a}Bc(e,t,r,n)}t=t.child}return t;case 26:return Xc(e,t),e===null?(n=Lm(t.type,null,t.pendingProps,null))?t.memoizedState=n:I||(t.stateNode=gp(t.type,t.pendingProps,Oe.current,t)):t.memoizedState=Lm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Me(t),e===null&&I&&(r=t.stateNode=ym(t.type,t.pendingProps,Oe.current),sa=t,ua=!0,a=ca,Ep(t.type)?(mm=a,ca=pm(r.firstChild)):ca=a),Bc(e,t,t.pendingProps.children,n),Xc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&I&&((a=r=ca)&&(r=sm(r,t.type,t.pendingProps,ua),r===null?a=!1:(t.stateNode=r,sa=t,ca=pm(r.firstChild),ua=!1,a=!0)),a||fa(t)),Me(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,_p(a,o)?r=null:s!==null&&_p(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=is(e,t,ss,null,null,n),dh._currentValue=a),Xc(e,t),Bc(e,t,r,n),t.child;case 6:return e===null&&I&&((e=n=ca)&&(n=cm(n,t.pendingProps,ua),n===null?e=!1:(t.stateNode=n,sa=t,ca=null,e=!0)),e||fa(t)),null;case 13:return il(e,t,n);case 4:return Ae(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=go(t,null,r,n):Bc(e,t,r,n),t.child;case 11:return Vc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Xc(e,t),Bc(e,t,r,n),t.child;case 8:return Bc(e,t,t.pendingProps.children,n),t.child;case 12:return Bc(e,t,t.pendingProps.children,n),t.child;case 10:return ml(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Oa(t),a=ka(a),r=r(a),t.flags|=1,Bc(e,t,r,n),t.child;case 14:return Hc(e,t,t.type,t.pendingProps,n);case 15:return Uc(e,t,t.type,t.pendingProps,n);case 19:return pl(e,t,n);case 31:return Yc(e,t,n);case 22:return Wc(e,t,n,t.pendingProps);case 24:return Oa(t),r=ka(Fa),e===null?(a=Xa(),a===null&&(a=od,o=Ia(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},yo(t),Sa(t,Fa,a)):((e.lanes&n)!==0&&(bo(e,t),Do(t,null,null,n),Eo()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Sa(t,Fa,r),r!==a.cache&&Ta(t,[Fa],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Sa(t,Fa,r))),Bc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:I&&ia(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Xc(e,t),Bc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function yl(e){e.flags|=4}function bl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Qm(t,r):Qm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(qd())e.flags|=8192;else throw oo=no,eo}}else e.flags&=-16777217}function xl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!$m(t)){if(qd())e.flags|=8192;else throw oo=no,eo}}function Sl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:gt(),e.lanes|=t,_d|=t)}function Cl(e,t){if(!I)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function wl(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&1206910976,r|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Tl(e,t,n){var r=t.pendingProps;switch(aa(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wl(t),null;case 1:return wl(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Ca(Fa),je(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ha(t)?yl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,_a())),wl(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(yl(t),o===null?(wl(t),bl(t,a,null,r,n)):(wl(t),xl(t,o))):o?o===e.memoizedState?(wl(t),t.flags&=-16777217):(yl(t),wl(t),xl(t,o)):(e=e.memoizedProps,e!==r&&yl(t),wl(t),bl(t,a,e,r,n)),null;case 27:if(Ne(t),n=Oe.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&yl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return wl(t),t.subtreeFlags&=-33554433,null}e=Ee.current,ha(t)?pa(t,e):(e=ym(a,r,n),t.stateNode=e,yl(t))}return wl(t),t.subtreeFlags&=-33554433,null;case 5:if(Ne(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&yl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return wl(t),t.subtreeFlags&=-33554433,null}if(o=Ee.current,ha(t))pa(t,o);else{var s=pp(Oe.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Ot]=t,o[kt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(op(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&yl(t)}}return wl(t),t.subtreeFlags&=-33554433,bl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&yl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Oe.current,ha(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=sa,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Ot]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||rp(e.nodeValue,n)),e||fa(t,!0)}else e=pp(e).createTextNode(r),e[Ot]=t,t.stateNode=e}return wl(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ha(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[Ot]=t}else ga(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;wl(t),e=!1}else n=_a(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Vo(t),t):(Vo(t),null);if(t.flags&128)throw Error(i(558))}return wl(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=ha(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[Ot]=t}else ga(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;wl(t),a=!1}else a=_a(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Vo(t),t):(Vo(t),null)}return Vo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Sl(t,t.updateQueue),wl(t),null);case 4:return je(),e===null&&qf(t.stateNode.containerInfo),t.flags|=67108864,wl(t),null;case 10:return Ca(t.type),wl(t),null;case 19:if(Wo(t),r=t.memoizedState,r===null)return wl(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)Cl(r,!1);else{if(U!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Go(e),o!==null){for(t.flags|=128,Cl(r,!1),e=o.updateQueue,t.updateQueue=e,Sl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)zi(n,e),n=n.sibling;return Uo(t,Ho.current&1|2),I&&na(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ke()>Sd&&(t.flags|=128,a=!0,Cl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Go(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Sl(t,e),Cl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!I)return wl(t),null}else 2*Ke()-r.renderingStartTime>Sd&&n!==536870912&&(t.flags|=128,a=!0,Cl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;a:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break a}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ke(),e.sibling=null,o=Ho.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||I?Uo(t,o):(n=o,Te(Fo,t),Te(Ho,n),Io===null&&(Io=t)),I&&na(t,r.treeForkCount),e}return wl(t),null;case 22:case 23:return Vo(t),Po(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(wl(t),t.subtreeFlags&6&&(t.flags|=8192)):wl(t),n=t.updateQueue,n!==null&&Sl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&we(Ya),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ca(Fa),wl(t),null;case 25:return null;case 30:return t.flags|=33554432,wl(t),null}throw Error(i(156,t.tag))}function El(e,t){switch(aa(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ca(Fa),je(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ne(t),null;case 31:if(t.memoizedState!==null){if(Vo(t),t.alternate===null)throw Error(i(340));ga()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Vo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ga()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Wo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return je(),null;case 10:return Ca(t.type),null;case 22:case 23:return Vo(t),Po(),e!==null&&we(Ya),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ca(Fa),null;case 25:return null;default:return null}}function Dl(e,t){switch(aa(t),t.tag){case 3:Ca(Fa),je();break;case 26:case 27:case 5:Ne(t);break;case 4:je();break;case 31:t.memoizedState!==null&&Vo(t);break;case 13:Vo(t);break;case 19:Wo(t);break;case 10:Ca(t.type);break;case 22:case 23:Vo(t),Po(),e!==null&&we(Ya);break;case 24:Ca(Fa)}}function Ol(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){gf(t,t.return,e)}}function kl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){gf(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){gf(t,t.return,e)}}function Al(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{ko(t,n)}catch(t){gf(e,e.return,t)}}}function jl(e,t,n){n.props=Oc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){gf(e,t,n)}}function Ml(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=xi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Rp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new zp(e);m(e.child,!1,nm,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){gf(e,t,n)}}function Nl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){gf(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){gf(e,t,n)}else n.current=null}}function Pl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)im(e.stateNode,t[n])}function Fl(e){for(var t=e.return;t!==null&&(Rl(t)&&im(e.stateNode,t.stateNode),!Ll(t));)t=t.return}function Il(e){for(var t=e.return;t!==null&&(Rl(t)&&am(e.stateNode,t.stateNode),!Ll(t));)t=t.return}function Ll(e){return e.tag===5||e.tag===3||e.tag===27}function Rl(e){return e&&e.tag===7&&e.stateNode!==null}function zl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){gf(e,e.return,t)}}function Bl(e,t,n){try{var r=e.stateNode;cp(r,e.type,n,t),r[kt]=t}catch(t){gf(e,e.return,t)}}function Vl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ep(e.type)||e.tag===4}function Hl(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Vl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ep(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ul(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=wn)),Pl(e,r),N=!0;else if(i!==4&&(i===27&&(Pl(e,r),r=null,Ep(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Ul(e,t,n,r),e=e.sibling;e!==null;)Ul(e,t,n,r),e=e.sibling}function R(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Pl(e,r),N=!0;else if(i!==4&&(i===27&&(Pl(e,r),r=null,Ep(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(R(e,t,n,r),e=e.sibling;e!==null;)R(e,t,n,r),e=e.sibling}function Wl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);op(t,r,n),t[Ot]=e,t[kt]=n}catch(t){gf(e,e.return,t)}}var Gl=!1,Kl=null;function ql(e){(e.tag===30||e.subtreeFlags&33554432)&&(Gl=!0)}var Jl=null;function Yl(){var e=Jl;return Jl=null,e}var Xl=0;function Zl(e,t,n,r,i){return Xl=0,Ql(e.child,t,n,r,i)}function Ql(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Mp(o);r.push(s),s.view&&(a=!0)}else a||Mp(o).view&&(a=!0);Gl=!0,kp(o,Xl===0?t:t+`_`+Xl,n),Xl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Ql(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function $l(e,t){for(;e!==null;)e.tag===5?Ap(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||$l(e.child,t),e=e.sibling}function eu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(eu(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=Ci(t.default,t.share),t!==`none`&&(Zl(e,n,t,null,!1)||$l(e.child,!1))}e=e.sibling}}function tu(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=xi(r,n),a=Ci(r.default,n.paired?r.share:r.enter);a===`none`?eu(e):Zl(e,i,a,null,!1)?(eu(e),n.paired||t||Rd(e,r.onEnter)):$l(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)tu(e,t),e=e.sibling;else eu(e)}function nu(e){if(Kl!==null&&Kl.size!==0){var t=Kl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Ci(n.default,n.share);if(a!==`none`&&(Zl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Rd(e,n.onShare)):$l(e.child,!1)),t.delete(r),t.size===0)break}}}nu(e)}e=e.sibling}}}function ru(e){if(e.tag===30){var t=e.memoizedProps,n=xi(t,e.stateNode),r=Kl===null?void 0:Kl.get(n),i=Ci(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Zl(e,n,i,null,!1)?r===void 0?Rd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Kl.delete(n),Rd(e,t.onShare)):$l(e.child,!1)),Kl!==null&&nu(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ru(e),e=e.sibling;else Kl!==null&&nu(e)}function iu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=xi(t,e.stateNode);t=Ci(t.default,t.update),e.flags&=-5,t!==`none`&&Zl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&iu(e);e=e.sibling}}function au(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,$l(e.child,!1))}au(e)}e=e.sibling}}function ou(e){if(e.tag===30)e.stateNode.paired=null,$l(e.child,!1),au(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ou(e),e=e.sibling;else au(e)}function su(e){for(e=e.child;e!==null;)e.tag===30?$l(e.child,!1):e.subtreeFlags&33554432&&su(e),e=e.sibling}function cu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Xl<a.length){var l=a[Xl],u=Mp(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&kp(c,Xl===0?n:n+`_`+Xl,i),s&&e.flags&4||(Jl===null&&(Jl=[]),Jl.push(c,Xl===0?r:r+`_`+Xl,t.memoizedProps)),Xl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:cu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function lu(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=xi(n,r),a=Ci(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Np)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Xl=0,i=cu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Rd(e,n.onUpdate))}else e.subtreeFlags&33554432&&lu(e,t);e=e.sibling}}var uu=!1,z=!1,du=!1,fu=!1,pu=typeof WeakSet==`function`?WeakSet:Set,mu=null,hu=!1,gu=!1,_u=!1,vu=!1;function yu(e,t,n){if(e=e.containerInfo,dp=bh,e=Zr(e),Qr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else a:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(fp={focusedElem:e,selectionRange:r},bh=!1,n=(n&335544064)===n,mu=t,t=n?9270:1024;mu!==null;){if(e=mu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&ru(r[a]);if(e.alternate===null&&e.flags&2)n&&ql(e),bu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&ru(r),bu(n);continue}if(r!==null&&r.memoizedState!==null){n&&ql(e),bu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,mu=r):(n&&iu(e),bu(n))}}Kl=null}function bu(e){for(;mu!==null;){var t=mu,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Oc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){gf(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)om(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:om(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=xi(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Ci(a.default,a.update),a!==`none`&&Zl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,mu=r;break}mu=t.return}}function xu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Vu(e,n),r&4&&Ol(5,n);break;case 1:if(Vu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){gf(n,n.return,e)}else{var i=Oc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){gf(n,n.return,e)}}}r&64&&Al(n),r&512&&Ml(n,n.return);break;case 3:if(Vu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{ko(e,t)}catch(e){gf(n,n.return,e)}}break;case 27:t===null&&r&4&&Wl(n);case 26:case 5:Vu(e,n),t===null&&r&4&&zl(n),r&512&&Ml(n,n.return);break;case 12:Vu(e,n);break;case 31:Vu(e,n),r&4&&Au(e,n);break;case 13:Vu(e,n),r&4&&ju(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=bf.bind(null,n),fm(e,n))));break;case 22:if(r=n.memoizedState!==null||uu,!r){var a=t!==null&&t.memoizedState!==null||z;t=uu,i=z,uu=r,(z=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Uu(e,n,r)):Vu(e,n),uu=t,z=i}break;case 30:Vu(e,n),r&512&&Ml(n,n.return);break;case 7:r&512&&Ml(n,n.return);default:Vu(e,n)}}function Su(e,t){for(e=e.child;e!==null;)Cu(e,t),e=e.sibling}function Cu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){gf(e,e.return,t)}wu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,N=!0}catch(t){gf(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?Op(s,!0):Op(e.stateNode,!1)}catch(t){gf(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&Su(e,t);break;default:Su(e,t)}}function wu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){a:{var n=e,r=t;switch(n.tag){case 4:Cu(n,r);break a;case 22:n.memoizedState===null&&wu(n,r);break a;default:wu(n,r)}}e=e.sibling}}function Tu(e){var t=e.alternate;t!==null&&(e.alternate=null,Tu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Lt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Eu=null,Du=!1;function Ou(e,t,n){for(n=n.child;n!==null;)ku(e,t,n),n=n.sibling}function ku(e,t,n){if(nt&&typeof nt.onCommitFiberUnmount==`function`)try{nt.onCommitFiberUnmount(tt,n)}catch{}switch(n.tag){case 26:z||Nl(n,t),Ou(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!z&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:z||Nl(n,t),Il(n);var r=Eu,i=Du;Ep(n.type)&&(Eu=n.stateNode,Du=!1),Ou(e,t,n),bm(n.stateNode,n.type,n.memoizedProps),Eu=r,Du=i;break;case 5:z||Nl(n,t),Il(n);case 6:if(n.tag===6&&Il(n),r=Eu,i=Du,Eu=null,Ou(e,t,n),Eu=r,Du=i,Eu!==null){if(Du)try{(Eu.nodeType===9?Eu.body:Eu.nodeName===`HTML`?Eu.ownerDocument.body:Eu).removeChild(n.stateNode),N=!0}catch(e){gf(n,t,e)}else try{Eu.removeChild(n.stateNode),N=!0}catch(e){gf(n,t,e)}}break;case 18:Eu!==null&&(Du?(e=Eu,Dp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Kh(e)):Dp(Eu,n.stateNode));break;case 4:r=Eu,i=Du,Eu=n.stateNode.containerInfo,Du=!0,Ou(e,t,n),Eu=r,Du=i;break;case 0:case 11:case 14:case 15:kl(2,n,t),z||kl(4,n,t),Ou(e,t,n);break;case 1:z||(Nl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&jl(n,t,r)),Ou(e,t,n);break;case 21:Ou(e,t,n);break;case 22:z=(r=z)||n.memoizedState!==null,Ou(e,t,n),z=r;break;case 30:Nl(n,t),Ou(e,t,n);break;case 7:z||Nl(n,t),Ou(e,t,n);break;default:Ou(e,t,n)}}function Au(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Kh(e)}catch(e){gf(t,t.return,e)}}}function ju(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Kh(e)}catch(e){gf(t,t.return,e)}}function Mu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new pu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new pu),t;default:throw Error(i(435,e.tag))}}function Nu(e,t){var n=Mu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=xf.bind(null,e,t);t.then(r,r)}})}function Pu(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;a:for(;l!==null;){switch(l.tag){case 27:if(Ep(l.type)){Eu=l.stateNode,Du=!1;break a}break;case 5:Eu=l.stateNode,Du=!1;break a;case 3:case 4:Eu=l.stateNode.containerInfo,Du=!0;break a}l=l.return}if(Eu===null)throw Error(i(160));ku(s,c,o),Eu=null,Du=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Iu(t,e,n),t=t.sibling}var Fu=null;function Iu(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Pu(t,e,n),Lu(e),a&4&&(kl(3,e,e.return),Ol(3,e),kl(5,e,e.return));break;case 1:Pu(t,e,n),Lu(e),a&512&&(z||r===null||Nl(r,r.return)),a&64&&uu&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Fu,Pu(t,e,n),Lu(e),a&512&&(z||r===null||Nl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(uu)e.stateNode=gp(e.type,e.memoizedProps,t.containerInfo,e);else{a:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;b:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Ft]||r[Ot]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),op(r,t,n),r[Ot]=e,Ht(r),t=r;break a;case`link`:if(o=Ym(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break b}}r=a.createElement(t),op(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Ym(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break b}}r=a.createElement(t),op(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Ot]=e,Ht(r),t=r}e.stateNode=t}}else uu||Xm(o,e.type,e.stateNode)}else e.stateNode=Wm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Bl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||z||t.parentNode.removeChild(t)):a.count--,n===null?uu||Xm(o,e.type,e.stateNode):Wm(o,n,e.memoizedProps))}break;case 27:Pu(t,e,n),Lu(e),a&512&&(z||r===null||Nl(r,r.return)),r!==null&&a&4&&Bl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=du,du=!1,Pu(t,e,n),du=o,Lu(e),a&512&&(z||r===null||Nl(r,r.return)),e.flags&32){t=e.stateNode;try{gn(t,``),N=!0}catch(t){gf(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Bl(e,t,r===null?t:r.memoizedProps)),a&1024&&(fu=!0);break;case 6:if(Pu(t,e,n),Lu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,N=!0}catch(t){gf(e,e.return,t)}}break;case 3:if(N=!1,Jm=null,o=Fu,Fu=wm(t.containerInfo),Pu(t,e,n),Fu=o,Lu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Kh(t.containerInfo)}catch(t){gf(e,e.return,t)}fu&&(fu=!1,Ru(e)),N=!1;break;case 4:a=du,du=uu,r=Qt(),o=Fu,Fu=wm(e.stateNode.containerInfo),Pu(t,e,n),Lu(e),Fu=o,N&&gu&&(_u=!0),N=r,du=a;break;case 12:Pu(t,e,n),Lu(e);break;case 31:Pu(t,e,n),Lu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Nu(e,t)));break;case 13:Pu(t,e,n),Lu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(xd=Ke()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Nu(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=uu,l=z,u=du;uu=c||o,du=u||o,z=l||s,Pu(t,e,n),z=l,du=u,uu=c,Lu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||uu||z||(t=s||z,n=uu,r=z,uu=o||uu,z=t,Hu(e,2),uu=n,z=r),!o&&du||Su(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Nu(e,n))));break;case 19:Pu(t,e,n),Lu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Nu(e,t)));break;case 30:a&512&&(z||r===null||Nl(r,r.return)),a=Qt(),o=gu,s=(n&335544064)===n,c=e.memoizedProps,gu=s&&Ci(c.default,c.update)!==`none`,Pu(t,e,n),Lu(e),s&&r!==null&&N&&(e.flags|=4),gu=o,N=a;break;case 21:break;case 7:a&512&&(z||r===null||Nl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Pu(t,e,n),Lu(e)}}function Lu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Vl(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Rl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Ll(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;R(e,Hl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(gn(l,``),n.flags&=-33),R(e,Hl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Ul(e,Hl(e),u,s);break;default:throw Error(i(161))}}catch(t){gf(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Ru(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Ru(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,bh=!0,t.reset(),bh=!1),e=e.sibling}}function zu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Bu(t,e),t=t.sibling;else lu(t,!1)}function Bu(e,t){var n=e.alternate;if(n===null)tu(e,!1);else switch(e.tag){case 3:if(vu=hu=!1,Yl(),zu(t,e),!hu&&!_u){if(e=Jl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ap(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),vu=!0}Jl=null;break;case 5:zu(t,e);break;case 4:r=hu,hu=!1,zu(t,e),hu&&(_u=!0),hu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?zu(t,e):tu(e,!1));break;case 30:r=hu,i=Yl(),hu=!1,zu(t,e),hu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=xi(a,o),o=xi(n.memoizedProps,o);var s=Ci(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Xl=0,t=cu(e,n,t,o,s,a,!0),Xl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Rd(e,e.memoizedProps.onUpdate),Jl=i):i!==null&&(i.push.apply(i,Jl),Jl=i),hu=e.flags&32?!0:r;break;default:zu(t,e)}}function Vu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)xu(e,t.alternate,t),t=t.sibling}function Hu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:kl(4,n,n.return),Hu(n,r);break;case 1:Nl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&jl(n,n.return,i),Hu(n,r);break;case 27:r&2&&bm(n.stateNode,n.type,n.memoizedProps);case 5:Nl(n,n.return),n.tag!==5&&n.tag!==27||Il(n),Hu(n,r);break;case 6:Il(n);break;case 26:Nl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||z||i.parentNode.removeChild(i),Hu(n,r);break;case 22:n.memoizedState===null&&Hu(n,r);break;case 30:Nl(n,n.return),Hu(n,r);break;case 7:Nl(n,n.return);default:Hu(n,r)}e=e.sibling}}function Uu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Uu(i,a,n),Ol(4,a);break;case 1:if(Uu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){gf(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Oo(l[i],c)}catch(e){gf(r,r.return,e)}}s&&o&64&&Al(a),Ml(a,a.return);break;case 27:n&2&&Wl(a);case 5:a.tag!==5&&a.tag!==27||Fl(a),Uu(i,a,n),s&&r===null&&o&4&&zl(a),Ml(a,a.return);break;case 6:Fl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||uu||Xm(wm(c.ownerDocument),a.type,c),Uu(i,a,n),s&&r===null&&o&4&&zl(a),Ml(a,a.return);break;case 12:Uu(i,a,n);break;case 31:Uu(i,a,n),s&&o&4&&Au(i,a);break;case 13:Uu(i,a,n),s&&o&4&&ju(i,a);break;case 22:a.memoizedState===null&&Uu(i,a,n),Ml(a,a.return);break;case 30:Uu(i,a,n),Ml(a,a.return);break;case 7:Ml(a,a.return);default:Uu(i,a,n)}t=t.sibling}}function Wu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&La(n))}function Gu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&La(e))}function Ku(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)qu(e,t,n,r),t=t.sibling;else i&&su(t)}function qu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ou(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Ku(e,t,n,r),a&2048&&Ol(9,t);break;case 1:Ku(e,t,n,r);break;case 3:Ku(e,t,n,r),i&&vu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&La(a)));break;case 12:if(a&2048){Ku(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){gf(t,t.return,e)}}else Ku(e,t,n,r);break;case 31:Ku(e,t,n,r);break;case 13:Ku(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ou(t),o._visibility&2?Ku(e,t,n,r):(o._visibility|=2,Ju(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ou(s),o._visibility&2?Ku(e,t,n,r):Yu(e,t)),a&2048&&Wu(s,t);break;case 24:Ku(e,t,n,r),a&2048&&Gu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&($l(a.child,!0),$l(t.child,!0))),Ku(e,t,n,r);break;default:Ku(e,t,n,r)}}function Ju(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Ju(a,o,s,c,i),Ol(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Ju(a,o,s,c,i)):u._visibility&2?Ju(a,o,s,c,i):Yu(a,o),i&&l&2048&&Wu(o.alternate,o);break;case 24:Ju(a,o,s,c,i),i&&l&2048&&Gu(o.alternate,o);break;default:Ju(a,o,s,c,i)}t=t.sibling}}function Yu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Yu(n,r),i&2048&&Wu(r.alternate,r);break;case 24:Yu(n,r),i&2048&&Gu(r.alternate,r);break;default:Yu(n,r)}t=t.sibling}}var Xu=8192;function Zu(e,t,n){if(e.subtreeFlags&Xu)for(e=e.child;e!==null;)Qu(e,t,n),e=e.sibling}function Qu(e,t,n){switch(e.tag){case 26:Zu(e,t,n),e.flags&Xu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&th(n,e)):nh(n,Fu,e.memoizedState,e.memoizedProps));break;case 5:Zu(e,t,n),e.flags&Xu&&(e=e.stateNode,(t&335544128)===t&&th(n,e));break;case 3:case 4:var r=Fu;Fu=wm(e.stateNode.containerInfo),Zu(e,t,n),Fu=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Xu,Xu=16777216,Zu(e,t,n),Xu=r):Zu(e,t,n));break;case 30:if((e.flags&Xu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Kl===null&&(Kl=new Map),Kl.set(r,i)}Zu(e,t,n);break;default:Zu(e,t,n)}}function $u(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ed(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];mu=r,rd(r,e)}$u(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)td(e),e=e.sibling}function td(e){switch(e.tag){case 0:case 11:case 15:ed(e),e.flags&2048&&kl(9,e,e.return);break;case 3:ed(e);break;case 12:ed(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,nd(e)):ed(e);break;default:ed(e)}}function nd(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];mu=r,rd(r,e)}$u(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:kl(8,t,t.return),nd(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,nd(t));break;default:nd(t)}e=e.sibling}}function rd(e,t){for(;mu!==null;){var n=mu;switch(n.tag){case 0:case 11:case 15:kl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:La(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,mu=r;else a:for(n=e;mu!==null;){r=mu;var i=r.sibling,a=r.return;if(Tu(r),r===n){mu=null;break a}if(i!==null){i.return=a,mu=i;break a}mu=a}}}var id={getCacheForType:function(e){var t=ka(Fa),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ka(Fa).controller.signal}},ad=typeof WeakMap==`function`?WeakMap:Map,B=0,od=null,V=null,H=0,sd=0,cd=null,ld=!1,ud=!1,dd=!1,fd=0,U=0,pd=0,md=0,hd=0,gd=0,_d=0,vd=null,yd=null,bd=!1,xd=0,W=0,Sd=1/0,Cd=null,wd=null,Td=0,Ed=null,Dd=null,Od=0,kd=0,Ad=null,jd=null,Md=null,G=null,Nd=null,Pd=0,Fd=null;function Id(){return B&2&&H!==0?H&-H:j.T===null?Tt():Lf()}function Ld(){if(gd===0){if(!(H&536870912)||I){var e=lt;lt<<=1,!(lt&3932160)&&(lt=262144),gd=e}else gd=536870912}return e=Fo.current,e!==null&&(e.flags|=32),gd}function Rd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Rp(xi(e.memoizedProps,n))),G===null&&(G=[]),G.push(t.bind(null,r))}}function zd(e,t,n){(e===od&&(sd===2||sd===9)||e.cancelPendingCommit!==null)&&(Gd(e,0),Hd(e,H,gd,!1)),vt(e,n),B&2&&e===od||(e===od&&(!(B&2)&&(md|=n),U===4&&Hd(e,H,gd,!1)),kf(e))}function K(e,t,n){if(B&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||pt(e,t),a=r?$d(e,t):Zd(e,t,!0),o=r;do{if(a===0){ud&&!r&&Hd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Vd(n))a=Zd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=vd;var l=c.current.memoizedState.isDehydrated;if(l&&(Gd(c,s).flags|=256),s=Zd(c,s,!1),s!==2&&s!==6){if(dd&&!l){c.errorRecoveryDisabledLanes|=o,md|=o,a=4;break a}o=yd,yd=a,o!==null&&(yd===null?yd=o:yd.push.apply(yd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Gd(e,0),Hd(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Hd(r,t,gd,!ld);break a;case 2:yd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=xd+300-Ke(),10<a)){if(Hd(r,t,gd,!ld),ft(r,0,!0)!==0)break a;Od=t,r.timeoutHandle=bp(Bd.bind(null,r,n,yd,Cd,bd,t,gd,md,_d,ld,o,`Throttled`,-0,0),a);break a}Bd(r,n,yd,Cd,bd,t,gd,md,_d,ld,o,null,-0,0)}break}}while(1);kf(e)}function Bd(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:wn},Kl=null,Qu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=oh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?xd-Ke():(a&4194048)===a?W-Ke():0,m=ih(d,m),m!==null)?(Od=a,e.cancelPendingCommit=m(of.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Hd(e,a,o,!l)):of(e,t,a,n,r,i,o,s,c,l,u,d)}function Vd(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!F(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Hd(e,t,n,r){t=mt(e,t),t&=~hd,t&=~md,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-it(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&bt(e,n,t)}function Ud(){return B&6?!0:(Af(0,!1),!1)}function Wd(){if(V!==null){if(sd===0)var e=V.return;else e=V,xa=ba=null,us(e),lo=null,uo=0,e=V;for(;e!==null;)Dl(e.alternate,e),e=e.return;V=null}}function Gd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,xp(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Od=0,Wd(),od=e,V=n=Ri(e.current,null),H=t,sd=0,cd=null,ld=!1,ud=pt(e,t),dd=!1,_d=gd=hd=md=pd=U=0,yd=vd=null,bd=!1,fd=mt(e,t),Oi(),n}function Kd(e,t){L=null,j.H=bc,t===$a||t===to?(t=so(),sd=3):t===eo?(t=so(),sd=4):sd=t===Rc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,cd=t,V===null&&(U=1,Mc(e,Ki(t,e.current)))}function qd(){var e=Fo.current;return e===null?!0:(H&4194048)===H?Io===null:(H&62914560)===H||H&536870912?e===Io:!1}function Jd(){var e=j.H;return j.H=bc,e===null?bc:e}function Yd(){var e=j.A;return j.A=id,e}function Xd(){U=4,ld||(H&4194048)!==H&&Fo.current!==null||(ud=!0),!(pd&134217727)&&!(md&134217727)||od===null||Hd(od,H,gd,!1)}function Zd(e,t,n){var r=B;B|=2;var i=Jd(),a=Yd();(od!==e||H!==t)&&(Cd=null,Gd(e,t)),t=!1;var o=U;a:do try{if(sd!==0&&V!==null){var s=V,c=cd;switch(sd){case 8:Wd(),o=6;break a;case 3:case 2:case 9:case 6:Fo.current===null&&(t=!0);var l=sd;if(sd=0,cd=null,rf(e,s,c,l),n&&ud){o=0;break a}break;default:l=sd,sd=0,cd=null,rf(e,s,c,l)}}Qd(),o=U;break}catch(t){Kd(e,t)}while(1);return t&&e.shellSuspendCounter++,xa=ba=null,B=r,j.H=i,j.A=a,V===null&&(od=null,H=0,Oi()),o}function Qd(){for(;V!==null;)tf(V)}function $d(e,t){var n=B;B|=2;var r=Jd(),a=Yd();od!==e||H!==t?(Cd=null,Sd=Ke()+500,Gd(e,t)):ud=pt(e,t);a:do try{if(sd!==0&&V!==null){t=V;var o=cd;b:switch(sd){case 1:sd=0,cd=null,rf(e,t,o,1);break;case 2:case 9:if(ro(o)){sd=0,cd=null,nf(t);break}t=function(){sd!==2&&sd!==9||od!==e||(sd=7),kf(e)},o.then(t,t);break a;case 3:sd=7;break a;case 4:sd=5;break a;case 7:ro(o)?(sd=0,cd=null,nf(t)):(sd=0,cd=null,rf(e,t,o,7));break;case 5:var s=null;switch(V.tag){case 26:s=V.memoizedState;case 5:case 27:var c=V;if(s?$m(s):c.stateNode.complete){sd=0,cd=null;var l=c.sibling;if(l!==null)V=l;else{var u=c.return;u===null?V=null:(V=u,q(u))}break b}}sd=0,cd=null,rf(e,t,o,5);break;case 6:sd=0,cd=null,rf(e,t,o,6);break;case 8:Wd(),U=6;break a;default:throw Error(i(462))}}ef();break}catch(t){Kd(e,t)}while(1);return xa=ba=null,j.H=r,j.A=a,B=n,V===null?(od=null,H=0,Oi(),U):0}function ef(){for(;V!==null&&!We();)tf(V)}function tf(e){var t=vl(e.alternate,e,fd);e.memoizedProps=e.pendingProps,t===null?q(e):V=t}function nf(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Qc(n,t,t.pendingProps,t.type,void 0,H);break;case 11:t=Qc(n,t,t.pendingProps,t.type.render,t.ref,H);break;case 5:us(t);var r=t;r===sa&&(I?(ma(r),r.tag===5&&r.stateNode!=null&&(ca=r.stateNode)):(ma(r),I=!0));default:Dl(n,t),t=V=zi(t,fd),t=vl(n,t,fd)}e.memoizedProps=e.pendingProps,t===null?q(e):V=t}function rf(e,t,n,r){xa=ba=null,us(t),lo=null,uo=0;var i=t.return;try{if(Lc(e,i,t,n,H)){U=1,Mc(e,Ki(n,e.current)),V=null;return}}catch(t){if(i!==null)throw V=i,t;U=1,Mc(e,Ki(n,e.current)),V=null;return}t.flags&32768?(I||r===1?e=!0:ud||H&536870912?e=!1:(ld=e=!0,(r===2||r===9||r===3||r===6)&&(r=Fo.current,r!==null&&r.tag===13&&(r.flags|=16384))),af(t,e)):q(t)}function q(e){var t=e;do{if(t.flags&32768){af(t,ld);return}e=t.return;var n=Tl(t.alternate,t,fd);if(n!==null){V=n;return}if(t=t.sibling,t!==null){V=t;return}V=t=e}while(t!==null);U===0&&(U=5)}function af(e,t){do{var n=El(e.alternate,e);if(n!==null){n.flags&=32767,V=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){V=e;return}V=e=n}while(e!==null);U=6,V=null}function of(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do pf();while(Td!==0);if(B&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===od&&(V=od=null,H=0),Dd=t,Ed=e,Od=n,Ad=a,jd=r,sf(e,t,n,s,c,l,f)}}function sf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(kd=s,s|=Di,yt(e,n,s,r,i,a),G=null,(n&335544064)===n?(Nd=Ba(e),r=10262):(Nd=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,Sf(Xe,function(){return mf(),null})):(e.callbackNode=null,e.callbackPriority=0),Gl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=j.T,j.T=null,i=M.p,M.p=2,a=B,B|=4;try{yu(e,t,n)}finally{B=a,M.p=i,j.T=r}}Td=1,Gl?Md=Ip(o,e.containerInfo,Nd,lf,uf,J,df,mf,cf,null,null):(lf(),uf(),df())}function cf(e){if(Td!==0){var t=Ed.onRecoverableError;t(e,{componentStack:null})}}function J(){Td===3&&(Td=0,Bu(Dd,Ed),Td=4)}function lf(){if(Td===1){Td=0;var e=Ed,t=Dd,n=Od,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=j.T,j.T=null;var i=M.p;M.p=2;var a=B;B|=4;try{gu=_u=!1,Iu(t,e,n),n=fp;var o=Zr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Xr(s.ownerDocument.documentElement,s)){if(c!==null&&Qr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Yr(s,h),v=Yr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}bh=!!dp,fp=dp=null}finally{B=a,M.p=i,j.T=r}}e.current=t,Td=2}}function uf(){if(Td===2){Td=0;var e=Ed,t=Dd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=j.T,j.T=null;var r=M.p;M.p=2;var i=B;B|=4;try{xu(e,t.alternate,t)}finally{B=i,M.p=r,j.T=n}}Td=3}}function df(){if(Td===4||Td===3){Td=0;var e=Md;Md=null,Ge();var t=Ed,n=Dd,r=Od,i=jd,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?Td=5:(Td=0,Dd=Ed=null,ff(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(wd=null),wt(r),n=n.stateNode,nt&&typeof nt.onCommitFiberRoot==`function`)try{nt.onCommitFiberRoot(tt,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=j.T,a=M.p,M.p=2,j.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{j.T=n,M.p=a}}if(i=G,o=Nd,Nd=null,i!==null&&(G=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Od&3&&pf(),kf(t),a=t.pendingLanes,r&261930&&a&42?t===Fd?Pd++:(Pd=0,Fd=t):(Pd=0,Fd=null),Af(0,!1)}}function ff(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,La(t)))}function pf(){return Md!==null&&(Md.skipTransition(),Md=null),lf(),uf(),df(),mf()}function mf(){if(Td!==5)return!1;var e=Ed,t=kd;kd=0;var n=wt(Od),r=j.T,a=M.p;try{M.p=32>n?32:n,j.T=null,n=Ad,Ad=null;var o=Ed,s=Od;if(Td=0,Dd=Ed=null,Od=0,B&6)throw Error(i(331));var c=B;if(B|=4,td(o.current),qu(o,o.current,s,n),B=c,Af(0,!1),nt&&typeof nt.onPostCommitFiberRoot==`function`)try{nt.onPostCommitFiberRoot(tt,o)}catch{}return!0}finally{M.p=a,j.T=r,ff(e,t)}}function hf(e,t,n){t=Ki(n,t),t=Pc(e.stateNode,t,2),e=So(e,t,2),e!==null&&(vt(e,2),kf(e))}function gf(e,t,n){if(e.tag===3)hf(e,e,n);else for(;t!==null;){if(t.tag===3){hf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(wd===null||!wd.has(r))){e=Ki(n,e),n=Fc(2),r=So(t,n,2),r!==null&&(Ic(n,r,t,e),vt(r,2),kf(r));break}}t=t.return}}function _f(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new ad;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(dd=!0,i.add(n),e=vf.bind(null,e,t,n),t.then(e,e))}function vf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,od===e&&(H&n)===n&&(U===4||U===3&&(H&62914560)===H&&300>Ke()-xd?B&2?hd|=n:Gd(e,0):hd|=n,_d===H&&(_d=0)),kf(e)}function yf(e,t){t===0&&(t=gt()),e=ji(e,t),e!==null&&(vt(e,t),kf(e))}function bf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),yf(e,n)}function xf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),yf(e,n)}function Sf(e,t){return He(e,t)}var Cf=null,wf=null,Tf=!1,Ef=!1,Df=!1,Of=0;function kf(e){e!==wf&&e.next===null&&(wf===null?Cf=wf=e:wf=wf.next=e),Ef=!0,Tf||(Tf=!0,If())}function Af(e,t){if(!Df&&Ef){Df=!0;do for(var n=!1,r=Cf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-it(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Ff(r,a))}else a=H,a=ft(r,r===od?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||pt(r,a)||(n=!0,Ff(r,a))}r=r.next}while(n);Df=!1}}function jf(){Mf()}function Mf(){Ef=Tf=!1;var e=0;Of!==0&&yp()&&(e=Of);for(var t=Ke(),n=null,r=Cf;r!==null;){var i=r.next,a=Nf(r,t);a===0?(r.next=null,n===null?Cf=i:n.next=i,i===null&&(wf=n)):(n=r,(e!==0||a&3)&&(Ef=!0)),r=i}Td!==0&&Td!==5||Af(e,!1),Of!==0&&(Of=0)}function Nf(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-it(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=ht(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=od,n=H,n=ft(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(sd===2||sd===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ue(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||pt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ue(r),wt(n)){case 2:case 8:n=Ye;break;case 32:n=Xe;break;case 268435456:n=Qe;break;default:n=Xe}return r=Pf.bind(null,e),n=He(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ue(r),e.callbackPriority=2,e.callbackNode=null,2}function Pf(e,t){if(Td!==0&&Td!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(pf()&&e.callbackNode!==n)return null;var r=H;return r=ft(e,e===od?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(K(e,r,t),Nf(e,Ke()),e.callbackNode!=null&&e.callbackNode===n?Pf.bind(null,e):null)}function Ff(e,t){if(pf())return null;K(e,t,!0)}function If(){wp(function(){B&6?He(Je,jf):Mf()})}function Lf(){if(Of===0){var e=Ua;e===0&&(e=ct,ct<<=1,!(ct&261888)&&(ct=256)),Of=e}return Of}function Rf(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Cn(e)}function zf(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Rf((i[kt]||null).action),o=r.submitter;o&&(t=(t=o[kt]||null)?Rf(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Wn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Of!==0){var e=new FormData(i,o);oc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),oc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Bf=0;Bf<vi.length;Bf++){var Vf=vi[Bf];yi(Vf.toLowerCase(),`on`+(Vf[0].toUpperCase()+Vf.slice(1)))}yi(ui,`onAnimationEnd`),yi(di,`onAnimationIteration`),yi(fi,`onAnimationStart`),yi(`dblclick`,`onDoubleClick`),yi(`focusin`,`onFocus`),yi(`focusout`,`onBlur`),yi(pi,`onTransitionRun`),yi(mi,`onTransitionStart`),yi(hi,`onTransitionCancel`),yi(gi,`onTransitionEnd`),qt(`onMouseEnter`,[`mouseout`,`mouseover`]),qt(`onMouseLeave`,[`mouseout`,`mouseover`]),qt(`onPointerEnter`,[`pointerout`,`pointerover`]),qt(`onPointerLeave`,[`pointerout`,`pointerover`]),Kt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Kt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Kt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Kt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Kt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Kt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var Hf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Uf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(Hf));function Wf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){wi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){wi(e)}i.currentTarget=null,a=c}}}}function Y(e,t){var n=t[jt];n===void 0&&(n=t[jt]=new Set);var r=e+`__bubble`;n.has(r)||(Jf(t,e,2,!1),n.add(r))}function Gf(e,t,n){var r=0;t&&(r|=4),Jf(n,e,r,t)}var Kf=`_reactListening`+Math.random().toString(36).slice(2);function qf(e){if(!e[Kf]){e[Kf]=!0,Wt.forEach(function(t){t!==`selectionchange`&&(Uf.has(t)||Gf(t,!1,e),Gf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Kf]||(t[Kf]=!0,Gf(`selectionchange`,!1,t))}}function Jf(e,t,n,r){switch(Dh(t)){case 2:var i=xh;break;case 8:i=Sh;break;default:i=Ch}n=i.bind(null,t,n,e),i=void 0,!Pn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Yf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Rt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}jn(function(){var r=a,i=En(n),s=[];a:{var c=_i.get(e);if(c!==void 0){var l=Wn,u=e;switch(e){case`keypress`:if(Bn(n)===0)break a;case`keydown`:case`keyup`:l=cr;break;case`focusin`:u=`focus`,l=$n;break;case`focusout`:u=`blur`,l=$n;break;case`beforeblur`:case`afterblur`:l=$n;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Zn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Qn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=dr;break;case ui:case di:case fi:l=er;break;case gi:l=fr;break;case`scroll`:case`scrollend`:l=Kn;break;case`wheel`:l=pr;break;case`copy`:case`cut`:case`paste`:l=tr;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=lr;break;case`submit`:l=ur;break;case`toggle`:case`beforetoggle`:l=mr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Mn(m,p),g!=null&&d.push(Xf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==Tn&&(u=n.relatedTarget||n.fromElement)&&(Rt(u)||u[At]))break a;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Rt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=Zn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=lr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Bt(c),h=l==null?u:Bt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Rt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?E(c,l,Qf):null,c!==null&&$f(s,u,c,d,!1),l!==null&&f!==null&&$f(s,f,l,d,!0)))}a:{if(c=r?Bt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Pr;else if(Or(c)){if(Fr)_=Wr;else{_=Hr;var v=Vr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&bn(r.elementType)&&(_=Pr):_=Ur;if(_&&=_(e,r)){kr(s,_,n,i);break a}v&&v(e,c,r)}switch(v=r?Bt(r):window,e){case`focusin`:(Or(v)||v.contentEditable===`true`)&&(ei=v,ti=r,ni=null);break;case`focusout`:ni=ti=ei=null;break;case`mousedown`:ri=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ri=!1,ii(s,n,i);break;case`selectionchange`:if($r)break;case`keydown`:case`keyup`:ii(s,n,i)}var y;if(gr)b:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break b;case`compositionend`:b=`onCompositionEnd`;break b;case`compositionupdate`:b=`onCompositionUpdate`;break b}b=void 0}else wr?Sr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(yr&&n.locale!==`ko`&&(wr||b!==`onCompositionStart`?b===`onCompositionEnd`&&wr&&(y=zn()):(In=i,Ln=`value`in In?In.value:In.textContent,wr=!0)),v=Zf(r,b),0<v.length&&(b=new nr(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=Cr(n),y!==null&&(b.data=y)))),(y=vr?Tr(e,n):Er(e,n))&&(b=Zf(r,`onBeforeInput`),0<b.length&&(v=new nr(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),zf(s,e,r,n,i)}Wf(s,t)})}function Xf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Zf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Mn(e,n),i!=null&&r.unshift(Xf(e,i,a)),i=Mn(e,t),i!=null&&r.push(Xf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Qf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function $f(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Mn(n,a),l!=null&&o.unshift(Xf(n,l,c))):i||(l=Mn(n,a),l!=null&&o.push(Xf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var ep=/\r\n?/g,tp=/\u0000|\uFFFD/g;function np(e){return(typeof e==`string`?e:``+e).replace(ep,`
`).replace(tp,``)}function rp(e,t){return t=np(t),np(e)===t}function ip(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||gn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&gn(e,``+r);else return;break;case`className`:en(e,`class`,r);break;case`tabIndex`:en(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:en(e,n,r);break;case`style`:yn(e,r,o);return;case`data`:if(t!==`object`){en(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Cn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&ip(e,t,`name`,a.name,a,null),ip(e,t,`formEncType`,a.formEncType,a,null),ip(e,t,`formMethod`,a.formMethod,a,null),ip(e,t,`formTarget`,a.formTarget,a,null)):(ip(e,t,`encType`,a.encType,a,null),ip(e,t,`method`,a.method,a,null),ip(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Cn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=wn);return;case`onScroll`:r!=null&&Y(`scroll`,e);return;case`onScrollEnd`:r!=null&&Y(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Cn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Y(`beforetoggle`,e),Y(`toggle`,e),$t(e,`popover`,r);break;case`xlinkActuate`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:tn(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:tn(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:tn(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:$t(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=xn.get(n)||n,$t(e,n,r);else return}N=!0}function ap(e,t,n,r,a,o){switch(n){case`style`:yn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)gn(e,r);else if(typeof r==`number`||typeof r==`bigint`)gn(e,``+r);else return;break;case`onScroll`:r!=null&&Y(`scroll`,e);return;case`onScrollEnd`:r!=null&&Y(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=wn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:return;case`innerText`:case`textContent`:return;default:if(!Gt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[kt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break a}N=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):$t(e,n,r)}return}N=!0}function op(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Y(`error`,e),Y(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:ip(e,t,o,s,n,null)}}a&&ip(e,t,`srcSet`,n.srcSet,n,null),r&&ip(e,t,`src`,n.src,n,null);return;case`input`:Y(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:ip(e,t,r,d,n,null)}}dn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Y(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:ip(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&pn(e,!!r,n,!0):pn(e,!!r,t,!1);return;case`textarea`:for(s in Y(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:ip(e,t,s,c,n,null)}hn(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:ip(e,t,l,r,n,null)}return;case`dialog`:Y(`beforetoggle`,e),Y(`toggle`,e),Y(`cancel`,e),Y(`close`,e);break;case`iframe`:case`object`:Y(`load`,e);break;case`video`:case`audio`:for(r=0;r<Hf.length;r++)Y(Hf[r],e);break;case`image`:Y(`error`,e),Y(`load`,e);break;case`details`:Y(`toggle`,e);break;case`embed`:case`source`:case`link`:Y(`error`,e),Y(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:ip(e,t,u,r,n,null)}return;default:if(bn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&ap(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&ip(e,t,c,r,n,null))}var sp={};function cp(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||ip(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(N=!0),o=m;break;case`name`:m!==f&&(N=!0),a=m;break;case`checked`:m!==f&&(N=!0),u=m;break;case`defaultChecked`:m!==f&&(N=!0),d=m;break;case`value`:m!==f&&(N=!0),s=m;break;case`defaultValue`:m!==f&&(N=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&ip(e,t,p,m,r,f)}}un(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||ip(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(N=!0),p=o;break;case`defaultValue`:o!==l&&(N=!0),c=o;break;case`multiple`:o!==l&&(N=!0),s=o;default:o!==l&&ip(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?pn(e,!!n,n?[]:``,!1):pn(e,!!n,t,!0)):pn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:ip(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(N=!0),p=a;break;case`defaultValue`:a!==o&&(N=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&ip(e,t,s,a,r,o)}mn(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:ip(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:p!==m&&(N=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:ip(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&ip(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:ip(e,t,u,p,r,m)}return;default:if(bn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&ap(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||ap(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&ip(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||ip(e,t,f,p,r,m)}function lp(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function up(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&lp(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&lp(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var dp=null,fp=null;function pp(e){return e.nodeType===9?e:e.ownerDocument}function mp(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function hp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function gp(e,t,n,r){return n=pp(n).createElement(e),n[Ot]=r,n[kt]=t,op(n,e,t),Ht(n),n}function _p(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var vp=null;function yp(){var e=window.event;return e&&e.type===`popstate`?e!==vp&&(vp=e,!0):(vp=null,!1)}var bp=typeof setTimeout==`function`?setTimeout:void 0,xp=typeof clearTimeout==`function`?clearTimeout:void 0,Sp=typeof Promise==`function`?Promise:void 0,Cp=typeof requestAnimationFrame==`function`?requestAnimationFrame:bp,wp=typeof queueMicrotask==`function`?queueMicrotask:Sp===void 0?bp:function(e){return Sp.resolve(null).then(e).catch(Tp)};function Tp(e){setTimeout(function(){throw e})}function Ep(e){return e===`head`}function Dp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Kh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)xm(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,xm(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Ft]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&xm(e.ownerDocument.body)}n=i}while(n);Kh(t)}function Op(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function kp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ap(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function jp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Mp(e){return jp(e.getBoundingClientRect(),getComputedStyle(e),e)}function Np(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return jp(t,n,e)}function Pp(e){return e.documentElement.clientHeight}function Fp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Ip(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Pp(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=eh(f),u>rh){s.length=o;break}f=new Promise(Fp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Lp(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Lp.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:D({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Lp.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Lp.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Rp(e){return{name:e,group:new Lp(`group`,e),imagePair:new Lp(`image-pair`,e),old:new Lp(`old`,e),new:new Lp(`new`,e)}}function zp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}zp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Wp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Hp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),m(this._fragmentFiber.child,!1,Bp,e,s,r)}this._eventListeners=a}};function Bp(e,t,n,r){return b(e).addEventListener(t,n,r),!1}zp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Wp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Hp(i.optionsOrUseCapture),m(this._fragmentFiber.child,!1,Vp,e,n,i),r.splice(t,1),a!==null&&a()}};function Vp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Hp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Up(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Wp(e,t,n,r){if(e.length===0)return-1;r=Up(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&Up(a.optionsOrUseCapture)===r)return i}return-1}zp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Hp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Hp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},zp.prototype.focus=function(e){m(this._fragmentFiber.child,!0,Gp,e,void 0,void 0)};function Gp(e,t){return e.tag!==6&&(e=b(e),_m(e,t))}zp.prototype.focusLast=function(e){var t=[];m(this._fragmentFiber.child,!0,Kp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Gp(t[n],e);n--);};function Kp(e,t){return t.push(e),!1}zp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=pp(e).activeElement,e!==null&&m(this._fragmentFiber.child,!1,qp,e,void 0,void 0))};function qp(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}zp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,Jp,e,void 0,void 0)};function Jp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}zp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),m(this._fragmentFiber.child,!1,Yp,e,void 0,void 0);for(var n=t=0;n<Xp.length;n++){var r=Xp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Xp[t++]=r}Xp.length=t}};function Yp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Xp=[],Zp=!1;function Qp(e,t,n){Xp.push({fragmentInstance:e,observer:t,instance:n}),Zp||(Zp=!0,vm(function(){Zp=!1;var e=Xp;Xp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}zp.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,$p,e,void 0,void 0),e};function $p(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}zp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},zp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];m(this._fragmentFiber.child,!1,Kp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){a:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break a}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||em(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function em(e,t,n,r,i){var a=Rt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)a:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break a}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;a:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break a}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=E(n,a,T),t===null?t=!1:(m(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=E(r,a,T),t===null?t=!1:(m(t,!0,w,a,r),a=x,S=x=null,t=a!==null)),t):!1}function tm(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}zp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];m(this._fragmentFiber.child,!1,Kp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),tm(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),tm(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function nm(e,t){return e=b(e),rm(e,t),!1}function rm(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function im(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Hp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Xp.length;i++){var a=Xp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Xp[r++]=a)}Xp.length=r,n.observe(e)}),rm(e,t))}function am(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Hp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Qp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function om(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:om(n),Lt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function sm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Ft])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=pm(e.nextSibling),e===null)break}return null}function cm(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=pm(e.nextSibling),e===null))return null;return e}function lm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=pm(e.nextSibling),e===null))return null;return e}function um(e){return e.data===`$?`||e.data===`$~`}function dm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function fm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function pm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var mm=null;function hm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return pm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function gm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function _m(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function vm(e){Cp(function(){Cp(function(t){return e(t)})})}function ym(e,t,n){switch(t=pp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function bm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&ip(e,t,r,null,sp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===wn&&(e.onclick=null),Lt(e)}function xm(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Lt(e)}var Sm=new Map,Cm=new Set;function wm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Tm=M.d;M.d={f:Em,r:Dm,D:Am,C:jm,L:Mm,m:Nm,X:Fm,S:Pm,M:Im};function Em(){var e=Tm.f(),t=Ud();return e||t}function Dm(e){var t=zt(e);t!==null&&t.tag===5&&t.type===`form`?cc(t):Tm.r(e)}var Om=typeof document>`u`?null:document;function km(e,t,n){var r=Om;if(r&&typeof t==`string`&&t){var i=ln(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),Cm.has(i)||(Cm.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),op(t,`link`,e),Ht(t),r.head.appendChild(t)))}}function Am(e){Tm.D(e),km(`dns-prefetch`,e,null)}function jm(e,t){Tm.C(e,t),km(`preconnect`,e,t)}function Mm(e,t,n){Tm.L(e,t,n);var r=Om;if(r&&e&&t){var i=`link[rel="preload"][as="`+ln(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+ln(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+ln(n.imageSizes)+`"]`)):i+=`[href="`+ln(e)+`"]`;var a=i;switch(t){case`style`:a=Rm(e);break;case`script`:a=Hm(e)}if(!(Sm.has(a)||(e=D({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),Sm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(zm(a))||t===`script`&&r.querySelector(Um(a))))){var o=r.createElement(`link`);op(o,`link`,e),t===`style`&&(o[It]=!0,o.onload=o.onerror=function(){Ut(o)}),Ht(o),r.head.appendChild(o)}}}function Nm(e,t){Tm.m(e,t);var n=Om;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+ln(r)+`"][href="`+ln(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Hm(e)}if(!Sm.has(a)&&(e=D({rel:`modulepreload`,href:e},t),Sm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Um(a)))return}r=n.createElement(`link`),op(r,`link`,e),Ht(r),n.head.appendChild(r)}}}function Pm(e,t,n){Tm.S(e,t,n);var r=Om;if(r&&e){var i=Vt(r).hoistableStyles,a=Rm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(zm(a)))s.loading=5;else{e=D({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=Sm.get(a))&&Km(e,n);var c=o=r.createElement(`link`);Ht(c),op(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Gm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Fm(e,t){Tm.X(e,t);var n=Om;if(n&&e){var r=Vt(n).hoistableScripts,i=Hm(e),a=r.get(i);a||(a=n.querySelector(Um(i)),a||(e=D({src:e,async:!0},t),(t=Sm.get(i))&&qm(e,t),a=n.createElement(`script`),Ht(a),op(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Im(e,t){Tm.M(e,t);var n=Om;if(n&&e){var r=Vt(n).hoistableScripts,i=Hm(e),a=r.get(i);a||(a=n.querySelector(Um(i)),a||(e=D({src:e,async:!0,type:`module`},t),(t=Sm.get(i))&&qm(e,t),a=n.createElement(`script`),Ht(a),op(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Lm(e,t,n,r){var a=(a=Oe.current)?wm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Rm(n.href),t=Vt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Rm(n.href);var o=Vt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(zm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=Sm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Sm.set(e,o)),Vm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Hm(n),t=Vt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Rm(e){return`href="`+ln(e)+`"`}function zm(e){return`link[rel="stylesheet"][`+e+`]`}function Bm(e){return D({},e,{"data-precedence":e.precedence,precedence:null})}function Vm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[It]){r.loading=1;return}}else t=e.createElement(`link`),t[It]=!0,t.onload=t.onerror=Ut.bind(null,t),op(t,`link`,n),Ht(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Hm(e){return`[src="`+ln(e)+`"]`}function Um(e){return`script[async]`+e}function Wm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+ln(n.href)+`"]`);if(r)return t.instance=r,Ht(r),r;var a=D({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Ht(r),op(r,`style`,a),Gm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Rm(n.href);var o=e.querySelector(zm(a));if(o)return t.state.loading|=4,t.instance=o,Ht(o),o;r=Bm(n),(a=Sm.get(a))&&Km(r,a),o=(e.ownerDocument||e).createElement(`link`),Ht(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),op(o,`link`,r),t.state.loading|=4,Gm(o,n.precedence,e),t.instance=o;case`script`:return o=Hm(n.src),(a=e.querySelector(Um(o)))?(t.instance=a,Ht(a),a):(r=n,(a=Sm.get(o))&&(r=D({},n),qm(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Ht(a),op(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Gm(r,n.precedence,e));return t.instance}function Gm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Km(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function qm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Jm=null;function Ym(e,t,n){if(Jm===null){var r=new Map,i=Jm=new Map;i.set(n,r)}else i=Jm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Ft]||a[Ot]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Xm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Zm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Qm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function $m(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function eh(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function th(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=eh(t),e.suspenseyImages.push(t)),e=sh.bind(e),t.decode().then(e,e))}function nh(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Rm(r.href),a=t.querySelector(zm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=oh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Ht(a);return}a=t.ownerDocument||t,r=Bm(r),(i=Sm.get(i))&&Km(r,i),a=a.createElement(`link`),Ht(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),op(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=oh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var rh=0;function ih(e,t){return e.stylesheets&&e.count===0&&lh(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&lh(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&rh===0&&(rh=62500*up());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&lh(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>rh?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function ah(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)lh(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function oh(){this.count--,ah(this)}function sh(){this.imgCount--,ah(this)}var ch=null;function lh(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ch=new Map,t.forEach(uh,e),ch=null,oh.call(e))}function uh(e,t){if(!(t.state.loading&4)){var n=ch.get(e);if(n)var r=n.get(null);else{n=new Map,ch.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=oh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var dh={$$typeof:ae,Provider:null,Consumer:null,_currentValue:be,_currentValue2:be,_threadCount:0};function fh(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=_t(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_t(0),this.hiddenUpdates=_t(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function ph(e,t,n,r,i,a,o,s,c,l,u,d){return e=new fh(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Ii(3,null,null,t),e.current=a,a.stateNode=e,t=Ia(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},yo(a),e}function mh(e){return e?(e=Pi,e):Pi}function hh(e,t,n,r,i,a){i=mh(i),r.context===null?r.context=i:r.pendingContext=i,r=xo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=So(e,r,t),n!==null&&(zd(n,e,t),Co(n,e,t))}function gh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function _h(e,t){gh(e,t),(e=e.alternate)&&gh(e,t)}function vh(e){if(e.tag===13||e.tag===31){var t=ji(e,67108864);t!==null&&zd(t,e,67108864),_h(e,67108864)}}function yh(e){if(e.tag===13||e.tag===31){var t=Id();t=Ct(t);var n=ji(e,t);n!==null&&zd(n,e,t),_h(e,t)}}var bh=!0;function xh(e,t,n,r){var i=j.T;j.T=null;var a=M.p;try{M.p=2,Ch(e,t,n,r)}finally{M.p=a,j.T=i}}function Sh(e,t,n,r){var i=j.T;j.T=null;var a=M.p;try{M.p=8,Ch(e,t,n,r)}finally{M.p=a,j.T=i}}function Ch(e,t,n,r){if(bh){var i=wh(r);if(i===null)Yf(e,t,r,Th,n),Ih(e,r);else if(Rh(i,e,t,n,r))r.stopPropagation();else if(Ih(e,r),t&4&&-1<Fh.indexOf(e)){for(;i!==null;){var a=zt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=dt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-it(o);s.entanglements[1]|=c,o&=~c}kf(a),!(B&6)&&(Sd=Ke()+500,Af(0,!1))}}break;case 31:case 13:s=ji(a,2),s!==null&&zd(s,a,2),Ud(),_h(a,2)}if(a=wh(r),a===null&&Yf(e,t,r,Th,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Yf(e,t,r,null,n)}}function wh(e){return e=En(e),Eh(e)}var Th=null;function Eh(e){if(Th=null,e=Rt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Th=e,null}function Dh(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(qe()){case Je:return 2;case Ye:return 8;case Xe:case Ze:return 32;case Qe:return 268435456;default:return 32}default:return 32}}var Oh=!1,kh=null,Ah=null,jh=null,Mh=new Map,Nh=new Map,Ph=[],Fh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Ih(e,t){switch(e){case`focusin`:case`focusout`:kh=null;break;case`dragenter`:case`dragleave`:Ah=null;break;case`mouseover`:case`mouseout`:jh=null;break;case`pointerover`:case`pointerout`:Mh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:Nh.delete(t.pointerId)}}function Lh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=zt(t),t!==null&&vh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Rh(e,t,n,r,i){switch(t){case`focusin`:return kh=Lh(kh,e,t,n,r,i),!0;case`dragenter`:return Ah=Lh(Ah,e,t,n,r,i),!0;case`mouseover`:return jh=Lh(jh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Mh.set(a,Lh(Mh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,Nh.set(a,Lh(Nh.get(a)||null,e,t,n,r,i)),!0}return!1}function zh(e){var t=Rt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,Et(e.priority,function(){yh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,Et(e.priority,function(){yh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Bh(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=wh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Tn=r,n.target.dispatchEvent(r),Tn=null}else return t=zt(n),t!==null&&vh(t),e.blockedOn=n,!1;t.shift()}return!0}function Vh(e,t,n){Bh(e)&&n.delete(t)}function Hh(){Oh=!1,kh!==null&&Bh(kh)&&(kh=null),Ah!==null&&Bh(Ah)&&(Ah=null),jh!==null&&Bh(jh)&&(jh=null),Mh.forEach(Vh),Nh.forEach(Vh)}function Uh(e,n){e.blockedOn===n&&(e.blockedOn=null,Oh||(Oh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Hh)))}var Wh=null;function Gh(e){Wh!==e&&(Wh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Wh===e&&(Wh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Eh(r||n)===null)continue;break}var a=zt(n);a!==null&&(e.splice(t,3),t-=3,oc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Kh(e){function t(t){return Uh(t,e)}kh!==null&&Uh(kh,e),Ah!==null&&Uh(Ah,e),jh!==null&&Uh(jh,e),Mh.forEach(t),Nh.forEach(t);for(var n=0;n<Ph.length;n++){var r=Ph[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ph.length&&(n=Ph[0],n.blockedOn===null);)zh(n),n.blockedOn===null&&Ph.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[kt]||null;if(typeof a==`function`)o||Gh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[kt]||null)s=o.formAction;else if(Eh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Gh(n)}}}function qh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Jh(e){this._internalRoot=e}Yh.prototype.render=Jh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;hh(n,Id(),e,t,null,null)},Yh.prototype.unmount=Jh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;hh(e.current,2,null,e,null,null),Ud(),t[At]=null}};function Yh(e){this._internalRoot=e}Yh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Tt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ph.length&&t!==0&&t<Ph[n].priority;n++);Ph.splice(n,0,e),n===0&&zh(e)}};var Xh=n.version;if(Xh!==`19.3.1`)throw Error(i(527,Xh,`19.3.1`));M.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=u(t),e=e===null?null:f(e),e=e===null?null:e.stateNode,e};var Zh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:j,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Qh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qh.isDisabled&&Qh.supportsFiber)try{tt=Qh.inject(Zh),nt=Qh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=kc,s=Ac,c=jc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ph(e,1,!1,null,null,n,r,null,o,s,c,qh),e[At]=t.current,qf(e),new Jh(t)}})),_=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v=l(d(),1),y=v.useLayoutEffect;function b(e){return e[e.length-1]}function x(e,t){return typeof e==`function`?e(t):e}var S=Object.prototype.hasOwnProperty;function C(e){for(let t in e)if(S.call(e,t))return!0;return!1}var w=()=>Object.create(null),T=(e,t)=>E(e,t,!0);function E(e,t,n,r=0){if(e===t)return e;if(r++>500)return t;let i=Array.isArray(e)&&Array.isArray(t);if(!i&&!(D(e)&&D(t)))return t;let a=Object.keys(e),o=a.length,s=Object.keys(t),c=s.length;if(i?o!==e.length||c!==t.length||o&&b(a)!==`${o-1}`||c&&b(s)!==`${c-1}`:o!==Object.getOwnPropertyNames(e).length||c!==Object.getOwnPropertyNames(t).length||Object.getOwnPropertySymbols(t).length)return t;let l=0,u,d,f;if(i){for(;l<c&&(f=l,d=e[f],u=t[f],u=d===u?d:typeof d==`object`?E(d,u,n,r):u,u===d);l++);if(l===c&&o===c)return e}else{let i=o===c,p=!0;for(;l<c;l++){f=s[l],d=e[f];let o=t[f];u=d===o?d:typeof d==`object`?E(d,o,n,r):o,i&&=u===d&&(a[l]===f||S.call(e,f)),p&&=Object.is(u,o),a[l]=u}if(i)return Object.getOwnPropertySymbols(e).length?t:e;if(p)return t}let p=i?s.fill(0):n?w():{};for(let o=0;o<c;o++)f=i?o:s[o],i?(d=e[f],o>l&&(u=t[f],u=d===u?d:typeof d==`object`?E(d,u,n,r):u),p[f]=o<l?d:u):p[f]=a[o];return p}function D(e){return!e||typeof e!=`object`?!1:(Object.getPrototypeOf(e)?.constructor??Object)===Object}function O(e,t,n,r){if(e===t)return!0;if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return!1;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=t[i];if(a!==o&&!O(a,o,n,r))return!1}return!0}if(D(e)&&D(t)){if(n){for(let i in t)if((r||t[i]!==void 0)&&!O(e[i],t[i],n,r))return!1;return!0}let i=0;if(r)i=Object.keys(e).length;else for(let t in e)e[t]!==void 0&&i++;for(let a in t)if((r||t[a]!==void 0)&&(i--===0||!O(e[a],t[a],n,r)))return!1;return i===0}return!1}var ee=/[\x00-\x1f\x7f"<>`{}]/g;function te(e){return e.replace(ee,e=>`%`+e.charCodeAt(0).toString(16).toUpperCase().padStart(2,`0`))}function ne(e){let t;try{t=decodeURI(e)}catch{t=e.replaceAll(/%[0-9A-F]{2}/gi,e=>{try{return decodeURI(e)}catch{return e}})}return te(t)}var k=[`http:`,`https:`,`mailto:`,`tel:`];function re(e){if(e[0]!==`/`&&e.includes(`:`))return/^[\x00-\x20]*([a-z][a-z\d+.\t\n\r-]*:)/i.exec(e)?.[1]?.replace(/[\t\n\r]/g,``).toLowerCase()}var ie=/^[\x00-\x20]*[\\/][\t\n\r]*[\\/]/;function ae(e,t){if(!e)return!1;if(ie.test(e))return!0;let n=re(e);return n?!t.has(n):!1}function A(e){if(!e)return e;let t=e;if(/[%\\\x00-\x1f\x7f]/.test(e)){let n=/%25|%5C/gi,r=0,i;for(t=``;(i=n.exec(e))!==null;)t+=ne(e.slice(r,i.index))+i[0],r=n.lastIndex;t+=ne(r?e.slice(r):e)}return t}function oe(e){return/[\s\u0080-\uFFFF]/.test(e)?e.replace(/\s|[^\u0000-\u007F]/gu,encodeURIComponent):e}function se(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function ce(){throw Error(`Invariant failed`)}function le(e){return e.replace(/\/{2,}/g,`/`)}function ue(e){return e===`/`?e:e.replace(/^\/+/,``)}function de(e){let t=e.length;return t>1&&e[t-1]===`/`?e.replace(/\/+$/,``):e}function fe(e){return de(ue(e))}function pe(e,t){return e?.endsWith(`/`)&&e!==`/`&&e!==`${t}/`?e.slice(0,-1):e}function me(e,t,n=`never`,r){if(t.includes(`//`)&&(t=le(t)),t.startsWith(`/`))return t.length===1||n===`preserve`?t:n===`always`?t.endsWith(`/`)?t:`${t}/`:t.endsWith(`/`)?t.slice(0,-1):t;let i=t===`.`,a;if(r){a=i?e:e+`\0`+t;let n=r.get(a);if(n)return n}let o;if(i)o=e.split(`/`);else{for(e.includes(`//`)&&(e=le(e)),o=e.split(`/`);o.length>1&&b(o)===``;)o.pop();let n=t.split(`/`);for(let e=0,t=n.length;e<t;e++){let r=n[e];r===``?e?e===t-1&&o.push(r):o=[r]:r===`..`?o.length>1?o.pop():o=[``]:r===`.`||o.push(r)}}o.length>1&&(b(o)===``?n===`never`&&o.pop():n===`always`&&o.push(``));let s=o.join(`/`),c=(i?le(s):s)||`/`;return a&&r&&r.set(a,c),c}function he(e){let t=new Map(e.map(e=>[encodeURIComponent(e),e])),n=new RegExp([...t.keys()].join(`|`).replace(/[.*()]/g,`\\$&`),`g`);return e=>e.replace(n,e=>t.get(e)??e)}function ge(e){return e==null||e===``}function _e(e,t,n){if(typeof t!=`string`)return``+(t??void 0);let r=e===`_splat`;if(r&&(!t||/^[a-zA-Z0-9\-._~!/]*$/.test(t)))return t;let i=encodeURIComponent(t);return r&&(i=i.replaceAll(`%2F`,`/`)),n?n(i):i}function ve(e,t,n,r,i){let a=e.endsWith(`/`)?`/`:``,o=``;for(let e of t){if(typeof e==`string`){o+=e;continue}let[t,s,c,l]=e,u=t===2,d=u&&l!==void 0?l+a:l,f=n[s];if(t!==3||f!=null){if(i&&(i[s]=f,u&&(i[`*`]=f)),u&&ge(f)){if(c===`/`&&!d)continue;f=``}o+=c+_e(s,f,r)+(d||``)}}return o+a||`/`}function ye(e={}){if(e.isNotFound=!0,e.throw)throw e;return e}function j(e){return e?.isNotFound===!0}function M(){try{return sessionStorage}catch{return}}var be=`tsr-scroll-restoration-v1_3`,xe=M();function Se(){try{return JSON.parse(xe?.getItem(`tsr-scroll-restoration-v1_3`)||`{}`)}catch{return{}}}var Ce=Se(),we=`data-scroll-restoration-id`,Te=e=>e.state.__TSR_key||e.href;function Ee(e){let t=e.getAttribute(we);if(t)return`[${we}="${t}"]`;let n=``,r=e,i;for(;i=r.parentNode;){let e=1,t=r;for(;t=t.previousElementSibling;)e++;let a=`${r.localName}:nth-child(${e})`;n=n?`${a} > ${n}`:a,r=i}return n}var De=!1,Oe=`window`;function ke(e){try{return typeof e==`function`?e():document.querySelector(e)}catch{}}function Ae(e){let t=new Set;for(let n of e){if(n===Oe)continue;let e=ke(n);e&&t.add(e)}return t}function je(e,t){let n=t??e.options.scrollRestoration,r=e._scroll;n&&(r.e=!0);let i=e.options.getScrollRestorationKey||Te,a=new Set,o=e=>{let t=Ce[e]||={};for(let e of a)e===document?t[Oe]={scrollX,scrollY}:e.isConnected&&(t[Ee(e)]={scrollX:e.scrollLeft,scrollY:e.scrollTop})};n&&!r.s&&(r.s=!0,De=!1,history.scrollRestoration=`manual`,document.addEventListener(`scroll`,e=>{De||a.add(e.target)},!0),e.subscribe(`onBeforeLoad`,e=>{e.fromLocation&&o(i(e.fromLocation)),a.clear()}),addEventListener(`pagehide`,()=>{history.scrollRestoration=`auto`,o(i(e.stores.resolvedLocation.get()??e.stores.location.get()));try{xe?.setItem(be,JSON.stringify(Ce))}catch{}}),addEventListener(`pageshow`,e=>{e.persisted&&(history.scrollRestoration=`manual`)})),r.r||(r.r=!0,e.subscribe(`onRendered`,t=>{let n=e.options.scrollRestorationBehavior,o=e.options.scrollToTopSelectors,s=r.n,c=r.h,l;if(a.clear(),r.n=!0,r.h=!1,typeof e.options.scrollRestoration==`function`&&!e.options.scrollRestoration({location:e.latestLocation}))return;let u=i(t.toLocation),d=t.fromLocation&&i(t.fromLocation);if(r.e&&d&&d!==u){let e=Ce[d];if(e){let t=Ce[u];for(let n in e){if(n===Oe){if(s)continue}else{let e=ke(n);if(!e||s&&o&&(l??=Ae(o),l.has(e)))continue}t||=Ce[u]={},t[n]??=e[n]}}}De=!0;try{let e=t.toLocation.hash,i=t.toLocation.state.__hashScrollIntoViewOptions??!0,a=!1;if(s){!e&&o&&(l??=Ae(o));let t=e&&i&&c,s=r.e?Ce[u]:void 0;if(s)for(let e in s){let{scrollX:r,scrollY:i}=s[e];if(e===Oe){if(t)continue;scrollTo({top:i,left:r,behavior:n}),a=!0}else{let t=ke(e);t&&(t.scrollLeft=r,t.scrollTop=i,l?.delete(t))}}if(!e){let e={top:0,left:0,behavior:n};if(a||scrollTo(e),l)for(let t of l)t.scrollTo(e)}}!a&&e&&i&&document.getElementById(e)?.scrollIntoView(i)}finally{De=!1}}))}function Me(e,t=String){let n;for(let r in e){let i=e[r];i!==void 0&&(n||=new URLSearchParams).set(r,t(i))}return n?n.toString():``}function Ne(e){return e?e===`false`?!1:e===`true`?!0:e*0==0&&+e+``===e?+e:e:``}function Pe(e){let t=new URLSearchParams(e),n=Object.create(null);for(let[e,r]of t.entries()){let t=n[e];t==null?n[e]=Ne(r):Array.isArray(t)?t.push(Ne(r)):n[e]=[t,Ne(r)]}return n}var Fe=/^(?:\s|["[{\d-]|fa|nu|tr)/,Ie=Re(JSON.parse),Le=ze(JSON.stringify,JSON.parse);function Re(e){let t=e===JSON.parse;return n=>{n[0]===`?`&&(n=n.slice(1));let r=Pe(n);for(let n in r){let i=r[n];if(typeof i==`string`){if(t&&!Fe.test(i))continue;try{r[n]=e(i)}catch{}}}return r}}function ze(e,t){let n=t===JSON.parse;function r(r){if(r&&typeof r==`object`)try{return e(r)}catch{}else if(t&&typeof r==`string`){if(n&&!Fe.test(r))return r;try{return t(r),e(r)}catch{}}return r}return e=>{let t=Me(e,r);return t?`?${t}`:``}}var Be=`__root__`;function Ve(e){e.statusCode=e.statusCode||e.code||307;let t=new Headers(e.headers);e.href&&t.get(`Location`)===null&&t.set(`Location`,e.href);let n=new Response(null,{status:e.statusCode,headers:t});if(n.options=e,e.throw)throw n;return n}function He(e){return e instanceof Response&&!!e.options}function Ue(e){let t=new Map,n,r;return{get(e){let n=t.get(e);if(n)return n.visited=!0,n.value},set(i,a){let o=t.get(i);if(o){o.value=a;return}if(t.size>=e){let e=n?.next().value;for(;!e||e.visited;)e?e.visited=!1:n=t.values(),e=n.next().value;e===r&&(n=void 0),t.delete(e.key)}let s={key:i,value:a,visited:!1};r=s,t.set(i,s)},clear(){t.clear(),n=void 0,r=void 0}}}var We=4,Ge=5;function Ke(e){let t=e.names;if(t)return t;let n=[];for(let t of e)typeof t!=`string`&&n.push(t[1]);return e.names=n}function qe(e,t,n){let r=e.slice(t,n);if(r.charCodeAt(0)===36)return r.length===1?[2,`_splat`,``,void 0]:[1,r.slice(1),``,``];let i=r.indexOf(`{`);if(i>=0){let a=r.indexOf(`}`,i),o=r.charCodeAt(i+1)===45,s=i+(o?3:2);if(a>=0&&r.charCodeAt(s-1)===36&&(!o||s<a)){let c=r.slice(s,a);return[o?3:c?1:2,c||`_splat`,r.slice(0,i),e.slice(t+a+1,c?n:e.length)]}}return r}function Je(e,t,n,r,i,a){let o=n,s=t.fullPath??t.from,c=t.options,l=s.length,u=s.endsWith(`/`)?l-1:l,d=c?.caseSensitive??e,f=c?.params?.parse??c?.parseParams,p,m=a?n-1:0;if(!r||s.includes(`$`)){p=a?.slice()??[];let e=b(p);e&&typeof e!=`string`&&e[0]===2&&(p[p.length-1]=[e[0],e[1],e[2],e[3]===void 0?void 0:e[3]+s.substring(n-(s[n-2]===`/`?2:1),u)],m=l)}for(;o<l;){let e=o,t=s.indexOf(`/`,e),n=t===-1?l:t,a=qe(s,e,n);o=n+1;let c;if(typeof a==`string`){if(!r)continue;let e=a,t;d?t=r.static??=new Map:(e=a.toLowerCase(),t=r.staticInsensitive??=new Map);let n=t.get(e);if(n)c=n;else{let n=Xe(r);c=n,t.set(e,n)}}else{let t=a[0],h=a[2],g=a[3]??``;if(t===2&&(n=l,o=n+1),p&&m<n&&(m<e-1&&p.push(s.slice(m,e-1)),a[2]=`/`+h,t===2&&a[3]!==void 0&&u<l&&(a[3]=g.slice(0,-1)),p.push(a),m=n),!r)continue;let _=d&&!!(h||g);d||(h=h.toLowerCase(),g=g.toLowerCase());let v=t===1?r.dynamic??=[]:t===3?r.optional??=[]:r.wildcard??=[],y=t!==2&&!f&&v.find(e=>!e.parse&&e.caseSensitive===_&&e.prefix===h&&e.suffix===g);if(y)c=y;else{let e=Xe(r,t,_,h,g);c=e,v.push(e),v.length===2&&i?.push(v)}}r=c}p&&m<u&&p.push(s.slice(m,u));let h=p?.slice();if(!r)return h;if(f&&t.children&&!t.isRoot&&t.id&&t.id.charCodeAt(t.id.lastIndexOf(`/`)+1)===95){let e=Xe(r,Ge);(r.pathless??=[]).push(e),r=e}let g=(t.path||!t.children)&&!t.isRoot;if(g&&u<l){let e=Xe(r,We);r.index=e,r=e}return r.parse=f??null,r.priority=c?.params?.priority??0,r.route||(r.data=h,g&&(r.route=t)),[r,o,h]}function Ye(e,t){if(e.parse&&!t.parse)return-1;if(!e.parse&&t.parse)return 1;if(e.parse&&t.parse&&(e.priority||t.priority))return t.priority-e.priority;if(e.prefix&&t.prefix&&e.prefix!==t.prefix){if(e.prefix.startsWith(t.prefix))return-1;if(t.prefix.startsWith(e.prefix))return 1}if(e.suffix&&t.suffix&&e.suffix!==t.suffix){if(e.suffix.endsWith(t.suffix))return-1;if(t.suffix.endsWith(e.suffix))return 1}return e.prefix&&!t.prefix?-1:!e.prefix&&t.prefix?1:e.suffix&&!t.suffix?-1:!e.suffix&&t.suffix?1:e.caseSensitive&&!t.caseSensitive?-1:!e.caseSensitive&&t.caseSensitive?1:0}function Xe(e,t=0,n,r,i){return{kind:t,depth:e?e.depth+1:0,pathless:null,index:null,static:null,staticInsensitive:null,dynamic:null,optional:null,wildcard:null,route:null,data:void 0,parent:e,parse:null,priority:0,caseSensitive:n,prefix:r,suffix:i}}function Ze(e,t){let n=Xe(),r=[];function i(e,t,n,a){let[o,s,c]=Je(!1,e,t,n,r,a);if(e.children)for(let t of e.children)i(t,s,o,c)}for(let t of e)i(t,1,n);for(let e of r)e.sort(Ye);t.masksTree=n,t.flatCache=Ue(1e3)}function Qe(e,t){e||=`/`;let n=t.flatCache.get(e);if(n!==void 0)return n;let r=nt(e,t.masksTree);return t.flatCache.set(e,r),r}function $e(e,t,n,r,i){e||=`/`,r||=`/`;let a=t?`case\0${e}`:e,o=i.singleCache.get(a);return o||(o=Xe(),Je(t,{from:e},1,o),i.singleCache.set(a,o)),nt(r,o,n)}function et(e,t,n=!1){let r=n?e:`nofuzz\0${e}`,i=t.matchCache.get(r);if(i!==void 0)return i;e||=`/`;let a;try{a=nt(e,t.segmentTree,n)}catch(e){if(e instanceof URIError)a=null;else throw e}return a&&(a.branch=it(a.route)),t.matchCache.set(r,a),a}function tt(e,t=!1){let n=Xe(),r=[],i={},a={},o=0;function s(e,n,c,l){if(e.init(o),e.id in i&&ce(),i[e.id]=e,o!==0&&e.path){let t=de(e.fullPath);(!a[t]||e.fullPath.endsWith(`/`))&&(a[t]=e)}o++;let[u,d,f]=Je(t,e,n,c,r,l);if(e._interpolation=f,e.children)for(let t of e.children)s(t,d,u,f)}s(e,1,n);for(let e of r)e.sort(Ye);return{processedTree:{segmentTree:n,singleCache:Ue(1e3),matchCache:Ue(1e3),flatCache:null,masksTree:null},routesById:i,routesByPath:a}}function nt(e,t,n=!1){let r=e.split(`/`),i=ot(e,r,t,n);if(!i)return null;let[a]=rt(e,r,i);return{route:i.node.route,rawParams:a}}function rt(e,t,n){let r=at(n.node),i=n.node.data&&Ke(n.node.data),a=Object.create(null),o=n.extract?.part??0,s=n.extract?.node??0,c=n.extract?.path??0,l=n.extract?.param??0;for(;s<r.length;o++,s++,c++){let u=r[s];if(u.kind===We)break;if(u.kind===Ge){o--,c--;continue}let d=t[o],f=c;if(d&&(c+=d.length),u.kind===1||u.kind===3){let e=i[l++];if(u.kind===3&&n.skipped&1<<s){o--,c=f-1;continue}let t=u.suffix||u.prefix?d.substring(u.prefix.length,d.length-u.suffix.length):d;(t||u.kind===1)&&(a[e]=decodeURIComponent(t))}else if(u.kind===2){let t=u,n=e.substring(f+t.prefix.length,e.length-t.suffix.length),r=decodeURIComponent(n);a[`*`]=r,a._splat=r;break}}return n.rawParams&&Object.assign(a,n.rawParams),[a,{part:o,node:s,path:c,param:l}]}function it(e){let t=[e];for(;e.parentRoute;)e=e.parentRoute,t.push(e);return t.reverse(),t}function at(e){let t=Array(e.depth+1);do t[e.depth]=e,e=e.parent;while(e);return t}function ot(e,t,n,r){if(e===`/`&&n.index)return{node:n.index,skipped:0};let i=!b(t),a=i&&e!==`/`,o=t.length-+!!i,s=[{node:n,index:1,skipped:0,statics:0,dynamics:0,optionals:0}],c=null,l=null;for(;s.length;){let n=s.pop(),{node:i,index:u,skipped:d,statics:f,dynamics:p,optionals:m}=n,{extract:h,rawParams:g}=n;if(i.kind===2&&i.route&&!ut(l,n))continue;if(i.parse){if(!lt(e,t,n))continue;g=n.rawParams,h=n.extract}r&&i.route&&i.kind!==We&&ut(c,n)&&(c=n);let _=u===o;if(_&&(i.route&&(!a||i.kind===We||i.kind===2)&&ut(l,n)&&(l=n),!i.optional&&!i.wildcard&&!i.index&&!i.pathless))continue;let v=_?void 0:t[u],y;if(_&&i.index){let n={node:i.index,index:u,skipped:d,statics:f,dynamics:p,optionals:m,extract:h,rawParams:g},r=!0;if(i.index.parse&&(lt(e,t,n)||(r=!1)),r){if(!p&&!m&&!d&&ct(f,o))return n;ut(l,n)&&(l=n)}}if(i.wildcard)for(let e=i.wildcard.length-1;e>=0;e--){let n=i.wildcard[e],{prefix:r,suffix:a}=n;if(!r||!_&&(n.caseSensitive?v:y??=v.toLowerCase()).startsWith(r)){if(a){if(_)continue;let e=t.slice(u).join(`/`),i=e.slice(-a.length);if((n.caseSensitive?i:i.toLowerCase())!==a||e.length-a.length<r.length)continue}s.push({node:n,index:o,skipped:d,statics:f,dynamics:p,optionals:m,extract:h,rawParams:g})}}if(i.optional){let e=d|1<<i.depth+1;for(let t=i.optional.length-1;t>=0;t--){let n=i.optional[t];s.push({node:n,index:u,skipped:e,statics:f,dynamics:p,optionals:m,extract:h,rawParams:g})}if(!_)for(let e=i.optional.length-1;e>=0;e--){let t=i.optional[e],{prefix:n,suffix:r}=t;if(n||r){let e=t.caseSensitive?v:y??=v.toLowerCase();if(n&&!e.startsWith(n)||r&&e.indexOf(r,e.length-r.length)<n.length)continue}s.push({node:t,index:u+1,skipped:d,statics:f,dynamics:p,optionals:m+st(o,u),extract:h,rawParams:g})}}if(!_&&i.dynamic&&v)for(let e=i.dynamic.length-1;e>=0;e--){let t=i.dynamic[e],{prefix:n,suffix:r}=t;if(n||r){let e=t.caseSensitive?v:y??=v.toLowerCase();if(n&&!e.startsWith(n)||r&&e.indexOf(r,e.length-r.length)<n.length)continue}s.push({node:t,index:u+1,skipped:d,statics:f,dynamics:p+st(o,u),optionals:m,extract:h,rawParams:g})}if(!_&&i.staticInsensitive){let e=i.staticInsensitive.get(y??=v.toLowerCase());e&&s.push({node:e,index:u+1,skipped:d,statics:f+st(o,u),dynamics:p,optionals:m,extract:h,rawParams:g})}if(!_&&i.static){let e=i.static.get(v);e&&s.push({node:e,index:u+1,skipped:d,statics:f+st(o,u),dynamics:p,optionals:m,extract:h,rawParams:g})}if(i.pathless)for(let e=i.pathless.length-1;e>=0;e--){let t=i.pathless[e];s.push({node:t,index:u,skipped:d,statics:f,dynamics:p,optionals:m,extract:h,rawParams:g})}}if(l)return l;if(r&&c){let n=c.index;for(let e=0;e<c.index;e++)n+=t[e].length;let r=n===e.length?`/`:e.slice(n);return c.rawParams??=Object.create(null),c.rawParams[`**`]=decodeURIComponent(r),c}return null}function st(e,t){return 2**(e-t-1)}function ct(e,t){return e===2**(t-1)-1}function lt(e,t,n){let r,i;try{[r,i]=rt(e,t,n)}catch{return null}if(n.rawParams=r,n.extract=i,!n.node.parse)return!0;try{if(n.node.parse(r)===!1)return null}catch{}return!0}function ut(e,t){return!e||t.statics>e.statics||t.statics===e.statics&&(t.dynamics>e.dynamics||t.dynamics===e.dynamics&&(t.optionals>e.optionals||t.optionals===e.optionals&&((t.node.kind===We)>(e.node.kind===We)||t.node.kind===We==(e.node.kind===We)&&t.node.depth>e.node.depth)))}function dt(e,t,n){let r=fe(e),i=`/${r}`,a=t?i:i.toLowerCase(),o=`${a}/`,s={input:({url:e})=>{let n=t?e.pathname:e.pathname.toLowerCase();return n===a?e.pathname=`/`:n.startsWith(o)&&(e.pathname=e.pathname.slice(i.length)),e},output:({url:e})=>(e.pathname=le(`/${r}${e.pathname}`),e)};return n?{input:({url:e})=>ft(n,s.input({url:e})),output:({url:e})=>s.output({url:pt(n,e)})}:s}function ft(e,t){let n=e?.input?.({url:t});if(n){if(typeof n==`string`)return new URL(n);if(n instanceof URL)return n}return t}function pt(e,t){let n=e?.output?.({url:t});if(n){if(typeof n==`string`)return new URL(n);if(n instanceof URL)return n}return t}function mt(e,t){let{createMutableStore:n,createReadonlyStore:r,batch:i}=t,a=new Map,o=n(`idle`),s=n(e),c=n(void 0),l=n([]),u=r(()=>l.get().map(e=>a.get(e).get())),d=r(()=>({status:o.get(),isLoading:o.get()===`pending`,matches:u.get(),location:s.get(),resolvedLocation:c.get()}));function f(e){let t=a.get(e);return t||(t=n(void 0),a.set(e,t)),t}let p={status:o,location:s,resolvedLocation:c,ids:l,matches:u,byRoute:a,__store:d,getMatchStore:f,setMatches:m};function m(e){let t=l.get(),n=e.map(e=>e.routeId);i(()=>{se(t,n)||l.set(n);for(let e of t)n.includes(e)||a.get(e).set(()=>void 0);for(let t of e){let e=f(t.routeId);e.get()!==t&&e.set(t)}})}return p}var ht=`__TSR_index`,gt=`popstate`,_t=`beforeunload`,vt=/^[\x00-\x20]*(?:[\\/][\t\n\r]*){2,}/;function yt(e){let t=vt.exec(e);return t?`/`+e.slice(t[0].length):e}function bt(e){return/[\x00-\x1f\x7f]/.test(e)&&(e=e.replace(/[\x00-\x1f\x7f]/g,e=>`	
\r`.includes(e)?``:encodeURIComponent(e))),yt(e)}function xt(e){let t=e.getLocation(),n=new Set,r=r=>{t=e.getLocation(),n.forEach(e=>e({location:t,action:r}))},i=n=>{e.notifyOnIndexChange??!0?r(n):t=e.getLocation()},a=async n=>{let r=n.navigateOpts?.ignoreBlocker?void 0:e.getBlockers?.();if(typeof document<`u`&&r?.length&&(n.type===`PUSH`||n.type===`REPLACE`))for(let i of r){let r=wt(n.path,n.state);if(await i.blockerFn({currentLocation:t,nextLocation:r,action:n.type})){e.onBlocked?.();return}}n.task()};return{get location(){return t},get length(){return e.getLength()},subscribers:n,subscribe:e=>(n.add(e),()=>{n.delete(e)}),push:(n,i,o)=>{let s=t.state[ht];i=St(s+1,i),a({task:()=>{e.pushState(n,i),r({type:`PUSH`})},navigateOpts:o,type:`PUSH`,path:n,state:i})},replace:(n,i,o)=>{let s=t.state[ht];i=St(s,i),a({task:()=>{e.replaceState(n,i),r({type:`REPLACE`})},navigateOpts:o,type:`REPLACE`,path:n,state:i})},go:(t,n)=>{a({task:()=>{e.go(t,n?.ignoreBlocker??!1),i({type:`GO`,index:t})},navigateOpts:n,type:`GO`})},back:t=>{a({task:()=>{e.back(t?.ignoreBlocker??!1),i({type:`BACK`})},navigateOpts:t,type:`BACK`})},forward:t=>{a({task:()=>{e.forward(t?.ignoreBlocker??!1),i({type:`FORWARD`})},navigateOpts:t,type:`FORWARD`})},canGoBack:()=>t.state[ht]!==0,createHref:t=>e.createHref(t),block:t=>{if(!e.setBlockers)return()=>{};let n=e.getBlockers?.()??[];return e.setBlockers([...n,t]),()=>{let n=e.getBlockers?.()??[];e.setBlockers?.(n.filter(e=>e!==t))}},flush:()=>e.flush?.(),destroy:()=>e.destroy?.(),notify:r,_getBlockers:()=>e.getBlockers?.()??[]}}function St(e,t){let n=Tt();return{...t,key:n,__TSR_key:n,[ht]:e}}function Ct(e){let t=e?.window??(typeof document<`u`?window:void 0),n=t.history.pushState,r=t.history.replaceState,i=[],a=()=>i,o=e=>i=e,s=t=>bt(e?.createHref?e.createHref(t):t),c=e?.parseLocation??(()=>wt(`${t.location.pathname}${t.location.search}${t.location.hash}`,t.history.state));if(!t.history.state?.__TSR_key&&!t.history.state?.key){let e=Tt();t.history.replaceState({[ht]:0,key:e,__TSR_key:e},``)}let l=c(),u,d=!1,f=!1,p=!1,m=!1,h=()=>l,g,_=()=>{g&&(S._ignoreSubscribers=!0,(g[2]?t.history.pushState:t.history.replaceState)(g[1],``,g[0]),S._ignoreSubscribers=!1,g=void 0,u=void 0)},v=(t,n,r)=>{let i=e?.createHref?s(n):void 0,a=!!g;a||(u=l),l=wt(n,r),g=[i??l.href,r,g?.[2]||t],a||queueMicrotask(()=>_())},y=e=>{l=c(),S.notify({type:e})},b=async()=>{if(m=!1,f){f=!1;return}let e=c(),n=e.state[ht]-l.state[ht],r=n===1,i=n===-1,o=!r&&!i||d;d=!1;let s=o?`GO`:i?`BACK`:`FORWARD`,u=o?{type:`GO`,index:n}:{type:i?`BACK`:`FORWARD`};if(p)p=!1;else{let r=a();if(typeof document<`u`&&r.length){for(let i of r)if(await i.blockerFn({currentLocation:l,nextLocation:e,action:s})){f=!0,t.history.go(-n),S.notify(u);return}}}l=c(),S.notify(u)},x=e=>{if(m){m=!1;return}let t=!1,n=a();if(typeof document<`u`&&n.length)for(let e of n){let n=e.enableBeforeUnload??!0;if(n===!0||typeof n==`function`&&n()===!0){t=!0;break}}if(t)return e.preventDefault(),e.returnValue=``},S=xt({getLocation:h,getLength:()=>t.history.length,pushState:(e,t)=>v(!0,e,t),replaceState:(e,t)=>v(!1,e,t),back:e=>(e&&(p=!0,m=!0),t.history.back()),forward:e=>{e&&(p=!0,m=!0),t.history.forward()},go:(e,n)=>{d=!0,n&&(p=!0,m=!0),t.history.go(e)},createHref:s,flush:_,destroy:()=>{t.history.pushState=n,t.history.replaceState=r,t.removeEventListener(_t,x,{capture:!0}),t.removeEventListener(gt,b)},onBlocked:()=>{u&&l!==u&&(l=u)},getBlockers:a,setBlockers:o,notifyOnIndexChange:!1});return S._ignoreNextBeforeUnload=e=>{m=!1;try{e=new URL(e,t.document.baseURI).href,m=/^https?:/.test(e)&&(!e.includes(`#`)||e.split(`#`)[0]!==t.location.href.split(`#`)[0])}catch{}},t.addEventListener(_t,x,{capture:!0}),t.addEventListener(gt,b),t.history.pushState=function(...e){let r=n.apply(t.history,e);return S._ignoreSubscribers||y(`PUSH`),r},t.history.replaceState=function(...e){let n=r.apply(t.history,e);return S._ignoreSubscribers||y(`REPLACE`),n},S}function wt(e,t){let n=bt(e),r=n.indexOf(`#`),i=n.indexOf(`?`);if(!t){let e=Tt();t={[ht]:0,key:e,__TSR_key:e}}return{href:n,pathname:n.slice(0,r>-1?i>-1?Math.min(r,i):r:i>-1?i:n.length),hash:r>-1?n.slice(r):``,search:i>-1?n.slice(i,r===-1?void 0:r):``,state:t}}function Tt(){return(Math.random()+1).toString(36).slice(7)}function Et(e,t){return e.protocol!==`http:`&&e.protocol!==`https:`||e.origin!==t||!!e.username||!!e.password}function Dt(e){return e.pathname+e.search+e.hash}function Ot(e){return e.options.loader||e.options.beforeLoad||e.lazyFn||e.options.component?.preload||e.options.pendingComponent?.preload}function kt(e,t){return{fromLocation:t,toLocation:e,pathChanged:t?.pathname!==e.pathname,hrefChanged:t?.href!==e.href,hashChanged:t?.hash!==e.hash}}function At({key:e,__TSR_key:t,__TSR_index:n,__hashScrollIntoViewOptions:r,...i}){return i}function jt(e){return e.findIndex(e=>e.status===`error`||e.status===`notFound`||e._notFound)+1}function Mt(e,t,n,r,i,a){r&&(t=t.slice(0,r)),i&&(n=n.slice(0,i));for(let r of t){if(a&&e._tx!==a)return;n.some(e=>e.routeId===r.routeId)||e.routesById[r.routeId].options.onLeave?.(r)}for(let r of n){if(a&&e._tx!==a)return;e.routesById[r.routeId].options[t.some(e=>e.routeId===r.routeId)?`onStay`:`onEnter`]?.(r)}}var Nt=class{constructor(e,t){this.tempLocationKey=`${Math.round(Math.random()*1e7)}`,this._scroll={n:!0},this.subscribers=new Set,this._cache=new Map,this._committed=[],this.startTransition=async e=>(e(),!1),this.update=e=>{let t=this.options;this.options={...t,...e},this.isServer=this.options.isServer??!1??typeof document>`u`,this.staticLocations=new WeakMap,this.protocolAllowlist=new Set(this.options.protocolAllowlist),(!this.history||this.options.history&&this.options.history!==this.history)&&(this.history=this.options.history?this.options.history:Ct()),this.origin=this.options.origin,this.origin||=window?.origin&&window.origin!==`null`?window.origin:`http://localhost`;let n=this.options.basepath??`/`,r=this.options.rewrite,i=this.basepath!==n||t?.rewrite!==r||t?.caseSensitive!==this.options.caseSensitive;if(i&&(this.basepath=n,this.rewrite=n!==`/`&&fe(n)?dt(n,this.options.caseSensitive,r):r),this.history&&this.updateLatestLocation(),this.options.routeTree!==this.routeTree){this.routeTree=this.options.routeTree;let e;e=this.buildRouteTree(),this.setRoutes(e)}if(this.stores)i&&this.stores.location.set(this.latestLocation);else if(this.latestLocation){let e=this.getStoreConfig(this);this.batch=e.batch,this.stores=mt(this.latestLocation,e),je(this)}},this.updateLatestLocation=()=>{this.latestLocation=this.parseLocation(this.history.location,this.latestLocation)},this.buildRouteTree=()=>{let e=tt(this.routeTree,this.options.caseSensitive);return this.options.routeMasks&&Ze(this.options.routeMasks,e.processedTree),{...e,resolvePathCache:Ue(1e3)}},this.subscribe=(e,t)=>{let n={eventType:e,fn:t};return this.subscribers.add(n),()=>{this.subscribers.delete(n)}},this.emit=e=>{for(let t of this.subscribers)if(t.eventType===e.type)try{t.fn(e)}catch(e){console.error(e)}},this.parseLocation=(e,t)=>{let n=({pathname:e,search:n,hash:r,href:i},a)=>{if(!this.rewrite&&!/[ \x00-\x1f\x7f\u0080-\uffff]/.test(e)){let i=this.options.parseSearch(n),o=this.options.stringifySearch(i);return{href:e+o+r,publicHref:e+o+r,pathname:A(e),external:!1,searchStr:o,search:T(t?.search,i),hash:A(r.slice(1)),state:E(t?.state,a)}}let o=ft(this.rewrite,new URL(i,this.origin)),s=this.options.parseSearch(o.search),c=this.options.stringifySearch(s);return o.search=c,{href:o.href.replace(o.origin,``),publicHref:i,pathname:A(yt(o.pathname)),external:!!this.rewrite&&Et(o,this.origin),searchStr:c,search:T(t?.search,s),hash:A(o.hash.slice(1)),state:E(t?.state,a)}},r=n(e,e.state),{__tempLocation:i,__tempKey:a}=r.state;if(i&&(!a||a===this.tempLocationKey)){let e=n(i,{...i.state,__tempLocation:void 0,key:r.state.key,__TSR_key:r.state.__TSR_key});return e.maskedLocation=r,e}return r},this.matchRoutes=(e,t,n)=>typeof e==`string`?this.matchRoutesInternal({pathname:e,search:t},n):this.matchRoutesInternal(e,t),this.getMatchedRoutes=e=>{let t=Object.create(null),n=et(de(e),this.processedTree,!0);return n&&Object.assign(t,n.rawParams),[n?.branch||[this.routesById.__root__],t,n?.route]},this.buildLocation=e=>{{let t=this.staticLocations.get(e);if(t)return t}let t=!1,n=(n={})=>{if(n.href){let e=wt(n.href,{});n={...n,to:ft(this.rewrite,new URL(e.pathname,this.origin)).pathname,search:this.options.parseSearch(e.search),hash:e.hash.slice(1)}}let r=e._fromLocation||this._pendingLocation||this.latestLocation,i,a=()=>(t=!0,r),o=()=>i??=this.matchRoutesLightweight(a()),s=n.to?`${n.to}`:`.`,c=me(s[0]===`/`?``:n.unsafeRelative===`path`?a().pathname:n.from??o()[1],s,this.options.trailingSlash,this.resolvePathCache),l=this.routesByPath[de(c)],u=c.includes(`$`),d;if(l)d=l._branch??=it(l);else if(u)d=[];else{let[e,t,n]=this.getMatchedRoutes(c);d=e,this.options.notFoundRoute&&(!n||n.path!==`/`&&t[`**`])&&(d=[...d,this.options.notFoundRoute])}let f=u?l?._interpolation??Je(!1,{fullPath:c},0):void 0,p;for(let e of d){let t=e.options.params?.stringify??e.options.stringifyParams;if(t){let e=o()[3];if(p??=Rt(n.params,e),!C(p))break;p===e&&(p=Object.assign(w(),p));try{Object.assign(p,t(p))}catch{}}}p??=Rt(n.params,zt(n.params,f)?o()[3]:Bt);let m=e.leaveParams?c:yt(A(f?ve(c,f,p,this.pathParamsDecoder):c)),h=Vt(d,e._includeValidateSearch),g=()=>{let t=o()[2];if(e._includeValidateSearch&&this.options.search?.strict){let e={};d.forEach(n=>{if(n.options.validateSearch)try{Object.assign(e,Lt(n.options.validateSearch,{...e,...t}))}catch{}}),t=e}return t},_=h.length?Ht(h,g(),n):n.search===!0?g():typeof n.search==`function`?n.search(g()):n.search||Bt,v=this.options.stringifySearch(_),y=n.hash===!0?a().hash:typeof n.hash==`function`?n.hash(a().hash):n.hash||void 0,b=y?`#${y}`:``,x=n.state?n.state===!0?a().state:typeof n.state==`function`?n.state(a().state):n.state:Bt,S=`${m}${v}${b}`,T,E,D=!1;if(this.rewrite){let e=new URL(S,this.origin),t=e.origin,n=pt(this.rewrite,e);T=Dt(e),Et(n,t)?(E=n.href,D=!0):E=yt(Dt(n))}else T=oe(S),E=T;return{publicHref:E,href:T,pathname:m,search:_,searchStr:v,state:x,hash:y??``,external:D,unmaskOnReload:n.unmaskOnReload}},r=n(e);if(e.mask)r.maskedLocation=n({from:e.from,...e.mask});else if(this.options.routeMasks){let t=Qe(r.pathname,this.processedTree);if(t){let i=Object.assign(w(),t.rawParams),{from:a,params:o,...s}=t.route,c=Rt(o,i);r.maskedLocation=n({from:e.from,...s,params:c})}}return!t&&e._fromLocation&&this.staticLocations.set(e,r),r},this.commitLocation=async({viewTransition:e,ignoreBlocker:t,...n})=>{let r=n.maskedLocation??n;if(r.external)return Pt(this,r.publicHref,{replace:n.replace,ignoreBlocker:t});let i,a=de(this.latestLocation.href)===de(n.href)&&O(At(n.state),At(this.latestLocation.state)),o=this._commitPromise,s,c=new Promise(e=>{s=e});if(c.resolve=()=>{s(),o?.resolve()},this._commitPromise=c,a)this.load();else{let{maskedLocation:r,hashScrollIntoView:a,...o}=n;r&&(o={...r,state:{...r.state,__tempKey:void 0,__tempLocation:{...o,search:o.searchStr,state:{...o.state,__tempKey:void 0,__tempLocation:void 0,__TSR_key:void 0,key:void 0}}}},(o.unmaskOnReload??this.options.unmaskOnReload??!1)&&(o.state.__tempKey=this.tempLocationKey)),o.state={...o.state,__hashScrollIntoViewOptions:a??this.options.defaultHashScrollIntoView??!0},this.shouldViewTransition=e,i=n.replace?`REPLACE`:`PUSH`,this.history[i===`REPLACE`?`replace`:`push`](o.publicHref,o.state,{ignoreBlocker:t}),this.history.subscribers.size||this.load({action:{type:i}})}return this._scroll.n=n.resetScroll??!0,this._commitPromise},this.buildAndCommitLocation=({replace:e,resetScroll:t,hashScrollIntoView:n,viewTransition:r,ignoreBlocker:i,...a}={})=>{let o=this.buildLocation({...a,_includeValidateSearch:!0});this._pendingLocation=o;let s=this.commitLocation({...o,viewTransition:r,replace:e,resetScroll:t,hashScrollIntoView:n,ignoreBlocker:i});return queueMicrotask(()=>{this._pendingLocation===o&&(this._pendingLocation=void 0)}),s},this.navigate=async({to:e,reloadDocument:t,href:n,publicHref:r,...i})=>{let a=n?re(n):void 0;if(a||t){if(e!==void 0||!n){let t=this.buildLocation({to:e,...i}),a=t.maskedLocation??t;n??=a.publicHref,r??=a.publicHref}let t=!a&&r?r:n;return Pt(this,t,i)}return this.buildAndCommitLocation({...i,href:n,to:e,_isNavigate:!0})},this.load=async e=>{this.updateLatestLocation(),e?.action&&(this._scroll.h=e.action.type===`PUSH`||e.action.type===`REPLACE`),await Fn(this,e)},this.startViewTransition=e=>{let t=this.shouldViewTransition??this.options.defaultViewTransition;if(this.shouldViewTransition=void 0,t&&typeof document.startViewTransition==`function`){let n;if(typeof t==`object`&&window.CSS?.supports?.(`selector(:active-view-transition-type(a))`)){let r=this.latestLocation,i=this.stores.resolvedLocation.get(),a=typeof t.types==`function`?t.types(kt(r,i)):t.types;if(a===!1)return e();n={update:e,types:a}}else n=e;return document.startViewTransition(n).updateCallbackDone}return e()},this.invalidate=e=>{let t=this._committed,n=e?.filter,r=this._preloads,i=new Set,a=e=>{(!n||n(e))&&i.add(e.id)};t.forEach(a),this._cache.forEach(a),r?.forEach(e=>e.forEach(a)),this._tx?.[3].forEach(a);let o=[];for(let[e,t]of r??[])t.some(e=>i.has(e.id))&&(r.delete(e),o.push(e));let s=t=>{if(i.has(t.id)){let n=this.routesById[t.routeId],r={...t,invalid:!0,...(e?.forcePending||t.status===`error`||t.status===`notFound`)&&Ot(n)?{status:`pending`,error:void 0}:void 0};return t._flight=void 0,r}return t};this._committed=t.map(s);for(let[t,n]of this._cache)i.has(t)&&(n.invalid=!0,e?.forcePending&&(n.status=`pending`));for(let e of i){let t=this._flights?.get(e);this._flights?.delete(e),t&&!t[2]&&o.push(t[1])}for(let e of o)e.abort();return this.shouldViewTransition=!1,this.load({sync:e?.sync})},this.resolveRedirect=e=>{let t=e.options,n=e.headers.get(`Location`)||t.href;if(!n){let e=this.buildLocation(t);n=(e.maskedLocation??e).publicHref||`/`}let r;if(ie.test(n)||(r=re(n))&&!this.protocolAllowlist.has(r))throw Error(`Redirect blocked: unsafe protocol`);if(r===`http:`||r===`https:`){let e=new URL(n);e.pathname.startsWith(`//`)?n=e.href:Et(e,this.origin)||(n=Dt(e),r=void 0)}return r&&(t.reloadDocument=!0),t.href=n,e.headers.set(`Location`,n),e},this.clearCache=e=>{let t=this._cache,n=this._preloads,r=e?.filter,i=[],a=[];for(let[e,n]of t)(!r||r(n))&&(a.push(e),i.push(n));let o=[];for(let[e,t]of n??[])(!r||t.some(r))&&(o.push(e),i.push(...t));for(let e of a)t.delete(e);for(let e of o)n.delete(e);for(let e of i){let t=e._flight;e._flight=void 0,t&&!--t[2]&&(this._flights?.get(e.id)===t&&this._flights.delete(e.id),o.push(t[1]))}for(let e of o)e.abort()},this.loadRouteChunk=qt,this.preloadRoute=e=>In(this,e),this.matchRoute=(e,t)=>{let n={...e,to:e.to?me(e.from||``,e.to,this.options.trailingSlash,this.resolvePathCache):void 0,params:e.params||{},leaveParams:!0},r=this.buildLocation(n),i=this.stores.status.get()===`pending`;if(t?.pending&&!i)return!1;let a=t?.pending??!i?this.latestLocation:this.stores.resolvedLocation.get()||this.stores.location.get(),o=$e(r.pathname,t?.caseSensitive??!1,t?.fuzzy??!1,a.pathname,this.processedTree);return!o||e.params&&!O(o.rawParams,e.params,!0)?!1:t?.includeSearch??!0?O(a.search,r.search,!0)?o.rawParams:!1:o.rawParams},this.getStoreConfig=t,e.pathParamsAllowedCharacters?.length&&(this.pathParamsDecoder=he(e.pathParamsAllowedCharacters)),this.update({defaultPreloadDelay:50,defaultPendingMs:1e3,defaultPendingMinMs:500,context:void 0,...e,caseSensitive:e.caseSensitive??!1,notFoundMode:e.notFoundMode??`fuzzy`,stringifySearch:e.stringifySearch??Le,parseSearch:e.parseSearch??Ie,protocolAllowlist:e.protocolAllowlist??k}),self.__TSR_ROUTER__=this}isShell(){return!!this.options.isShell}get state(){return this.stores.__store.get()}setRoutes(e){Object.assign(this,e),this.lightweightCache=new WeakMap,this.staticLocations=new WeakMap;let t=this.options.notFoundRoute;t&&(t.init(99999999999),this.routesById[t.id]!==t&&(t._interpolation=Je(!1,t,0)),this.routesById[t.id]=t)}matchRoutesInternal(e,t){let[n,r,i]=this.getMatchedRoutes(e.pathname),a=n,o=!1;(i?i.path!==`/`&&r[`**`]:de(e.pathname))&&(this.options.notFoundRoute?a=[...a,this.options.notFoundRoute]:o=!0);let s=o?Ut(this.options.notFoundMode,a):void 0,c=Array(a.length),l=this._committed,u=(e,t)=>{let n=l[t];return n?.routeId===e.id?n:e===this.options.notFoundRoute?l.find(t=>t.routeId===e.id):void 0},d;for(let n=0;n<a.length;n++){let i=a[n],o=c[n-1],l,f,p;{let n=o?.search??e.search,r=o?._strictSearch??void 0;try{let e=Lt(i.options.validateSearch,{...n})??void 0;l={...n,...e},f={...r,...e}}catch(e){let r=e;if(e instanceof Ft||(r=new Ft(e.message,{cause:e})),t?.throwOnError)throw r;l=n,f={},p=r}}let m=``,h=``;try{m=i.options.loaderDeps?.({search:l})??``,h=m&&JSON.stringify(m)||``}catch(e){if(t?.throwOnError)throw e;p??=e}let g=w(),_=i._interpolation?ve(i.fullPath,i._interpolation,r,this.pathParamsDecoder,g):i.fullPath,v=i.id+_+h,y=u(i,n),b=this._cache.get(v)??(y?.id===v?y:void 0);d=b?._strictParams??Object.assign(g,d);let x;if(!b)try{Wt(i,d)}catch(e){if(x=j(e)||He(e)?e:new It(e.message,{cause:e}),t?.throwOnError)throw x}let S=y?`stay`:`enter`,C;if(b)C={...b,cause:S,search:T(y?y.search:b.search,l),_strictSearch:f,searchError:p};else{let e=Ot(i)?`pending`:`success`;C={id:v,ssr:i.options.ssr,index:n,routeId:i.id,params:y?.params??d,_strictParams:d,pathname:_,updatedAt:Date.now(),search:y?T(y.search,l):l,_strictSearch:f,searchError:p,status:e,isFetching:!1,error:void 0,paramsError:x,context:{},abortController:t?._controller??new AbortController,cause:S,loaderDeps:y?E(y.loaderDeps,m):m,invalid:!1,preload:!1,staticData:i.options.staticData||{},fullPath:i.fullPath}}let D=s===i.id;C._notFound&&!D&&(C.error=void 0),C._notFound=D,c[n]=C}for(let e=0;e<c.length;e++){let n=c[e];n.params=n.cause===`stay`?T(n.params,d):d,t?._controller&&(n.context={})}return c}matchRoutesLightweight(e){let t=b(this.stores.ids.get()),n=t?this.stores.byRoute.get(t).get():void 0,r=n?.id,i=this.lightweightCache.get(e);if(i&&i[0]===r)return i[1];let[a,o]=this.getMatchedRoutes(e.pathname),s=b(a),c={...e.search};for(let e of a)try{Object.assign(c,Lt(e.options.validateSearch,c))}catch{}let l=n&&n.routeId===s.id&&n.pathname===e.pathname,u;if(l)u=n.params;else{let e=o;for(let t of a)try{Wt(t,e)}catch{}u=e}let d=[a,s.fullPath,c,u];return this.lightweightCache.set(e,[r,d]),d}};async function Pt(e,t,{replace:n,ignoreBlocker:r}){if(!ae(t,e.protocolAllowlist)){if(!r){let t=e.history._getBlockers();for(let r of t)if(r?.blockerFn&&await r.blockerFn({currentLocation:e.history.location,nextLocation:e.history.location,action:n?`REPLACE`:`PUSH`}))return}e.history._ignoreNextBeforeUnload?.(t),n?window.location.replace(t):window.location.href=t}}var Ft=class extends Error{},It=class extends Error{};function Lt(e,t){if(e==null)return{};if(`~standard`in e){let n=e[`~standard`].validate(t);if(n instanceof Promise)throw new Ft(`Async validation not supported`);if(n.issues)throw new Ft(JSON.stringify(n.issues,void 0,2),{cause:n});return n.value}return`parse`in e?e.parse(t):typeof e==`function`?e(t):{}}function Rt(e,t){if(e===void 0||e===!0)return t;let n=Object.create(null);return e===!1||e===null?n:typeof e==`function`?(Object.assign(n,t),Object.assign(n,e(n))):Object.assign(n,t,e)}function zt(e,t){return typeof e==`function`?!0:!t||e===!1||e===null?!1:e===void 0||e===!0||t.some(t=>typeof t!=`string`&&!S.call(e,t[1]))}var Bt=Object.freeze({});function Vt(e,t){let n=[];for(let r=0;r<e.length;r++){let i=e[r].options;`search`in i?i.search?.middlewares&&n.push(...i.search.middlewares):(i.preSearchFilters||i.postSearchFilters)&&n.push(({search:e,next:t})=>{let n=t(i.preSearchFilters?i.preSearchFilters.reduce((e,t)=>t(e),e):e);return i.postSearchFilters?i.postSearchFilters.reduce((e,t)=>t(e),n):n});let a=i.validateSearch;t&&a&&n.push(({search:e,next:t,meta:n})=>{let r=t(e);try{let e=Lt(a,r);if(n&&e)for(let t in e)t in r||(n.defaulted||=new Map).set(t,e[t]);return{...r,...e}}catch{}return r})}return n}function Ht(e,t,n){let r=(t,i,a)=>{if(t>=e.length){if(!n.search)return{};if(n.search===!0)return i;let e=x(n.search,i);return a&&(a.explicit=e),e}return e[t]({search:i,next:(e,n)=>{if(n){let n=a||{};return{search:r(t+1,e,n),meta:n}}return r(t+1,e,a)},meta:a})};return r(0,t)}function Ut(e,t){if(e!==`root`){let e;for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.options.notFoundComponent)return r.id;e||=r.children&&r.id}if(e)return e}return Be}function Wt(e,t){let n=e.options.params?.parse??e.options.parseParams;n&&Object.assign(t,n(t))}function Gt(e,t){return e.options[t]?.preload?.()}function Kt(e,t){let n=Gt(e,`component`),r=Gt(e,`pendingComponent`);return t&&(r?r=r.then(t):t()),n&&r?Promise.all([n,r]).then(()=>{}):n??r}function qt(e,t,n){let r=()=>t===!1?void 0:t?Gt(e,t):Kt(e,n),i=e._lazy;if(i)return i===!0?r():i.then(r);if(!e.lazyFn)return r();let a=e.lazyFn().then(t=>{{let{id:n,...r}=t.options;Object.assign(e.options,r),e._lazy=!0}},t=>{throw e._lazy=void 0,t});return e._lazy=a,a.then(r)}function Jt(e){let t=e.findIndex(e=>e.status!==`success`||e._notFound)+1;return t&&t<e.length?e.slice(0,t):e}function Yt(e,t,n){let r=e._tx;return t&&r?.[2]===n&&!r[3].some(e=>e.routeId===t)}var Xt=0,Zt=1,N=2,Qt=3,$t=[4];function en(e){return typeof e[0]==`number`}function tn(e,t){return t.aborted?Promise.race([Promise.reject(t),e]):new Promise((n,r)=>{let i=()=>r(t);t.addEventListener(`abort`,i,{once:!0}),Promise.resolve(e).then(n,r).then(()=>t.removeEventListener(`abort`,i))})}function nn(e,t){return e.routesById[t.routeId]}function rn(e,t,n){return He(e)?[Qt,e]:j(e)?(e.routeId||=n,[N,e]):t?(typeof e?.then==`function`&&(e=Error(`A Promise was thrown`,{cause:e})),[Zt,e]):[Xt,e]}function an(e,t){let n=rn(t,!0,e.id);if(n[0]!==Zt)return n;try{e.options.onError?.(n[1])}catch(t){n=rn(t,!0,e.id)}return n}function on(e,t,n,r,i){return i[0].signal.aborted?$t:Sn(e,t,n,an(n,r),i)}async function sn(e,t,n,r,i,a){let[o,s]=t,c=n[0].signal,l=!!n[3];for(let i=n[6]??0;i<r;i++){let r=s[i],u=nn(e,r);r.abortController=n[0];let d=s[i-1]?.context??e.options.context??{},f={params:r.params,location:o,navigate:t=>e.navigate({...t,_fromLocation:o}),buildLocation:e.buildLocation,cause:l?`preload`:r.cause,abortController:n[0],preload:l,matches:s,routeId:u.id};try{let e=r._ctx||=u.options.context?u.options.context({...f,deps:r.loaderDeps,context:d})||{}:void 0;r.context={...d,...e}}catch(a){return ln(e,r),[i,on(e,t,u,a,n)]}if(c.aborted)return[i,$t];let p=r.paramsError??r.searchError;if(p!==void 0)return ln(e,r),[i,on(e,t,u,p,n)];let m=u.options.beforeLoad;if(!m)continue;let h=r.status;i>=a&&(r.status=`pending`,n[7]?.());try{fn(e,r,`beforeLoad`,n[0]);let a=m({...f,search:r.search,context:r.context,...e.options.additionalContext}),o=await(typeof a?.then==`function`?tn(a,c):a);if(c.aborted)return[i,$t];let s=Sn(e,t,u,rn(o,!1,u.id),n);if(s[0]!==Xt)return ln(e,r),[i,s];r.context={...r.context,...o}}catch(a){return ln(e,r),[i,on(e,t,u,a,n)]}finally{r.status=h,fn(e,r,!1,n[0])}}i()}function cn(e,t,n){if(!(!n||--n[2])){if(e._flights?.get(t.id)===n){let n=e._tx;if(n&&!n[0].signal.aborted&&!n[3].includes(t)&&n[3].some(e=>e.id===t.id)&&n[3].some(e=>e.isFetching===`beforeLoad`))return;e._flights.delete(t.id)}return n[1]}}function ln(e,t){let n=t._flight;t._flight=void 0,cn(e,t,n)?.abort()}function un(e,t,n,r){let i=[];for(let a of t)if(!n?.includes(a)){let t=a._flight;if(a._flight=void 0,r&&t?.[2]===1&&e._flights?.get(a.id)===t&&n?.some(e=>e.id===a.id))t[2]=0;else{let n=cn(e,a,t);n&&i.push(n)}}for(let e of i)e.abort()}function dn(e){for(let t of e){let e=t._flight;e&&e[2]++}}function fn(e,t,n,r){if(t.isFetching=n,r&&e._tx?.[0]!==r)return;let i=e.stores.byRoute.get(t.routeId),a=i?.get();a?.id===t.id&&i.set({...a,isFetching:n})}function pn(e,t,n,r,i,a,o){let s=t[0];return{params:n.params,location:s,navigate:t=>e.navigate({...t,_fromLocation:s}),cause:o?`preload`:n.cause,abortController:i,preload:o,deps:n.loaderDeps,parentMatchPromise:a,context:n.context,route:r,...e.options.additionalContext}}async function mn(e,t,n,r,i,a,o){let s=o[0],c=s.signal;if(c.aborted)return $t;if(!i)return[Xt,void 0];let l=n._flight;fn(e,n,`loader`,s);try{if(!l){let s=new AbortController;l=[Promise.resolve().then(()=>i(pn(e,t,n,r,s,a,!!o[3]))).then(e=>rn(e,!1,r.id),e=>rn(e,!0,r.id)).then(t=>(t[0]!==Xt&&e._flights?.get(n.id)===l&&(e._flights.delete(n.id),l[2]||s.abort()),t[0]===Zt&&l[2]?an(r,t[1]):t)),s,1],(e._flights??=new Map).set(n.id,l)}return n._flight=l,n.abortController=l[1],Sn(e,t,r,await tn(l[0],c),o)}catch(t){if(t!==c||!c.aborted)throw t;return ln(e,n),$t}finally{fn(e,n,!1,s)}}function hn(e,t,n){t[0]!==Qt&&(e.status=`success`,e.error=void 0,t[0]===Xt?(e.loaderData=t[1],e.invalid=!1,e.updatedAt=Date.now(),e.preload=n):e.invalid=!0)}function gn(e,t,n){let r=e._cache.get(t.id);if(r!==n||e._committed.some(e=>e.id===t.id&&e._flight===t._flight))return;let i={...t,_notFound:void 0,context:{}};i._flight&&i._flight[2]++,e._cache.set(t.id,i),r&&ln(e,r)}function _n(e,t){return t[0]===Zt||t[0]===N?{...e,status:t[0]===Zt?`error`:`notFound`,error:t[1],_flight:void 0}:e}function vn(e,t,n,r,i,a,o){let s=t[1][n],c=nn(e,s),l=!!a[3],u=e._cache.get(s.id),d,f=!1,p;try{if(s.status===`success`&&(d=c.options.shouldReload,typeof d==`function`&&(d=d(pn(e,t,s,c,a[0],i,l))),a[0].signal.aborted&&(p=$t)),!p){if(s.status!==`success`)f=!0;else{let t=l||s.preload?c.options.preloadStaleTime??e.options.defaultPreloadStaleTime??3e4:c.options.staleTime??e.options.defaultStaleTime??0;f=!!(s.invalid||d||d===void 0&&Date.now()-s.updatedAt>=t&&(a[5]||s.cause===`enter`||a[2].some(e=>e.routeId===s.routeId&&e.id!==s.id)))}}}catch(n){s.invalid=!0,ln(e,s),p=on(e,t,c,n,a)}let m=c.options.loader,h=typeof m==`function`,g=h?m:m?.handler,_=!l||c.options.preload!==!1,v=_&&m?e._flights?.get(s.id):void 0;v===s._flight||p?v=void 0:v&&!f&&!l&&d===void 0?f=!0:f||(v=void 0);let y=!(!m||!f||s.status!==`success`||l||a[4]||((h?void 0:m.staleReloadMode)??e.options.defaultStaleReloadMode)===`blocking`),b=f&&_,x=b&&!y&&(s.status!==`success`||!!m),S=n>=o?a[7]:void 0,C=c.lazyFn&&c._lazy!==!0?S:void 0;if(b&&!m&&(s.invalid=!1,s.updatedAt=Date.now()),v&&v[2]++,x){let t=s._flight;s._flight=v,cn(e,s,t)?.abort(),n>=o&&(s.status=`pending`),S?.()}b||(s.isFetching=!1);let w=!p&&x?mn(e,t,s,c,g,i,a).then(t=>(hn(s,t,l),t[0]===Xt&&(m&&!a[0].signal.aborted&&gn(e,s,u),n>=o&&(s.status=`pending`)),t)):Promise.resolve(p??[Xt,s.loaderData]),T=(async()=>{try{let e=qt(c,void 0,C);e&&await tn(e,a[0].signal)}catch(r){if(!t[1].some((e,t)=>t<=n&&(e.status===`error`||e.status===`notFound`||e._notFound)))return[n,on(e,t,c,r,a)]}let r=await w;x&&r[0]===Xt&&s.status===`pending`&&!a[0].signal.aborted&&(s.status=`success`,S?.())})();if(r.push([n,w,T]),!y)return w.then(e=>_n(s,e));let E={...s,status:`pending`,preload:!1,_flight:v};s.invalid=!1,s.isFetching=`loader`;let D=mn(e,t,E,c,g,i,a).then(e=>(s.isFetching=!1,hn(E,e,!1),e));return(t[2]??=[]).push([n,D,T,E]),D.then(e=>_n(E,e))}async function yn(e,t,n,r,i=0){let a=n?.[1][1],o=a?.routeId?t.findIndex(e=>e.routeId===a.routeId):n?.[0]??t.length-1;o<0&&(o=0);for(let n=o;n>=0;n--){let i=nn(e,t[n]);try{let e=qt(i,!1);e&&await tn(e,r)}catch(e){if(e===r&&r.aborted)throw e}if(i.options.notFoundComponent)return n}return a?.routeId?o:i}function bn(e,t){t[2]&&=(un(e,t[2].map(e=>e[3])),void 0)}async function xn(e,t,n,r){let i;try{await Promise.all(e.map(e=>e[1].then(async t=>{let a=e[0];if(!(r&&a>=await r)){if(t[0]>=Qt)throw[a,t];!i&&t[0]!==Xt&&(i=[a,t],await Promise.all((n??[]).map(e=>{if(!(e[0]<=a))return e[1].then(t=>{if(t[0]===Qt)throw[e[0],t]})})))}})))}catch(e){return e}return t??i}function Sn(e,t,n,r,i,a){for(;r[0]===Qt;){let o=r[1],s=o.options;try{if((s.href||o.headers.has(`Location`))&&(e.resolveRedirect(o),s.reloadDocument)||(s.reloadDocument?i[3]:i[1]>=20))return r;let n=e.buildLocation({...s,_fromLocation:t[0],_includeValidateSearch:!0}),a=n.maskedLocation??n;if(a.external){let t=o.clone();return t.options={...s},t.headers.set(`Location`,a.publicHref),e.resolveRedirect(t),i[3]?[Qt,t]:[Qt,t,a]}return[Qt,o,n]}catch(e){r=a?[Zt,e]:an(n,e),a=!0}}return r}async function Cn(e,t,n,r,i,a){let o=t[1],s=await i,c=!1,l=o.findIndex(e=>e._notFound),u=t=>t[1][0]===N?yn(e,o,t,r.signal):t[0],d=l<0?o.length:l;if((s?.[1][0]??0)>=Qt)d=0;else if(s){d=s[2]??=await u(s);for(let e of n){if(e[0]>=d)break;let t=await e[1];if(t[0]!==Xt&&t[0]<Qt&&!(`loaderData`in o[e[0]])){s=[e[0],t],d=s[2]=await u(s);break}}}for(let e of n){if(e[0]>=d)break;let t=await e[2];if(t){s=t;break}}if((s?.[1][0]??0)>=Qt){let n=s[1];if(n[0]!==Qt||n[1].options.reloadDocument||n[2])return bn(e,t),n;c=!0,s=[0,[Zt,Error(`Too many redirects`)]]}let f=s?s[2]??await u(s):l;if(f>=0){let i=s?.[1],l=i?.[0],u=o[f],d=i?.[1],p=()=>{i&&(u._notFound=void 0,l===Zt?u.status=`error`:(d.routeId=u.routeId,u.routeId===e.routeTree.id?(u.status=`success`,u._notFound=!0):u.status=`notFound`),u.error=d,u.isFetching=!1)};p(),i||a?.();let m=nn(e,u);try{await tn(i?Promise.resolve().then(()=>qt(m,l===Zt?`errorComponent`:`notFoundComponent`)):Promise.all([qt(m),qt(m,`notFoundComponent`)]),r.signal)}catch(n){if(n===r.signal&&r.signal.aborted)return bn(e,t),$t}i?c&&(r.abort(),await Promise.all([...n.map(e=>e[1]),...n.map(e=>e[2]),...(t[2]??[]).map(e=>e[1])]),bn(e,t),un(e,o),p()):u.status=`success`}return t}async function wn(e,t,n,r=0,i=t[1].length){let a=t[1];for(let t=r;t<i;t++){let r=a[t],i=nn(e,r).options;if(i.head||i.scripts)try{let t={ssr:e.options.ssr,matches:a,match:r,params:r.params,loaderData:r.loaderData},[o,s]=await tn(Promise.all([i.head?.(t),i.scripts?.(t)]),n);r.meta=o?.meta,r.links=o?.links,r.headScripts=o?.scripts,r.styles=o?.styles,r.scripts=s}catch(e){if(e===n&&n.aborted)break;console.error(e)}if(r.status!==`success`||r._notFound)break}return t}async function Tn(e,t,n,r){let i=[t,n],a=r[0].signal,o;try{let t=e.stores.matches.get(),s=n.findIndex(e=>e._notFound);if(e.options.notFoundMode!==`root`&&s>=0){let t=await yn(e,n,void 0,a,s);n[s]._notFound=void 0,n[t]._notFound=!0,s=t}let c=s<0?n.length:s+1,l=0;for(;l<c&&l!==s;){let e=n[l],i=r[2][l],a=t[l];if(i?.id!==e.id||i.status!==`success`||e.preload||a?.id!==e.id||a.status!==`success`||(l++,i._notFound||a._notFound))break}let u=[],d=r[6]??0,f=d?Promise.resolve(n[d-1]):void 0,p=()=>{for(let t=d;t<c&&!a.aborted;t++)f=vn(e,i,t,u,f,r,l)},m=await sn(e,i,r,c,p,l);if(m){if(r[4]=!0,c=m[0],m[1][0]===N){let t=await yn(e,n,m,a);m[2]=t,c=Math.min(c,t+1)}else m[1][0]>=Qt&&(c=0);p()}if(!a.aborted&&!r[3]){let t=[];for(let[n,r]of e._flights??[])r[2]||(e._flights.delete(n),t.push(r[1]));for(let e of t)e.abort()}let h=Cn(e,i,u,r[0],xn(u,m,i[2]),r[7]);i[2]?.length&&(i[3]=xn(i[2],void 0,void 0,h.then(e=>en(e)?0:Jt(n).length,()=>0))),o=await h}catch(t){if(bn(e,i),t===a&&a.aborted)return $t;throw t}return en(o)?o:wn(e,o,a,r[6]===n.length?r[6]:0)}function En(e,t){if(e._tx!==t)return;let n=t[3],r=e.stores.matches.get(),i=e._pending;for(let a=0;a<n.length;a++){let o=n[a],s=o.status===`success`&&!o._notFound,c=r[a]?.id===o.id&&r[a]?.status===`pending`;if(s&&!c)continue;let l=nn(e,o),u=s||o.invalid?0:l.options.pendingMs??e.options.defaultPendingMs,d=l.options.pendingComponent??e.options.defaultPendingComponent;if(!d||typeof u!=`number`||u===1/0){i&&(i[0]=t,i[2]=0,i[4]=!0);return}let f=l.options.pendingMinMs??e.options.defaultPendingMinMs??0,p=!1;if(i?.[1]===o.id?(p=i[0]!==t,i[0]=t):(clearTimeout(i?.[3]),e._pending=i=void 0),i||(e._pending=i=[t,o.id,c?Date.now()+f:t[4]+u,void 0,c||void 0,d]),i[4]&&!p&&i[5]===d)return;if(i[5]=d,!i[4]){clearTimeout(i[3]);let n=i[2]-Date.now();if(n>0){i[3]=setTimeout(()=>En(e,t),n);return}i[2]=0}let m=n.map(e=>({...e,_flight:void 0}));m[a].status=`pending`;let h=i[4]=e.startTransition(()=>e.stores.setMatches(m),m).then(t=>(t&&e._pending===i&&i[4]===h&&!i[2]&&(i[2]=Date.now()+f),t));return}}function Dn(e,t){let n=e._pending;e._tx!==t&&e._tx?.[3].some(e=>e.id===n?.[1])||(clearTimeout(n?.[3]),e._pending=void 0)}async function On(e,t){let n=e._pending;if(!n)return;clearTimeout(n[3]);let r=n[2]-Date.now();if(!n[4]||r<=0||!Jt(t[3]).some(e=>e.id===n[1]))return;let i;try{await tn(new Promise(e=>{i=setTimeout(e,r)}),t[0].signal)}catch{}clearTimeout(i)}function kn(e,t){e._committed=t,e.stores.setMatches(t)}function An(e,t,n,r){let i=e._committed,a=e._lifecycleEnd,o=e._cache;for(let e of n)e.preload=!1,r&&(e._assetEnd=void 0);let s=Jt(n).length,c=new Map;{let t=Date.now(),r=new Set;for(let e=0;e<n.length;e++){let t=n[e];(e<s||t.status===`success`)&&r.add(t.id)}for(let n of[...i,...o.values()]){if(n.status!==`success`||r.has(n.id))continue;let i=nn(e,n);!i.options.loader||t-n.updatedAt>=(n.preload?i.options.preloadGcTime??e.options.defaultPreloadGcTime??3e5:i.options.gcTime??e.options.defaultGcTime??3e5)||c.set(n.id,o.get(n.id)===n?n:{...n,_flight:void 0,isFetching:!1,context:{}})}}t[3]=[],e._cache=c;let l=e._lifecycleEnd=jt(n);kn(e,n),un(e,[...o.values(),...i].filter(e=>e._flight&&c.get(e.id)!==e),n),Mt(e,i,n,a,l,t)}async function jn(e,t){let n=e._tx;for(;n&&n!==t;)t=n,await n[5],n=e._tx}function Mn(e,t,n){let r=n[1].options,i=n[2];if(!i)return e.navigate({...r,replace:!0,ignoreBlocker:!0});if(r.reloadDocument)return e.navigate({href:(i.maskedLocation??i).publicHref,reloadDocument:!0,replace:!0,ignoreBlocker:!0});i._redirects=t[1]+1,e._pendingLocation=i;let a=e.commitLocation({...i,viewTransition:r.viewTransition,replace:!0,resetScroll:r.resetScroll,hashScrollIntoView:r.hashScrollIntoView,ignoreBlocker:!0});return queueMicrotask(()=>{e._pendingLocation===i&&(e._pendingLocation=void 0)}),a}async function Nn(e,t,n,r,i){let a=n.map(e=>({...e}));dn(a);for(let t of r)ln(e,a[t[0]]),a[t[0]]=t[3];let o=[t[2],a],s;try{s=await Cn(e,o,r,t[0],i)}catch(t){throw un(e,a),t}if(en(s))un(e,a),s[0]===Qt&&e._tx===t&&e._committed===n&&await Mn(e,t,s);else if(await wn(e,s,t[0].signal),e._tx!==t||e._committed!==n)un(e,a);else{for(let t of a){let n=e._cache.get(t.id);n?._flight&&n._flight===t._flight&&(e._cache.delete(t.id),ln(e,n))}kn(e,a),un(e,n,a)}}async function Pn(e,t,n,r,i,a){let o=await Tn(e,t[2],t[3],[t[0],t[1],e._committed,void 0,i,n,a,r]);if(en(o)){let n=o[0]===Qt&&e._tx===t;if((!n||o[1].options.reloadDocument)&&Dn(e,t),un(e,t[3]),t[3]=[],!n)return;if(e._tx!==t){Dn(e,t);return}await Mn(e,t,o);return}let s=o[1];if(e._tx===t&&await On(e,t),e._tx!==t){Dn(e,t),un(e,s),bn(e,o);return}let c=t[2],l=kt(c,e.stores.resolvedLocation.get()),u=o[2];await e.startViewTransition(async()=>{if(e._tx===t&&await On(e,t),e._tx!==t){Dn(e,t),un(e,s),bn(e,o);return}let n=await e.startTransition(()=>{Dn(e,t),An(e,t,s,a),e._tx===t&&(e.emit({type:`onLoad`,...l}),e._tx===t&&e.emit({type:`onBeforeRouteMount`,...l}))},s);e._tx===t?(u?.length&&Nn(e,t,s,u,o[3]).catch(console.error),e.batch(()=>{e.stores.resolvedLocation.set(c),e.stores.status.set(`idle`),e._tx===t&&e.emit({type:`onResolved`,...l}),n&&e._tx===t&&e.emit({type:`onRendered`,...l})}),e._tx===t&&(e._commitPromise?.resolve(),e._commitPromise=void 0)):bn(e,o)})}async function Fn(e,t){let n=e._tx,r=e.stores.resolvedLocation.get(),i=r??e.stores.location.get(),a=e.latestLocation,o=e._pendingLocation,s=o?.href===a.href?o._redirects??0:0,c=e._handoff,l=c?.[0](),u=new AbortController,d=e._preflight;if(e._preflight=u,l||c?.[1](),d?.abort(),!u.signal.aborted){let t=kt(a,r);e.emit({type:`onBeforeNavigate`,...t}),u.signal.aborted||e.emit({type:`onBeforeLoad`,...t})}if(u.signal.aborted){await jn(e,n);return}let f=i.href===a.href,p=u,m=e.matchRoutes(a,{_controller:u});dn(m);let h=l?c[1](m):void 0;if(h?p=l:l?.abort(),u.signal.aborted){un(e,m),await jn(e,n);return}e._preflight=void 0;let g,_=()=>Pn(e,y,f,()=>En(e,y),t?.sync,h),v=t?.sync?new Promise(e=>g=e):Promise.resolve().then(_),y=[p,s,a,m,Date.now(),v.then(()=>jn(e,y))];if(e._tx=y,n){for(let t of e.stores.matches.get()){if(e._tx!==y)break;t.isFetching&&fn(e,t,!1)}n[0].abort(),un(e,n[3],y[3],!0)}e._tx===y?(e.batch(()=>{e.stores.status.set(`pending`),e.stores.location.set(a)}),(h||!e._committed.length&&m[0]?.status!==`success`&&!m.some(e=>e._notFound))&&En(e,y),g?.(_()),await y[5]):(un(e,y[3]),y[3]=[],g?.(),await jn(e,y))}async function In(e,t){let n=e.buildLocation(t);for(let t=0;;t++){let r=e._committed,i=new AbortController,a,o,s;try{try{a=e.matchRoutes(n,{_controller:i}),dn(a),o=(e._preloads??=new Map).set(i,a),s=await Tn(e,n,a,[i,t,r,!0])}finally{o&&(o=o.delete(i),un(e,a)),i.abort()}if(!en(s))return s[1];if(!o||s.length<3)return;n=s[2]}catch(e){j(e)||console.error(e);return}}}var Ln=`Error preloading route! ☝️`,Rn=class{get to(){return this._to}get id(){return this._id}get path(){return this._path}get fullPath(){return this._fullPath}constructor(e){if(this.init=e=>{this.originalIndex=e,this._branch=void 0;let t=this.options,n=!t?.path&&!t?.id;this.parentRoute=this.options.getParentRoute?.(),n?this._path=Be:this.parentRoute||ce();let r=n?Be:t?.path;r&&r!==`/`&&(r=ue(r));let i=t?.id||r,a=n?Be:le((this.parentRoute.id===`__root__`?``:this.parentRoute.id)+`/`+(i??``));r===`__root__`&&(r=`/`);let o=a===`__root__`?`/`:r===void 0?this.parentRoute.fullPath:le(this.parentRoute.fullPath+`/`+r);this._path=r,this._id=a,this._fullPath=o,this._to=de(o)},this.addChildren=e=>this._addFileChildren(e),this._addFileChildren=e=>(Array.isArray(e)&&(this.children=e),typeof e==`object`&&e&&(this.children=Object.values(e)),this),this._addFileTypes=()=>this,this.updateLoader=e=>(Object.assign(this.options,e),this),this.update=e=>(Object.assign(this.options,e),this),this.lazy=e=>(this.lazyFn=e,this),this.redirect=e=>Ve({from:this.fullPath,...e}),this.options=e||{},this.isRoot=!e?.getParentRoute,e?.id&&e?.path)throw Error(`Route cannot have both an 'id' and a 'path' option.`)}},zn=class{constructor({id:e}){this.notFound=e=>ye({routeId:this.id,...e}),this.redirect=e=>Ve({from:this.id,...e}),this.id=e}},Bn=class extends Rn{constructor(e){super(e)}},Vn=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),P=o(((e,t)=>{t.exports=Vn()}))(),Hn=class extends v.Component{constructor(...e){super(...e),this.state={error:0},this.reset=()=>{this.setState({error:0})}}static getDerivedStateFromProps(e,t){let n=e.getResetKey();return t.error&&t.resetKey!==n?{resetKey:n,error:0}:{resetKey:n}}static getDerivedStateFromError(e){return{error:[e]}}componentDidCatch(e,t){this.props.onCatch?.(e,t)}render(){let e=this.state.error;return e?v.createElement(this.props.errorComponent??Un,{error:e[0],reset:this.reset}):this.props.children}};function Un({error:e}){let[t,n]=v.useState(!1);return(0,P.jsxs)(`div`,{style:{padding:`.5rem`,maxWidth:`100%`},children:[(0,P.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`.5rem`},children:[(0,P.jsx)(`strong`,{style:{fontSize:`1rem`},children:`Something went wrong!`}),(0,P.jsx)(`button`,{style:{appearance:`none`,fontSize:`.6em`,border:`1px solid currentColor`,padding:`.1rem .2rem`,fontWeight:`bold`,borderRadius:`.25rem`},onClick:()=>n(e=>!e),children:t?`Hide Error`:`Show Error`})]}),(0,P.jsx)(`div`,{style:{height:`.25rem`}}),t?(0,P.jsx)(`div`,{children:(0,P.jsx)(`pre`,{style:{fontSize:`.7em`,border:`1px solid red`,borderRadius:`.25rem`,padding:`.3rem`,color:`red`,overflow:`auto`},children:e?.message?(0,P.jsx)(`code`,{children:e.message}):null})}):null]})}var Wn=()=>!0,Gn=()=>!1;function Kn({children:e,fallback:t=null}){return(0,P.jsx)(v.Fragment,{children:qn()?e:t})}function qn(e=!0){return v.useSyncExternalStore(Jn,Wn,e?Gn:Wn)}function Jn(){return()=>{}}var Yn=v.createContext(null);function Xn(e){return v.useContext(Yn)}function Zn(e,t){let n=e.stores.location,r=new Set,i,a,o=n=>{Yt(e,t,n)||(i=n,r.forEach(e=>e()))};return[()=>i??n.get(),e=>(r.size||(i=n.get(),a=n.subscribe(o).unsubscribe),r.add(e),()=>{r.delete(e),r.size||(a(),i=void 0)})]}var Qn=v.createContext(void 0),$n=v.createContext(void 0);function er({update:e,notify:t,unwatched:n}){return{link:r,unlink:i,propagate:a,checkDirty:o,shallowPropagate:s};function r(e,t,n){let r=t.depsTail;if(r!==void 0&&r.dep===e)return;let i=r===void 0?t.deps:r.nextDep;if(i!==void 0&&i.dep===e){i.version=n,t.depsTail=i;return}let a=e.subsTail;if(a!==void 0&&a.version===n&&a.sub===t)return;let o=t.depsTail=e.subsTail={version:n,dep:e,sub:t,prevDep:r,nextDep:i,prevSub:a,nextSub:void 0};i!==void 0&&(i.prevDep=o),r===void 0?t.deps=o:r.nextDep=o,a===void 0?e.subs=o:a.nextSub=o}function i(e,t=e.sub){let r=e.dep,i=e.prevDep,a=e.nextDep,o=e.nextSub,s=e.prevSub;return a===void 0?t.depsTail=i:a.prevDep=i,i===void 0?t.deps=a:i.nextDep=a,o===void 0?r.subsTail=s:o.prevSub=s,s===void 0?(r.subs=o)===void 0&&n(r):s.nextSub=o,a}function a(e){let n=e.nextSub,r;top:do{let i=e.sub,a=i.flags;if(a&60?a&12?a&4?!(a&48)&&c(e,i)?(i.flags=a|40,a&=1):a=0:i.flags=a&-9|32:a=0:i.flags=a|32,a&2&&t(i),a&1){let t=i.subs;if(t!==void 0){let i=(e=t).nextSub;i!==void 0&&(r={value:n,prev:r},n=i);continue}}if((e=n)!==void 0)n=e.nextSub;else{for(;r!==void 0;)if(e=r.value,r=r.prev,e!==void 0){n=e.nextSub;continue top}break}}while(1)}function o(t,n){let r,i=0,a=!1;top:do{let o=t.dep,c=o.flags;if(n.flags&16)a=!0;else if((c&17)==17){if(e(o)){let e=o.subs;e.nextSub!==void 0&&s(e),a=!0}}else if((c&33)==33){(t.nextSub!==void 0||t.prevSub!==void 0)&&(r={value:t,prev:r}),t=o.deps,n=o,++i;continue}if(!a){let e=t.nextDep;if(e!==void 0){t=e;continue}}for(;i--;){let i=n.subs,o=i.nextSub!==void 0;if(o?(t=r.value,r=r.prev):t=i,a){if(e(n)){o&&s(i),n=t.sub;continue}a=!1}else n.flags&=-33;n=t.sub;let c=t.nextDep;if(c!==void 0){t=c;continue top}}return a}while(1)}function s(e){do{let n=e.sub,r=n.flags;(r&48)==32&&(n.flags=r|16,(r&6)==2&&t(n))}while((e=e.nextSub)!==void 0)}function c(e,t){let n=t.depsTail;for(;n!==void 0;){if(n===e)return!0;n=n.prevDep}return!1}}function tr(e,t,n){let r=typeof e==`object`,i=r?e:void 0;return{next:(r?e.next:e)?.bind(i),error:(r?e.error:t)?.bind(i),complete:(r?e.complete:n)?.bind(i)}}var nr=[],rr=0,{link:ir,unlink:ar,propagate:or,checkDirty:sr,shallowPropagate:cr}=er({update(e){return e._update()},notify(e){nr[ur++]=e,e.flags&=-3},unwatched(e){e.depsTail!==void 0&&(e.depsTail=void 0,e.flags=17,mr(e))}}),lr=0,ur=0,dr,fr=0;function pr(e){try{++fr,e()}finally{--fr||hr()}}function mr(e){let t=e.depsTail,n=t===void 0?e.deps:t.nextDep;for(;n!==void 0;)n=ar(n,e)}function hr(){if(!(fr>0)){for(;lr<ur;){let e=nr[lr];nr[lr++]=void 0,e.notify()}lr=0,ur=0}}function gr(e,t){let n=typeof e==`function`,r=e,i={_snapshot:n?void 0:e,subs:void 0,subsTail:void 0,deps:void 0,depsTail:void 0,flags:+!n,get(){return dr!==void 0&&ir(i,dr,rr),i._snapshot},subscribe(e){let t=tr(e),n={current:!1},r=_r(()=>{i.get(),n.current?(dr=void 0,t.next?.(i._snapshot)):n.current=!0});return{unsubscribe:()=>{r.stop()}}},_update(e){let a=dr,o=t?.compare??Object.is;if(n)dr=i,++rr,i.depsTail=void 0;else if(e===void 0)return!1;n&&(i.flags=5);try{let t=i._snapshot,a=typeof e==`function`?e(t):e===void 0&&n?r(t):e;return t===void 0||!o(t,a)?(i._snapshot=a,!0):!1}finally{dr=a,n&&(i.flags&=-5),mr(i)}}};return n?(i.flags=17,i.get=function(){let e=i.flags;if(e&16||e&32&&sr(i.deps,i)){if(i._update()){let e=i.subs;e!==void 0&&cr(e)}}else e&32&&(i.flags=e&-33);return dr!==void 0&&ir(i,dr,rr),i._snapshot}):i.set=function(e){if(i._update(e)){let e=i.subs;e!==void 0&&(or(e),cr(e),hr())}},i}function _r(e){let t=()=>{let t=dr;dr=n,++rr,n.depsTail=void 0,n.flags=6;try{return e()}finally{dr=t,n.flags&=-5,mr(n)}},n={deps:void 0,depsTail:void 0,subs:void 0,subsTail:void 0,flags:6,notify(){let e=this.flags;e&16||e&32&&sr(this.deps,this)?t():this.flags=2},stop(){this.flags=0,this.depsTail=void 0,mr(this)}};return t(),n}var vr=o((e=>{var t=d();function n(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var r=typeof Object.is==`function`?Object.is:n,i=t.useState,a=t.useEffect,o=t.useLayoutEffect,s=t.useDebugValue;function c(e,t){var n=t(),r=i({inst:{value:n,getSnapshot:t}}),c=r[0].inst,u=r[1];return o(function(){c.value=n,c.getSnapshot=t,l(c)&&u({inst:c})},[e,n,t]),a(function(){return l(c)&&u({inst:c}),e(function(){l(c)&&u({inst:c})})},[e]),s(n),n}function l(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!r(e,n)}catch{return!0}}function u(e,t){return t()}var f=typeof window>`u`||window.document===void 0||window.document.createElement===void 0?u:c;e.useSyncExternalStore=t.useSyncExternalStore===void 0?f:t.useSyncExternalStore})),yr=o(((e,t)=>{t.exports=vr()})),br=o((e=>{var t=d(),n=yr();function r(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var i=typeof Object.is==`function`?Object.is:r,a=n.useSyncExternalStore,o=t.useRef,s=t.useEffect,c=t.useMemo,l=t.useDebugValue;e.useSyncExternalStoreWithSelector=function(e,t,n,r,u){var d=o(null);if(d.current===null){var f={hasValue:!1,value:null};d.current=f}else f=d.current;d=c(function(){function e(e){if(!a){if(a=!0,o=e,e=r(e),u!==void 0&&f.hasValue){var t=f.value;if(u(t,e))return s=t}return s=e}if(t=s,i(o,e))return t;var n=r(e);return u!==void 0&&u(t,n)?(o=e,t):(o=e,s=n)}var a=!1,o,s,c=n===void 0?null:n;return[function(){return e(t())},c===null?void 0:function(){return e(c())}]},[t,n,r,u]);var p=a(e,d[0],d[1]);return s(function(){f.hasValue=!0,f.value=p},[p]),l(p),p}})),xr=o(((e,t)=>{t.exports=br()}))();function Sr(e,t){return e===t}function Cr(e,t=e=>e,n){let r=n?.compare??Sr,i=(0,v.useCallback)(t=>{let{unsubscribe:n}=e.subscribe(t);return n},[e]),a=(0,v.useCallback)(()=>e.get(),[e]);return(0,xr.useSyncExternalStoreWithSelector)(i,a,a,t,r)}var wr={};function Tr(e,t){let n=v.useRef();return r=>{let i=e?.select?e.select(r):r;return e?.structuralSharing??t.options.defaultStructuralSharing?n.current=E(n.current,i):i}}function Er(e){let t=Xn(),n=v.useContext(e.from?$n:Qn),r=e.from??n,i=t.stores.getMatchStore(r),a=Tr(e,t),o=Cr(i,e=>e?a(e):wr);if(o!==wr)return o;(e.shouldThrow??!0)&&ce()}function Dr(e){return Er({from:e.from,strict:e.strict,structuralSharing:e.structuralSharing,select:t=>e.select?e.select(t.loaderData):t.loaderData})}function Or(e){let{select:t,...n}=e;return Er({...n,select:e=>t?t(e.loaderDeps):e.loaderDeps})}function kr(e){return Er({from:e.from,shouldThrow:e.shouldThrow,structuralSharing:e.structuralSharing,strict:e.strict,select:t=>{let n=e.strict===!1?t.params:t._strictParams;return e.select?e.select(n):n}})}function Ar(e){return Er({from:e.from,strict:e.strict,shouldThrow:e.shouldThrow,structuralSharing:e.structuralSharing,select:t=>e.select?e.select(t.search):t.search})}function jr(e){let t=Xn();return v.useCallback(n=>t.navigate({...n,from:n.from??e?.from}),[e?.from,t])}function Mr(e){return Er({...e,select:t=>e.select?e.select(t.context):t.context})}function Nr(...e){let t=v.useRef(e),n=t.current;return e.forEach((e,t)=>{O(n[t],e,!1,!0)||(n[t]=e)}),t.current}function Pr(e,t){e.preloadRoute(t).catch(e=>{console.warn(e),console.warn(Ln)})}function Fr(e,t){let n=typeof e==`string`&&re(e);if(n)return t.has(n)?e:null}function Ir(e,t,n,r){let i=pe(e.pathname,r),a=pe(t.pathname,r);return(n?.exact?i!==a:!i.startsWith(a)||i.length!==a.length&&i[a.length]!==`/`)||(n?.includeSearch??!0)&&!O(e.search,t.search,!n?.exact,n?.explicitUndefined)?!1:!n?.includeHash||e.hash===t.hash}function Lr(e,t,n){let r=Xn(),i=v.useRef(null),a=v.useCallback(e=>{if(i.current=e,typeof t==`function`)return t(e);t&&(t.current=e)},[t]),{activeOptions:o,to:s,preload:c,preloadDelay:l,disabled:u,target:d,onClick:f,onBlur:p,onFocus:m,onMouseEnter:h,onMouseLeave:g,onTouchStart:_}=e,[y,b,x]=Nr(e.search,e.params,o),S=v.useContext(Qn),C=(r.stores._linkScopes??={})[S]??=Zn(r,S),[w,T,E]=v.useMemo(()=>{let t=Fr(s,r.protocolAllowlist);if(t!==void 0){let n=[t??void 0];return[e,()=>n]}let n={...e},i,a,o,c=()=>{let e=C[0]();if(e!==i){n._fromLocation=e;let t=r.buildLocation(n),o=Gr(t,r,u),s=u||o&&!re(o)?Ir(e,t,x,r.basepath):void 0;a&&a[0]===o&&a[1]===s||(a=[o,s]),i=e}return a};return[n,c,x?.includeHash&&(()=>{let e=c();return e[1]?o??=[e[0],!1]:e})]},[r,C,e.from,e.hash,e.href,s,y,b,e.state,e.mask,e.unsafeRelative,x,u]),[D,O]=v.useSyncExternalStore(C[1],T,E||T),ee=O===void 0&&D,te=u||D===void 0,ne=v.useRef(!1),k=e.reloadDocument||ee||te?!1:c??r.options.defaultPreload,ie=l??r.options.defaultPreloadDelay??0,ae=v.useCallback(e=>{let t=e?.isIntersecting;t??k===`intent`?ie?i.t??=setTimeout(()=>{i.t=void 0,Pr(r,w)},ie):Pr(r,w):t===!1&&Ur(i)},[r,w,i,k,ie]);v.useEffect(()=>{if(!k)return;k===`render`&&!ne.current&&(ne.current=!0,Pr(r,w));let e=!0,t;return k===`viewport`&&i.current&&typeof IntersectionObserver==`function`&&(t=new IntersectionObserver(t=>{e&&ae(t.pop())},{rootMargin:`100px`}),t.observe(i.current)),()=>{e=!1,t?.disconnect(),Ur(i)}},[r,w,k,ae,i]);let A=Vr(e,n);if(A.ref=t?a:i,ee)return A.href=ee,A;let oe=t=>{let n=d??t.currentTarget.getAttribute(`target`);te||t.metaKey||t.altKey||t.ctrlKey||t.shiftKey||t.defaultPrevented||n&&n!==`_self`||t.button!==0||(t.preventDefault(),Ur(i),r.navigate({...e,_fromLocation:w._fromLocation}))},se=()=>{k===`intent`&&Pr(r,w)},ce=()=>{k===`intent`&&Ur(i)};return A.onClick=Wr(f,oe),A.onBlur=Wr(p,ce),A.onFocus=Wr(m,ae),A.onMouseEnter=Wr(h,ae),A.onMouseLeave=Wr(g,ce),A.onTouchStart=Wr(_,se),Hr(A,e,O,D,te,n)}var Rr={},zr={className:`active`},Br=new Set([`to`,`params`,`search`,`hash`,`state`,`mask`,`from`,`unsafeRelative`,`reloadDocument`,`preload`,`preloadDelay`,`preloadIntentProximity`,`hashScrollIntoView`,`replace`,`startTransition`,`resetScroll`,`viewTransition`,`ignoreBlocker`,`activeProps`,`inactiveProps`,`activeOptions`,`_asChild`]);function Vr(e,t){let n={};for(let r in e)Br.has(r)||r===`type`&&t!==void 0||r===`disabled`&&t===`a`||(n[r]=e[r]);return n}function Hr(e,t,n,r,i,a){let{activeProps:o,inactiveProps:s,className:c,style:l,target:u}=t,d=x(n?o:s,{})??(n?zr:Rr);Object.assign(e,d),e.href=r,a!==`a`&&(e.disabled=i),e.target=u;let f=d.style;(l||f)&&(e.style=l&&f?{...l,...f}:l||f);let p=d.className;return(c||p)&&(e.className=c?p?`${c} ${p}`:c:p),i&&(e.role=`link`,e[`aria-disabled`]=!0),n&&(e[`data-status`]=`active`,e[`aria-current`]=`page`),e}var Ur=e=>{clearTimeout(e.t),e.t=void 0},Wr=(e,t)=>e?n=>n.defaultPrevented||(e(n),n.defaultPrevented||t(n)):t;function Gr(e,t,n){if(n)return;let r=e.maskedLocation??e,i=r.external?r.publicHref:t.history.createHref(r.publicHref)||`/`;if(!r.external&&i===r.publicHref||!ae(i,t.protocolAllowlist))return i}var F=v.memo(v.forwardRef((e,t)=>{let n=e._asChild||`a`,r=Lr(e,t,n),i=typeof e.children==`function`?e.children({isActive:r[`data-status`]===`active`}):e.children;return v.createElement(n,r,i)}),Kr);function Kr(e,t){let n=0;for(let r in t)if(n++,e[r]!==t[r]&&(!Br.has(r)||!O(e[r],t[r],!1,!0)))return!1;for(let t in e)n--;return n===0}function qr(e){return new Jr({id:e})}var Jr=class extends zn{constructor({id:e}){super({id:e}),this.useMatch=e=>Er({...e,from:this.id}),this.useRouteContext=e=>Mr({...e,from:this.id}),this.useSearch=e=>Ar({...e,from:this.id}),this.useParams=e=>kr({...e,from:this.id}),this.useLoaderDeps=e=>Or({...e,from:this.id,strict:!1}),this.useLoaderData=e=>Dr({...e,from:this.id,strict:!1}),this.useNavigate=()=>jr({from:Xn().routesById[this.id].fullPath}),this.notFound=e=>ye({routeId:this.id,...e}),this.Link=v.forwardRef((e,t)=>{let n=Xn().routesById[this.id].fullPath;return(0,P.jsx)(F,{ref:t,from:n,...e})})}},Yr=class extends Rn{constructor(e){super(e),this.useMatch=e=>Er({...e,from:this.id}),this.useRouteContext=e=>Mr({...e,from:this.id}),this.useSearch=e=>Ar({...e,from:this.id}),this.useParams=e=>kr({...e,from:this.id}),this.useLoaderDeps=e=>Or({...e,from:this.id}),this.useLoaderData=e=>Dr({...e,from:this.id}),this.useNavigate=()=>jr({from:this.fullPath}),this.Link=v.forwardRef((e,t)=>(0,P.jsx)(F,{ref:t,from:this.fullPath,...e}))}};function Xr(e){return new Yr(e)}var Zr=class extends Bn{constructor(e){super(e),this.useMatch=e=>Er({...e,from:this.id}),this.useRouteContext=e=>Mr({...e,from:this.id}),this.useSearch=e=>Ar({...e,from:this.id}),this.useParams=e=>kr({...e,from:this.id}),this.useLoaderDeps=e=>Or({...e,from:this.id}),this.useLoaderData=e=>Dr({...e,from:this.id}),this.useNavigate=()=>jr({from:this.fullPath}),this.Link=v.forwardRef((e,t)=>(0,P.jsx)(F,{ref:t,from:this.fullPath,...e}))}};function Qr(e){return new Zr(e)}function $r(e){let t=Xn(),n=`not-found-${Cr(t.stores.location,e=>e.pathname)}-${Cr(t.stores.status)}`;return(0,P.jsx)(Hn,{getResetKey:()=>n,onCatch:(t,n)=>{if(j(t))e.onCatch?.(t,n);else throw t},errorComponent:({error:t})=>{if(j(t))return e.fallback?.(t);throw t},children:e.children})}function ei(){return(0,P.jsx)(`p`,{children:`Not Found`})}function ti(e,t,n){return t.options.notFoundComponent?(0,P.jsx)(t.options.notFoundComponent,{...n}):e.options.defaultNotFoundComponent?(0,P.jsx)(e.options.defaultNotFoundComponent,{...n}):(0,P.jsx)(ei,{})}function ni(e,t){let n=t?.options.pendingComponent??e.options.defaultPendingComponent;return n?(0,P.jsx)(n,{}):null}var ri=(e,t)=>e[0]===t[0]&&e[1]===t[1],ii=(e,t,n)=>!t.isRoot||t.options.shellComponent||t.options.wrapInSuspense||n===!1||n===`data-only`||!e.ssr,ai=v.memo(function({routeId:e}){let t=Xn();return oi(t,Cr(t.stores.getMatchStore(e)))});function oi(e,t){let n=e.routesById[t.routeId],r=ni(e,n),i=n.options.errorComponent??e.options.defaultErrorComponent,a=n.options.onCatch??e.options.defaultOnCatch,o=n.isRoot?n.options.notFoundComponent??e.options.notFoundRoute?.options.component:n.options.notFoundComponent,s=t.ssr===!1||t.ssr===`data-only`,c=ii(e,n,t.ssr)&&(n.options.wrapInSuspense??r??(n.options.errorComponent?.preload||s)),l=(0,P.jsx)(si,{match:t});s&&(l=(0,P.jsx)(Kn,{fallback:r,children:l})),o&&(l=(0,P.jsx)($r,{fallback:e=>{if(e.routeId??=t.routeId,e.routeId!==t.routeId)throw e;return v.createElement(o,e)},children:l})),i&&(l=(0,P.jsx)(Hn,{getResetKey:()=>t,errorComponent:i,onCatch:(e,n)=>{if(j(e))throw e.routeId??=t.routeId,e;a?.(e,n)},children:l})),c&&(l=(0,P.jsx)(v.Suspense,{fallback:r,children:l}));let u=n.isRoot&&n.options.shellComponent;return u?(0,P.jsx)(Qn.Provider,{value:t.routeId,children:(0,P.jsxs)(u,{children:[l,null]})}):(0,P.jsxs)(Qn.Provider,{value:t.routeId,children:[l,null]})}var si=v.memo(function({match:e}){let t=Xn(),n=e.routeId,r=t.routesById[n],i=v.useMemo(()=>{let i=(r.options.remountDeps??t.options.defaultRemountDeps)?.({routeId:n,loaderDeps:e.loaderDeps,params:e._strictParams,search:e._strictSearch});return i?JSON.stringify(i):void 0},[n,e.loaderDeps,e._strictParams,e._strictSearch,r.options.remountDeps,t.options.defaultRemountDeps]),a=v.useMemo(()=>{let e=r.options.component??t.options.defaultComponent;return e?(0,P.jsx)(e,{},i):(0,P.jsx)(ci,{})},[i,r.options.component,t.options.defaultComponent]);if(e.status===`pending`){if(t.ssr&&!ii(t,r,e.ssr))return a;if(t._tx)throw t._tx[5];return ni(t,r)}if(e.status===`notFound`)return ti(t,r,e.error);if(e.status===`error`)throw e.error;return a}),ci=v.memo(function(){let e=Xn(),t=v.useContext(Qn),n,r,i;{let a=e.stores.getMatchStore(t);[n,r]=Cr(a,e=>[!!e._notFound,e.error],{compare:ri}),i=Cr(e.stores.ids,e=>e[e.indexOf(t)+1])}if(n)return ti(e,e.routesById[t],r);if(!i)return null;let a=(0,P.jsx)(ai,{routeId:i});return t===`__root__`?(0,P.jsx)(v.Suspense,{fallback:ni(e),children:a}):a});function li(e,t){let n=e[1];e.length=0,n?.(t)}function ui({t:e}){let t=Xn(),n=t._rendered??=[];return t.startTransition=(r,i)=>new Promise(a=>{li(n,!1),n.push(i,a),e(t),v.startTransition(r)}),y(()=>{let e=t.history.subscribe(t.load);t.updateLatestLocation();let r=t.latestLocation,i=t.buildLocation({to:r.pathname,search:!0,params:!0,hash:!0,state:!0,_includeValidateSearch:!0});if(de(r.publicHref)!==de(i.publicHref))return t.commitLocation({...i,replace:!0,ignoreBlocker:!0}),e;let a=t.stores.resolvedLocation.get();return a?.href===r.href&&a.state.__TSR_key===r.state.__TSR_key?n.push(t.stores.matches.get(),e=>{e&&t.emit({type:`onRendered`,...kt(a,a)})}):t._tx||t.load({sync:!0}).catch(console.error),e},[t,t.history]),null}function di(){let e=Xn(),t=e.routesById[Be],n=ni(e,t),r=(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(ui,{t:v.useState()[1]}),e.ssr?(0,P.jsx)(fi,{}):(0,P.jsx)(v.Suspense,{fallback:n,children:(0,P.jsx)(fi,{})})]});return e.options.InnerWrap?(0,P.jsx)(e.options.InnerWrap,{children:r}):r}function fi(){let e=Xn(),t=e._rendered,n=Cr(e.stores.matches,e=>t[0]??e),r=n[0],i=r?.routeId;y(()=>{t[0]===n&&li(t,!0)},[t,n]);let a=i?(0,P.jsx)(ai,{routeId:i}):null;return e.options.disableGlobalCatchBoundary?a:(0,P.jsx)(Hn,{getResetKey:()=>r,onCatch:void 0,children:a})}var pi=e=>({createMutableStore:gr,createReadonlyStore:gr,batch:pr}),mi=e=>new hi(e),hi=class extends Nt{constructor(e){super(e,pi)}};function gi({router:e,children:t,...n}){C(n)&&e.update({...e.options,...n,context:{...e.options.context,...n.context}});let r=(0,P.jsx)(Yn.Provider,{value:e,children:t});return e.options.Wrap?(0,P.jsx)(e.options.Wrap,{children:r}):r}function _i({router:e,...t}){return(0,P.jsx)(gi,{router:e,...t,children:(0,P.jsx)(di,{})})}function vi(e){let t=Xn({warn:e?.router===void 0}),n=e?.router||t;return Cr(n.stores.__store,Tr(e,n))}var yi=e=>e?.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase();function bi(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:yi(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var xi=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},Si=e=>{let t=xi(e);return t.charAt(0).toUpperCase()+t.slice(1)},Ci=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),wi={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function Ti(e){return e!=null}function Ei(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??wi.width,a=e.size??e.height??wi.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?Ci(...c):Ci(`lucide`,...s,...c),u=t.absoluteStrokeWidth?Number(t.strokeWidth??wi[`stroke-width`])*Number(e.size??e.width??wi.width)/Number(t.size??t.width??wi.width):t.strokeWidth??wi[`stroke-width`];return[`svg`,{...Object.entries(wi).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&Ti(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&Ti(t.width)&&{[r(`width`)]:t.width},...`height`in t&&Ti(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function Di(e,t={}){return Ei(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var Oi=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},ki=(0,v.createContext)({}),Ai=()=>(0,v.useContext)(ki),ji=(0,v.forwardRef)(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:m=2,absoluteStrokeWidth:h=!1,nonScalingStroke:g=!1,color:_=`currentColor`,className:y=``}=Ai()??{},b=!!c||Oi(d),[x,S,C=[]]=Di(u,{color:e??_,width:n??t??p,height:r??t??p,strokeWidth:i??m,absoluteStrokeWidth:a??h,nonScalingStroke:o??g,className:Ci(y,s),hasA11yProp:b,attributes:d});return(0,v.createElement)(x,{ref:f,...S},[...C.map(([e,t])=>(0,v.createElement)(e,t)),...Array.isArray(c)?c:[c]])});function Mi(e,t=[],n=[]){let r=typeof e==`string`?bi(e,t,n):e,i=(0,v.forwardRef)(({className:e,...t},n)=>(0,v.createElement)(ji,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=Si(r.name)),i}var Ni={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]};Ni.node;var Pi=Mi(Ni),Fi={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};Fi.node;var Ii=Mi(Fi),Li={name:`arrow-up-right`,size:24,node:[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]};Li.node;var Ri=Mi(Li),zi={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};zi.node;var Bi=Mi(zi),Vi={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]};Vi.node;var Hi=Mi(Vi),Ui={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]};Ui.node;var Wi=Mi(Ui),Gi={name:`chevrons-left-right`,size:24,node:[[`path`,{d:`m9 7-5 5 5 5`,key:`j5w590`}],[`path`,{d:`m15 7 5 5-5 5`,key:`1bl6da`}]]};Gi.node;var Ki=Mi(Gi),qi={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]};qi.node;var Ji=Mi(qi),Yi={name:`download`,size:24,node:[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]};Yi.node;var Xi=Mi(Yi),Zi={name:`file-text`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10 9H8`,key:`b1mrlr`}],[`path`,{d:`M16 13H8`,key:`t4e002`}],[`path`,{d:`M16 17H8`,key:`z1uh3a`}]]};Zi.node;var Qi=Mi(Zi),$i={name:`hash`,size:24,node:[[`line`,{x1:`4`,x2:`20`,y1:`9`,y2:`9`,key:`4lhtct`}],[`line`,{x1:`4`,x2:`20`,y1:`15`,y2:`15`,key:`vyu0kd`}],[`line`,{x1:`10`,x2:`8`,y1:`3`,y2:`21`,key:`1ggp8o`}],[`line`,{x1:`16`,x2:`14`,y1:`3`,y2:`21`,key:`weycgp`}]]};$i.node;var ea=Mi($i),ta={name:`list-filter`,size:24,node:[[`path`,{d:`M2 5h20`,key:`1fs1ex`}],[`path`,{d:`M6 12h12`,key:`8npq4p`}],[`path`,{d:`M9 19h6`,key:`456am0`}]]};ta.node;var na=Mi(ta),ra={name:`menu`,size:24,node:[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]};ra.node;var ia=Mi(ra),aa={name:`monitor`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`,key:`48i651`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`,key:`1svkeh`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`,key:`vw1qmm`}]]};aa.node;var oa=Mi(aa),sa={name:`moon`,size:24,node:[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]};sa.node;var ca=Mi(sa),I={name:`pencil`,size:24,node:[[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}],[`path`,{d:`m15 5 4 4`,key:`1mk7zo`}]]};I.node;var la=Mi(I),ua={name:`play`,size:24,node:[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`,key:`10ikf1`}]]};ua.node;var da=Mi(ua),fa={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};fa.node;var pa=Mi(fa),ma={name:`square-code`,size:24,node:[[`path`,{d:`m10 9-3 3 3 3`,key:`1oro0q`}],[`path`,{d:`m14 15 3-3-3-3`,key:`bz13h7`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}]],aliases:[`code-square`]};ma.node,Mi(ma);var ha={name:`sun`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]};ha.node;var ga=Mi(ha),_a={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};_a.node;var va=Mi(_a),ya=_(),ba=Object.defineProperty,xa=(e,t)=>ba(e,`name`,{value:t,configurable:!0});function Sa(e,t){if(typeof e==`function`)return e(t);e!=null&&(e.current=t)}xa(Sa,`setRef`);function Ca(...e){return t=>{let n=!1,r=e.map(e=>{let r=Sa(e,t);return!n&&typeof r==`function`&&(n=!0),r});if(n)return()=>{for(let t=0;t<r.length;t++){let n=r[t];typeof n==`function`?n():Sa(e[t],null)}}}}xa(Ca,`composeRefs`);function wa(...e){return v.useCallback(Ca(...e),e)}xa(wa,`useComposedRefs`);var Ta=l(h(),1),Ea=Object.defineProperty,Da=(e,t)=>Ea(e,`name`,{value:t,configurable:!0});function Oa(e){let t=v.forwardRef((t,n)=>{let{children:r,...i}=t,a=null,o=!1,s=[];r=za(r),v.Children.forEach(r,e=>{if(Fa(e)){o=!0;let t=e,n=`child`in t.props?t.props.child:t.props.children;for(;La(n)&&typeof Ua==`function`;)n=Ua(n._payload);a=Ma(t,n),s.push(a?.props?.children)}else s.push(e)}),a?a=v.cloneElement(a,void 0,s):!o&&v.Children.count(r)===1&&v.isValidElement(r)&&(a=r);let c=a?Pa(a):void 0,l=wa(n,c);if(!a){if(r||r===0)throw Error(o?Ha(e):Va(e));return r}let u=Na(i,a.props??{});return a.type!==v.Fragment&&(u.ref=n?l:c),v.cloneElement(a,u)});return t.displayName=`${e}.Slot`,t}Da(Oa,`createSlot`);var ka=Oa(`Slot`),Aa=Symbol.for(`radix.slottable`);function ja(e){let t=Da(e=>`child`in e?e.children(e.child):e.children,`Slottable`);return t.displayName=`${e}.Slottable`,t.__radixId=Aa,t}Da(ja,`createSlottable`);var Ma=Da((e,t)=>`child`in e.props?v.isValidElement(t)?v.cloneElement(t,void 0,e.props.children(t.props.children)):null:v.isValidElement(t)?t:null,`getSlottableElementFromSlottable`);function Na(e,t){let n={...t};for(let r in t){let i=e[r],a=t[r];/^on[A-Z]/.test(r)?i&&a?n[r]=(...e)=>{let t=a(...e);return i(...e),t}:i&&(n[r]=i):r===`style`?n[r]={...i,...a}:r===`className`?n[r]=[i,a].filter(Boolean).join(` `):r===`aria-describedby`&&(n[r]=Ba(a,i))}return{...e,...n}}Da(Na,`mergeProps`);function Pa(e){let t=Object.getOwnPropertyDescriptor(e.props,`ref`)?.get,n=t&&`isReactWarning`in t&&t.isReactWarning;return n?e.ref:(t=Object.getOwnPropertyDescriptor(e,`ref`)?.get,n=t&&`isReactWarning`in t&&t.isReactWarning,n?e.props.ref:e.props.ref||e.ref)}Da(Pa,`getElementRef`);function Fa(e){return v.isValidElement(e)&&typeof e.type==`function`&&`__radixId`in e.type&&e.type.__radixId===Aa}Da(Fa,`isSlottable`);var Ia=Symbol.for(`react.lazy`);function La(e){return typeof e==`object`&&!!e&&`$$typeof`in e&&e.$$typeof===Ia&&`_payload`in e&&Ra(e._payload)}Da(La,`isLazyComponent`);function Ra(e){return typeof e==`object`&&!!e&&`then`in e}Da(Ra,`isPromiseLike`);function za(e){let t=e;for(;La(t)&&typeof Ua==`function`;)t=Ua(t._payload);return t}Da(za,`useUnwrappedLazy`);function Ba(...e){let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of String(n).trim().split(/\s+/))e&&t.add(e);return t.size>0?Array.from(t).join(` `):void 0}Da(Ba,`concatAriaDescribedby`);var Va=Da(e=>`${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,`createSlotError`),Ha=Da(e=>`${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,`createSlottableError`),Ua=v.use,Wa=Object.defineProperty,Ga=(e,t)=>Wa(e,`name`,{value:t,configurable:!0}),Ka=[`a`,`button`,`div`,`form`,`h2`,`h3`,`img`,`input`,`label`,`li`,`nav`,`ol`,`p`,`select`,`span`,`svg`,`ul`].reduce((e,t)=>{let n=Oa(`Primitive.${t}`),r=v.forwardRef((e,r)=>{let{asChild:i,...a}=e,o=i?n:t;return typeof window<`u`&&(window[Symbol.for(`radix-ui`)]=!0),(0,P.jsx)(o,{...a,ref:r})});return r.displayName=`Primitive.${t}`,{...e,[t]:r}},{});function qa(e,t){e&&Ta.flushSync(()=>e.dispatchEvent(t))}Ga(qa,`dispatchDiscreteCustomEvent`);var Ja=Object.defineProperty,Ya=(e,t)=>Ja(e,`name`,{value:t,configurable:!0});function Xa(e,t){let n=v.createContext(t);n.displayName=e+`Context`;let r=Ya(e=>{let{children:t,...r}=e,i=v.useMemo(()=>r,Object.values(r));return(0,P.jsx)(n.Provider,{value:i,children:t})},`Provider`);r.displayName=e+`Provider`;function i(r,i={}){let{optional:a=!1}=i,o=v.useContext(n);if(o)return o;if(t!==void 0)return t;if(!a)throw Error(`\`${r}\` must be used within \`${e}\``)}return Ya(i,`useContext`),[r,i]}Ya(Xa,`createContext`);function Za(e,t=[]){let n=[];function r(t,r){let i=v.createContext(r);i.displayName=t+`Context`;let a=n.length;n=[...n,r];let o=Ya(t=>{let{scope:n,children:r,...o}=t,s=n?.[e]?.[a]||i,c=v.useMemo(()=>o,Object.values(o));return(0,P.jsx)(s.Provider,{value:c,children:r})},`Provider`);o.displayName=t+`Provider`;function s(n,o,s={}){let{optional:c=!1}=s,l=o?.[e]?.[a]||i,u=v.useContext(l);if(u)return u;if(r!==void 0)return r;if(!c)throw Error(`\`${n}\` must be used within \`${t}\``)}return Ya(s,`useContext`),[o,s]}Ya(r,`createContext`);let i=Ya(()=>{let t=n.map(e=>v.createContext(e));return Ya(function(n){let r=n?.[e]||t;return v.useMemo(()=>({[`__scope${e}`]:{...n,[e]:r}}),[n,r])},`useScope`)},`createScope`);return i.scopeName=e,[r,Qa(i,...t)]}Ya(Za,`createContextScope`);function Qa(...e){let t=e[0];if(e.length===1)return t;let n=Ya(()=>{let n=e.map(e=>({useScope:e(),scopeName:e.scopeName}));return Ya(function(e){let r=n.reduce((t,{useScope:n,scopeName:r})=>{let i=n(e)[`__scope${r}`];return{...t,...i}},{});return v.useMemo(()=>({[`__scope${t.scopeName}`]:r}),[r])},`useComposedScopes`)},`createScope`);return n.scopeName=t.scopeName,n}Ya(Qa,`composeContextScopes`);var $a=globalThis?.document?v.useLayoutEffect:()=>{},eo=Object.defineProperty,to=(e,t)=>eo(e,`name`,{value:t,configurable:!0}),no=!!(typeof window<`u`&&window.document&&window.document.createElement);function ro(e,t,{checkForDefaultPrevented:n=!0}={}){return to(function(r){if(e?.(r),n===!1||!r||!r.defaultPrevented)return t?.(r)},`handleEvent`)}to(ro,`composeEventHandlers`);function io(e){if(!no)throw Error(`Cannot access window outside of the DOM`);return e?.ownerDocument?.defaultView??window}to(io,`getOwnerWindow`);function ao(e){if(!no)throw Error(`Cannot access document outside of the DOM`);return e?.ownerDocument??document}to(ao,`getOwnerDocument`);function oo(e,t=!1){let{activeElement:n}=ao(e);if(!n?.nodeName)return null;if(so(n)&&n.contentDocument)return oo(n.contentDocument.body,t);if(t){let e=n.getAttribute(`aria-activedescendant`);if(e){let t=ao(n).getElementById(e);if(t)return t}}return n}to(oo,`getActiveElement`);function so(e){return e.tagName===`IFRAME`}to(so,`isFrame`);var co=Object.defineProperty,lo=(e,t)=>co(e,`name`,{value:t,configurable:!0}),uo=v.useEffectEvent,fo=v.useInsertionEffect;function po(e){if(typeof uo==`function`)return uo(e);let t=v.useRef(()=>{throw Error(`Cannot call an event handler while rendering.`)});return typeof fo==`function`?fo(()=>{t.current=e}):$a(()=>{t.current=e}),v.useMemo(()=>((...e)=>t.current?.(...e)),[])}lo(po,`useEffectEvent`);var mo=Object.defineProperty,ho=(e,t)=>mo(e,`name`,{value:t,configurable:!0}),go=v.useInsertionEffect||$a;function _o({prop:e,defaultProp:t,onChange:n=ho(()=>{},`onChange`),caller:r}){let[i,a,o]=vo({defaultProp:t,onChange:n}),s=e!==void 0;return[s?e:i,v.useCallback(t=>{if(s){let n=yo(t)?t(e):t;n!==e&&o.current?.(n)}else a(t)},[s,e,a,o])]}ho(_o,`useControllableState`);function vo({defaultProp:e,onChange:t}){let[n,r]=v.useState(e),i=v.useRef(n),a=v.useRef(t);return go(()=>{a.current=t},[t]),v.useEffect(()=>{i.current!==n&&(a.current?.(n),i.current=n)},[n,i]),[n,r,a]}ho(vo,`useUncontrolledState`);function yo(e){return typeof e==`function`}ho(yo,`isFunction`);var bo=Symbol(`RADIX:SYNC_STATE`);function xo(e,t,n,r){let{prop:i,defaultProp:a,onChange:o,caller:s}=t,c=i!==void 0,l=po(o),u=[{...n,state:a}];r&&u.push(r);let[d,f]=v.useReducer((t,n)=>{if(n.type===bo)return{...t,state:n.state};let r=e(t,n);return c&&!Object.is(r.state,t.state)&&l(r.state),r},...u),p=d.state,m=v.useRef(p);v.useEffect(()=>{m.current!==p&&(m.current=p,c||l(p))},[p,m,c]);let h=v.useMemo(()=>i===void 0?d:{...d,state:i},[d,i]);return v.useEffect(()=>{c&&!Object.is(i,d.state)&&f({type:bo,state:i})},[i,d.state,c]),[h,f]}ho(xo,`useControllableStateReducer`);var So=Object.defineProperty,Co=(e,t)=>So(e,`name`,{value:t,configurable:!0});function wo(e,t){return v.useReducer((e,n)=>t[e][n]??e,e)}Co(wo,`useStateMachine`);var To=Co(e=>{let{present:t,children:n}=e,r=Eo(t),i=typeof n==`function`?n({present:r.isPresent}):v.Children.only(n),a=Oo(r.ref,Ao(i));return typeof n==`function`||r.isPresent?v.cloneElement(i,{ref:a}):null},`Presence`);function Eo(e){let[t,n]=v.useState(),r=v.useRef(null),i=v.useRef(e),a=v.useRef(`none`),o=v.useRef(void 0),[s,c]=wo(e?`mounted`:`unmounted`,{mounted:{UNMOUNT:`unmounted`,ANIMATION_OUT:`unmountSuspended`},unmountSuspended:{MOUNT:`mounted`,ANIMATION_END:`unmounted`},unmounted:{MOUNT:`mounted`}});return v.useEffect(()=>{s===`mounted`?(a.current=o.current??ko(r.current),o.current=void 0):a.current=`none`},[s]),$a(()=>{let t=r.current,n=i.current;if(n!==e){let r=a.current,s=ko(t);e?(o.current=s,c(`MOUNT`)):s===`none`||t?.display===`none`?c(`UNMOUNT`):c(n&&r!==s?`ANIMATION_OUT`:`UNMOUNT`),i.current=e}},[e,c]),$a(()=>{if(t){let e,n=t.ownerDocument.defaultView??window,o=Co(a=>{let o=ko(r.current).includes(CSS.escape(a.animationName));if(a.target===t&&o&&(c(`ANIMATION_END`),!i.current)){let r=t.style.animationFillMode;t.style.animationFillMode=`forwards`,e=n.setTimeout(()=>{t.style.animationFillMode===`forwards`&&(t.style.animationFillMode=r)})}},`handleAnimationEnd`),s=Co(e=>{e.target===t&&(a.current=ko(r.current))},`handleAnimationStart`);return t.addEventListener(`animationstart`,s),t.addEventListener(`animationcancel`,o),t.addEventListener(`animationend`,o),()=>{n.clearTimeout(e),t.removeEventListener(`animationstart`,s),t.removeEventListener(`animationcancel`,o),t.removeEventListener(`animationend`,o)}}c(`ANIMATION_END`)},[t,c]),{isPresent:[`mounted`,`unmountSuspended`].includes(s),ref:v.useCallback(e=>{if(e){let t=getComputedStyle(e);r.current=t,o.current=ko(t)}else r.current=null;n(e)},[])}}Co(Eo,`usePresence`);function Do(e,t){if(typeof e==`function`)return e(t);e!=null&&(e.current=t)}Co(Do,`setRef`);function Oo(...e){let t=v.useRef(e);return t.current=e,v.useCallback(e=>{let n=t.current,r=!1,i=n.map(t=>{let n=Do(t,e);return!r&&typeof n==`function`&&(r=!0),n});if(r)return()=>{for(let e=0;e<i.length;e++){let t=i[e];typeof t==`function`?t():Do(n[e],null)}}},[])}Co(Oo,`useStableComposedRefs`);function ko(e){return e?.animationName||`none`}Co(ko,`getAnimationName`);function Ao(e){let t=Object.getOwnPropertyDescriptor(e.props,`ref`)?.get,n=t&&`isReactWarning`in t&&t.isReactWarning;return n?e.ref:(t=Object.getOwnPropertyDescriptor(e,`ref`)?.get,n=t&&`isReactWarning`in t&&t.isReactWarning,n?e.props.ref:e.props.ref||e.ref)}Co(Ao,`getElementRef`);var jo=Object.defineProperty,Mo=(e,t)=>jo(e,`name`,{value:t,configurable:!0}),No=v.useId||(()=>void 0),Po=0;function Fo(e){let[t,n]=v.useState(No());return $a(()=>{e||n(e=>e??String(Po++))},[e]),e||(t?`radix-${t}`:``)}Mo(Fo,`useId`);var Io=Object.defineProperty,Lo=(e,t)=>Io(e,`name`,{value:t,configurable:!0}),Ro=`Collapsible`,[zo,Bo]=Za(Ro),[Vo,Ho]=zo(Ro),Uo=v.forwardRef(Lo(function(e,t){let{__scopeCollapsible:n,open:r,defaultOpen:i,disabled:a,onOpenChange:o,...s}=e,[c,l]=_o({prop:r,defaultProp:i??!1,onChange:o,caller:Ro});return(0,P.jsx)(Vo,{scope:n,disabled:a,contentId:Fo(),open:c,onOpenToggle:v.useCallback(()=>l(e=>!e),[l]),children:(0,P.jsx)(Ka.div,{"data-state":Jo(c),"data-disabled":a?``:void 0,...s,ref:t})})},`Collapsible`)),Wo=`CollapsibleTrigger`,Go=v.forwardRef(Lo(function(e,t){let{__scopeCollapsible:n,...r}=e,i=Ho(Wo,n);return(0,P.jsx)(Ka.button,{type:`button`,"aria-controls":i.open?i.contentId:void 0,"aria-expanded":i.open||!1,"data-state":Jo(i.open),"data-disabled":i.disabled?``:void 0,disabled:i.disabled,...r,ref:t,onClick:ro(e.onClick,i.onOpenToggle)})},`CollapsibleTrigger`)),Ko=`CollapsibleContent`,L=v.forwardRef(Lo(function(e,t){let{forceMount:n,...r}=e,i=Ho(Ko,e.__scopeCollapsible);return(0,P.jsx)(To,{present:n||i.open,children:({present:e})=>(0,P.jsx)(qo,{...r,ref:t,present:e})})},`CollapsibleContent`)),qo=v.forwardRef(Lo(function(e,t){let{__scopeCollapsible:n,present:r,children:i,...a}=e,o=Ho(Ko,n),[s,c]=v.useState(r),l=v.useRef(null),u=wa(t,l),d=v.useRef(0),f=d.current,p=v.useRef(0),m=p.current,h=o.open||s,g=v.useRef(h),_=v.useRef(void 0);return v.useEffect(()=>{let e=requestAnimationFrame(()=>g.current=!1);return()=>cancelAnimationFrame(e)},[]),$a(()=>{let e=l.current;if(e){_.current=_.current||{transitionDuration:e.style.transitionDuration,animationName:e.style.animationName},e.style.transitionDuration=`0s`,e.style.animationName=`none`;let t=e.getBoundingClientRect();d.current=t.height,p.current=t.width,g.current||(e.style.transitionDuration=_.current.transitionDuration,e.style.animationName=_.current.animationName),c(r)}},[o.open,r]),(0,P.jsx)(Ka.div,{"data-state":Jo(o.open),"data-disabled":o.disabled?``:void 0,id:o.contentId,hidden:!h,...a,ref:u,style:{"--radix-collapsible-content-height":f?`${f}px`:void 0,"--radix-collapsible-content-width":m?`${m}px`:void 0,...e.style},children:h&&i})},`CollapsibleContentImpl`));function Jo(e){return e?`open`:`closed`}Lo(Jo,`getState`);var Yo=Object.defineProperty,Xo=(e,t)=>Yo(e,`name`,{value:t,configurable:!0}),Zo={LTR:`ltr`,RTL:`rtl`},Qo=v.createContext(void 0);function $o(e){let t=v.useContext(Qo);return e||t||Zo.LTR}Xo($o,`useDirection`);var es=Object.defineProperty,ts=(e,t)=>es(e,`name`,{value:t,configurable:!0}),ns=v.useInsertionEffect;function rs(e){let t=v.useRef(e);return typeof ns==`function`?ns(()=>{t.current=e}):$a(()=>{t.current=e}),v.useMemo(()=>((...e)=>t.current?.(...e)),[])}ts(rs,`useCallbackRef`);var is=Object.defineProperty,as=(e,t)=>is(e,`name`,{value:t,configurable:!0}),os=`dismissableLayer.update`,ss=`dismissableLayer.pointerDownOutside`,cs=`dismissableLayer.focusOutside`,ls,us=v.createContext({layers:new Set,layersWithOutsidePointerEventsDisabled:new Set,branches:new Set,dismissableSurfaces:new Set}),ds=v.forwardRef(as(function(e,t){let{disableOutsidePointerEvents:n=!1,deferPointerDownOutside:r=!1,onEscapeKeyDown:i,onPointerDownOutside:a,onFocusOutside:o,onInteractOutside:s,onDismiss:c,...l}=e,u=v.useContext(us),[d,f]=v.useState(null),p=d?.ownerDocument??globalThis?.document,[,m]=v.useState({}),h=wa(t,f),g=Array.from(u.layers),[_]=[...u.layersWithOutsidePointerEventsDisabled].slice(-1),y=_?g.indexOf(_):-1,b=d?g.indexOf(d):-1,x=u.layersWithOutsidePointerEventsDisabled.size>0,S=b>=y,C=v.useRef(!1),w=ms(e=>{a?.(e),s?.(e),e.defaultPrevented||c?.()},{ownerDocument:p,deferPointerDownOutside:r,isDeferredPointerDownOutsideRef:C,dismissableSurfaces:u.dismissableSurfaces,shouldHandlePointerDownOutside:v.useCallback(e=>{if(!(e instanceof Node))return!1;let t=[...u.branches].some(t=>t.contains(e));return S&&!t},[u.branches,S])}),T=hs(e=>{if(r&&C.current)return;let t=e.target;[...u.branches].some(e=>e.contains(t))||(o?.(e),s?.(e),e.defaultPrevented||c?.())},p),E=d?b===g.length-1:!1,D=rs(e=>{e.key===`Escape`&&(i?.(e),!e.defaultPrevented&&c&&(e.preventDefault(),c()))});return v.useEffect(()=>{if(E)return p.addEventListener(`keydown`,D,{capture:!0}),()=>p.removeEventListener(`keydown`,D,{capture:!0})},[p,E,D]),v.useEffect(()=>{if(d)return n&&(u.layersWithOutsidePointerEventsDisabled.size===0&&(ls=p.body.style.pointerEvents,p.body.style.pointerEvents=`none`),u.layersWithOutsidePointerEventsDisabled.add(d)),u.layers.add(d),gs(),()=>{n&&(u.layersWithOutsidePointerEventsDisabled.delete(d),u.layersWithOutsidePointerEventsDisabled.size===0&&(p.body.style.pointerEvents=ls))}},[d,p,n,u]),v.useEffect(()=>()=>{d&&(u.layers.delete(d),u.layersWithOutsidePointerEventsDisabled.delete(d),gs())},[d,u]),v.useEffect(()=>{let e=as(()=>m({}),`handleUpdate`);return document.addEventListener(os,e),()=>document.removeEventListener(os,e)},[]),(0,P.jsx)(Ka.div,{...l,ref:h,style:{pointerEvents:x?S?`auto`:`none`:void 0,...e.style},onFocusCapture:ro(e.onFocusCapture,T.onFocusCapture),onBlurCapture:ro(e.onBlurCapture,T.onBlurCapture),onPointerDownCapture:ro(e.onPointerDownCapture,w.onPointerDownCapture)})},`DismissableLayer`));function fs(){let e=v.useContext(us),[t,n]=v.useState(null);return v.useEffect(()=>{if(t)return e.dismissableSurfaces.add(t),()=>{e.dismissableSurfaces.delete(t)}},[t,e.dismissableSurfaces]),n}as(fs,`useDismissableLayerSurface`);var ps=as(()=>!0,`IS_TRUE`);function ms(e,t){let{ownerDocument:n=globalThis?.document,deferPointerDownOutside:r=!1,isDeferredPointerDownOutsideRef:i,dismissableSurfaces:a,shouldHandlePointerDownOutside:o=ps}=t,s=rs(e),c=v.useRef(!1),l=v.useRef(!1),u=v.useRef(new Map),d=v.useRef(()=>{});return v.useEffect(()=>{function e(){l.current=!1,i.current=!1,u.current.clear()}as(e,`resetOutsideInteraction`);function t(){return Array.from(u.current.values()).some(Boolean)}as(t,`isOutsideInteractionIntercepted`);function f(e){if(!l.current)return;let t=e.target;t instanceof Node&&[...a].some(e=>e.contains(t))||u.current.set(e.type,!0),e.type===`click`&&window.setTimeout(()=>{l.current&&d.current()},0)}as(f,`handleInteractionCapture`);function p(e){l.current&&u.current.set(e.type,!1)}as(p,`handleInteractionBubble`);let m=as(a=>{if(a.target&&!c.current){let f=function(){n.removeEventListener(`click`,d.current);let r=t();e(),r||_s(ss,s,p,{discrete:!0})};if(as(f,`handleAndDispatchPointerDownOutsideEvent`),!o(a.target)){n.removeEventListener(`click`,d.current),e(),c.current=!1;return}let p={originalEvent:a};l.current=!0,i.current=r&&a.button===0,u.current.clear(),!r||a.button!==0?f():(n.removeEventListener(`click`,d.current),d.current=f,n.addEventListener(`click`,d.current,{once:!0}))}else n.removeEventListener(`click`,d.current),e();c.current=!1},`handlePointerDown`),h=[`pointerup`,`mousedown`,`mouseup`,`touchstart`,`touchend`,`click`];for(let e of h)n.addEventListener(e,f,!0),n.addEventListener(e,p);let g=window.setTimeout(()=>{n.addEventListener(`pointerdown`,m)},0);return()=>{window.clearTimeout(g),n.removeEventListener(`pointerdown`,m),n.removeEventListener(`click`,d.current);for(let e of h)n.removeEventListener(e,f,!0),n.removeEventListener(e,p)}},[n,s,r,i,a,o]),{onPointerDownCapture:as(()=>c.current=!0,`onPointerDownCapture`)}}as(ms,`usePointerDownOutside`);function hs(e,t=globalThis?.document){let n=rs(e),r=v.useRef(!1);return v.useEffect(()=>{let e=as(e=>{e.target&&!r.current&&_s(cs,n,{originalEvent:e},{discrete:!1})},`handleFocus`);return t.addEventListener(`focusin`,e),()=>t.removeEventListener(`focusin`,e)},[t,n]),{onFocusCapture:as(()=>r.current=!0,`onFocusCapture`),onBlurCapture:as(()=>r.current=!1,`onBlurCapture`)}}as(hs,`useFocusOutside`);function gs(){let e=new CustomEvent(os);document.dispatchEvent(e)}as(gs,`dispatchUpdate`);function _s(e,t,n,{discrete:r}){let i=n.originalEvent.target,a=new CustomEvent(e,{bubbles:!1,cancelable:!0,detail:n});t&&i.addEventListener(e,t,{once:!0}),r?qa(i,a):i.dispatchEvent(a)}as(_s,`handleAndDispatchCustomEvent`);var vs=Object.defineProperty,ys=(e,t)=>vs(e,`name`,{value:t,configurable:!0}),bs=`focusScope.autoFocusOnMount`,xs=`focusScope.autoFocusOnUnmount`,Ss={bubbles:!1,cancelable:!0},Cs=v.forwardRef(ys(function(e,t){let{loop:n=!1,trapped:r=!1,branches:i,onMountAutoFocus:a,onUnmountAutoFocus:o,...s}=e,[c,l]=v.useState(null),u=rs(a),d=rs(o),f=v.useRef(null),p=wa(t,l),m=v.useRef(i);v.useEffect(()=>{m.current=i});let h=v.useCallback(e=>e?c?.contains(e)?!0:!!m.current?.some(t=>t.contains(e)):!1,[c]),g=v.useRef({paused:!1,pause(){this.paused=!0},resume(){this.paused=!1}}).current;v.useEffect(()=>{if(r){let e=function(e){if(g.paused||!c)return;let t=e.target;h(t)?f.current=t:Ps(f.current,{select:!0})},t=function(e){if(g.paused||!c)return;let t=e.relatedTarget;t!==null&&(h(t)||Ps(f.current,{select:!0}))},n=function(e){if(document.activeElement===document.body)for(let t of e)t.removedNodes.length>0&&Ps(c)};ys(e,`handleFocusIn`),ys(t,`handleFocusOut`),ys(n,`handleMutations`),document.addEventListener(`focusin`,e),document.addEventListener(`focusout`,t);let r=new MutationObserver(n);return c&&r.observe(c,{childList:!0,subtree:!0}),()=>{document.removeEventListener(`focusin`,e),document.removeEventListener(`focusout`,t),r.disconnect()}}},[r,c,g.paused,h]),v.useEffect(()=>{if(c){Fs.add(g);let e=document.activeElement;if(!c.contains(e)){let t=new CustomEvent(bs,Ss);c.addEventListener(bs,u),c.dispatchEvent(t),t.defaultPrevented||(Os(Rs(As(c)),{select:!0}),document.activeElement===e&&Ps(c))}return()=>{c.removeEventListener(bs,u);let t=c.ownerDocument,n=CustomEvent;setTimeout(()=>{let r=new n(xs,Ss);c.addEventListener(xs,d),c.dispatchEvent(r),r.defaultPrevented||Ps(e??t.body,{select:!0}),c.removeEventListener(xs,d),Fs.remove(g)},0)}}},[c,u,d,g]);let _=v.useCallback(e=>{if(!n&&!r||g.paused)return;let t=e.key===`Tab`&&!e.altKey&&!e.ctrlKey&&!e.metaKey,i=document.activeElement;if(t&&i){let t=e.currentTarget,[r,a]=ks(t);r&&a?!e.shiftKey&&i===a?(e.preventDefault(),n&&Ps(r,{select:!0})):e.shiftKey&&i===r&&(e.preventDefault(),n&&Ps(a,{select:!0})):i===t&&e.preventDefault()}},[n,r,g.paused]);return(0,P.jsx)(Ka.div,{tabIndex:-1,...s,ref:p,onKeyDown:_})},`FocusScope`)),ws=v.createContext(null);function Ts({registry:e,children:t}){return e?(0,P.jsx)(ws.Provider,{value:e,children:t}):t}ys(Ts,`FocusScopeBranchProvider`);function Es(){let[e,t]=v.useState([]);return{nodes:e,registry:v.useMemo(()=>({add:ys(e=>t(t=>t.includes(e)?t:[...t,e]),`add`),remove:ys(e=>t(t=>t.filter(t=>t!==e)),`remove`)}),[])}}ys(Es,`useFocusScopeBranchRegistry`);function Ds(e){let t=v.useContext(ws);v.useEffect(()=>{if(e&&t)return t.add(e),()=>t.remove(e)},[e,t])}ys(Ds,`useFocusScopeBranch`);function Os(e,{select:t=!1}={}){let n=document.activeElement;for(let r of e)if(Ps(r,{select:t}),document.activeElement!==n)return}ys(Os,`focusFirst`);function ks(e){let t=As(e);return[js(t,e),js(t.reverse(),e)]}ys(ks,`getTabbableEdges`);function As(e){let t=[],n=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_ELEMENT,{acceptNode:ys(e=>{let t=e.tagName===`INPUT`&&e.type===`hidden`;return e.disabled||e.hidden||t?NodeFilter.FILTER_SKIP:e.tabIndex>=0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP},`acceptNode`)});for(;n.nextNode();)t.push(n.currentNode);return t}ys(As,`getTabbableCandidates`);function js(e,t){let n=typeof t.checkVisibility==`function`&&t.checkVisibility({checkVisibilityCSS:!0});for(let r of e)if(!(n?!r.checkVisibility({checkVisibilityCSS:!0}):Ms(r,{upTo:t})))return r}ys(js,`findVisible`);function Ms(e,{upTo:t}){if(getComputedStyle(e).visibility===`hidden`)return!0;for(;e;){if(t!==void 0&&e===t)return!1;if(getComputedStyle(e).display===`none`)return!0;e=e.parentElement}return!1}ys(Ms,`isHidden`);function Ns(e){return e.tagName===`INPUT`&&typeof e.select==`function`}ys(Ns,`isSelectableInput`);function Ps(e,{select:t=!1}={}){if(e&&e.focus){let n=(e.ownerDocument??document).activeElement;e.focus({preventScroll:!0}),e!==n&&Ns(e)&&t&&e.select()}}ys(Ps,`focus`);var Fs=Is();function Is(){let e=[];return{add(t){let n=e[0];t!==n&&n?.pause(),e=Ls(e,t),e.unshift(t)},remove(t){e=Ls(e,t),e[0]?.resume()}}}ys(Is,`createFocusScopesStack`);function Ls(e,t){let n=[...e],r=n.indexOf(t);return r!==-1&&n.splice(r,1),n}ys(Ls,`arrayRemove`);function Rs(e){return e.filter(e=>e.tagName!==`A`)}ys(Rs,`removeLinks`);var zs=Object.defineProperty,Bs=v.forwardRef(((e,t)=>zs(e,`name`,{value:t,configurable:!0}))(function(e,t){let{container:n,...r}=e,[i,a]=v.useState(!1);$a(()=>a(!0),[]);let o=n||i&&globalThis?.document?.body;return o?Ta.createPortal((0,P.jsx)(Ka.div,{...r,ref:t}),o):null},`Portal`)),Vs=Object.defineProperty,Hs=(e,t)=>Vs(e,`name`,{value:t,configurable:!0}),Us=0,Ws=null;function Gs(e){return Ks(),e.children}Hs(Gs,`FocusGuards`);function Ks(){v.useEffect(()=>{Ws||={start:qs(),end:qs()};let{start:e,end:t}=Ws;return document.body.firstElementChild!==e&&document.body.insertAdjacentElement(`afterbegin`,e),document.body.lastElementChild!==t&&document.body.insertAdjacentElement(`beforeend`,t),Us++,()=>{Us===1&&(Ws?.start.remove(),Ws?.end.remove(),Ws=null),Us=Math.max(0,Us-1)}},[])}Hs(Ks,`useFocusGuards`);function qs(){let e=document.createElement(`span`);return e.setAttribute(`data-radix-focus-guard`,``),e.tabIndex=0,e.style.outline=`none`,e.style.opacity=`0`,e.style.position=`fixed`,e.style.pointerEvents=`none`,e}Hs(qs,`createFocusGuard`);var Js=function(){return Js=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++)for(var i in t=arguments[n],t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e},Js.apply(this,arguments)};function Ys(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols==`function`)for(var i=0,r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(n[r[i]]=e[r[i]]);return n}function Xs(e,t,n){if(n||arguments.length===2)for(var r=0,i=t.length,a;r<i;r++)(a||!(r in t))&&(a||=Array.prototype.slice.call(t,0,r),a[r]=t[r]);return e.concat(a||Array.prototype.slice.call(t))}var Zs=`right-scroll-bar-position`,Qs=`width-before-scroll-bar`,$s=`with-scroll-bars-hidden`,ec=`--removed-body-scroll-bar-size`;function tc(e,t){return typeof e==`function`?e(t):e&&(e.current=t),e}function nc(e,t){var n=(0,v.useState)(function(){return{value:e,callback:t,facade:{get current(){return n.value},set current(e){var t=n.value;t!==e&&(n.value=e,n.callback(e,t))}}}})[0];return n.callback=t,n.facade}var rc=typeof window<`u`?v.useLayoutEffect:v.useEffect,ic=new WeakMap;function ac(e,t){var n=nc(t||null,function(t){return e.forEach(function(e){return tc(e,t)})});return rc(function(){var t=ic.get(n);if(t){var r=new Set(t),i=new Set(e),a=n.current;r.forEach(function(e){i.has(e)||tc(e,null)}),i.forEach(function(e){r.has(e)||tc(e,a)})}ic.set(n,e)},[e]),n}function oc(e){return e}function sc(e,t){t===void 0&&(t=oc);var n=[],r=!1;return{read:function(){if(r)throw Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");return n.length?n[n.length-1]:e},useMedium:function(e){var i=t(e,r);return n.push(i),function(){n=n.filter(function(e){return e!==i})}},assignSyncMedium:function(e){for(r=!0;n.length;){var t=n;n=[],t.forEach(e)}n={push:function(t){return e(t)},filter:function(){return n}}},assignMedium:function(e){r=!0;var t=[];if(n.length){var i=n;n=[],i.forEach(e),t=n}var a=function(){var n=t;t=[],n.forEach(e)},o=function(){return Promise.resolve().then(a)};o(),n={push:function(e){t.push(e),o()},filter:function(e){return t=t.filter(e),n}}}}}function cc(e){e===void 0&&(e={});var t=sc(null);return t.options=Js({async:!0,ssr:!1},e),t}var lc=function(e){var t=e.sideCar,n=Ys(e,[`sideCar`]);if(!t)throw Error("Sidecar: please provide `sideCar` property to import the right car");var r=t.read();if(!r)throw Error(`Sidecar medium not found`);return v.createElement(r,Js({},n))};lc.isSideCarExport=!0;function uc(e,t){return e.useMedium(t),lc}var dc=cc(),fc=function(){},pc=v.forwardRef(function(e,t){var n=v.useRef(null),r=v.useState({onScrollCapture:fc,onWheelCapture:fc,onTouchMoveCapture:fc}),i=r[0],a=r[1],o=e.forwardProps,s=e.children,c=e.className,l=e.removeScrollBar,u=e.enabled,d=e.shards,f=e.sideCar,p=e.noRelative,m=e.noIsolation,h=e.inert,g=e.allowPinchZoom,_=e.as,y=_===void 0?`div`:_,b=e.gapMode,x=Ys(e,[`forwardProps`,`children`,`className`,`removeScrollBar`,`enabled`,`shards`,`sideCar`,`noRelative`,`noIsolation`,`inert`,`allowPinchZoom`,`as`,`gapMode`]),S=f,C=ac([n,t]),w=Js(Js({},x),i);return v.createElement(v.Fragment,null,u&&v.createElement(S,{sideCar:dc,removeScrollBar:l,shards:d,noRelative:p,noIsolation:m,inert:h,setCallbacks:a,allowPinchZoom:!!g,lockRef:n,gapMode:b}),o?v.cloneElement(v.Children.only(s),Js(Js({},w),{ref:C})):v.createElement(y,Js({},w,{className:c,ref:C}),s))});pc.defaultProps={enabled:!0,removeScrollBar:!0,inert:!1},pc.classNames={fullWidth:Qs,zeroRight:Zs};var mc=function(){if(typeof __webpack_nonce__<`u`)return __webpack_nonce__};function hc(){if(!document)return null;var e=document.createElement(`style`);e.type=`text/css`;var t=mc();return t&&e.setAttribute(`nonce`,t),e}function gc(e,t){e.styleSheet?e.styleSheet.cssText=t:e.appendChild(document.createTextNode(t))}function _c(e){(document.head||document.getElementsByTagName(`head`)[0]).appendChild(e)}var vc=function(){var e=0,t=null;return{add:function(n){e==0&&(t=hc())&&(gc(t,n),_c(t)),e++},remove:function(){e--,!e&&t&&(t.parentNode&&t.parentNode.removeChild(t),t=null)}}},yc=function(){var e=vc();return function(t,n){v.useEffect(function(){return e.add(t),function(){e.remove()}},[t&&n])}},bc=function(){var e=yc();return function(t){var n=t.styles,r=t.dynamic;return e(n,r),null}},xc={left:0,top:0,right:0,gap:0},Sc=function(e){return parseInt(e||``,10)||0},Cc=function(e){var t=window.getComputedStyle(document.body),n=t[e===`padding`?`paddingLeft`:`marginLeft`],r=t[e===`padding`?`paddingTop`:`marginTop`],i=t[e===`padding`?`paddingRight`:`marginRight`];return[Sc(n),Sc(r),Sc(i)]},wc=function(e){if(e===void 0&&(e=`margin`),typeof window>`u`)return xc;var t=Cc(e),n=document.documentElement.clientWidth,r=window.innerWidth;return{left:t[0],top:t[1],right:t[2],gap:Math.max(0,r-n+t[2]-t[0])}},Tc=bc(),Ec=`data-scroll-locked`,Dc=function(e,t,n,r){var i=e.left,a=e.top,o=e.right,s=e.gap;return n===void 0&&(n=`margin`),`
  .${$s} {
   overflow: hidden ${r};
   padding-right: ${s}px ${r};
  }
  body[${Ec}] {
    overflow: hidden ${r};
    overscroll-behavior: contain;
    ${[t&&`position: relative ${r};`,n===`margin`&&`
    padding-left: ${i}px;
    padding-top: ${a}px;
    padding-right: ${o}px;
    margin-left:0;
    margin-top:0;
    margin-right: ${s}px ${r};
    `,n===`padding`&&`padding-right: ${s}px ${r};`].filter(Boolean).join(``)}
  }
  
  .${Zs} {
    right: ${s}px ${r};
  }
  
  .${Qs} {
    margin-right: ${s}px ${r};
  }
  
  .${Zs} .${Zs} {
    right: 0 ${r};
  }
  
  .${Qs} .${Qs} {
    margin-right: 0 ${r};
  }
  
  body[${Ec}] {
    ${ec}: ${s}px;
  }
`},Oc=function(){var e=parseInt(document.body.getAttribute(`data-scroll-locked`)||`0`,10);return isFinite(e)?e:0},kc=function(){v.useEffect(function(){return document.body.setAttribute(Ec,(Oc()+1).toString()),function(){var e=Oc()-1;e<=0?document.body.removeAttribute(Ec):document.body.setAttribute(Ec,e.toString())}},[])},Ac=function(e){var t=e.noRelative,n=e.noImportant,r=e.gapMode,i=r===void 0?`margin`:r;kc();var a=v.useMemo(function(){return wc(i)},[i]);return v.createElement(Tc,{styles:Dc(a,!t,i,n?``:`!important`)})},jc=!1;if(typeof window<`u`)try{var Mc=Object.defineProperty({},"passive",{get:function(){return jc=!0,!0}});window.addEventListener(`test`,Mc,Mc),window.removeEventListener(`test`,Mc,Mc)}catch{jc=!1}var Nc=jc?{passive:!1}:!1,Pc=function(e){return e.tagName===`TEXTAREA`},Fc=function(e,t){if(!(e instanceof Element))return!1;var n=window.getComputedStyle(e);return n[t]!==`hidden`&&!(n.overflowY===n.overflowX&&!Pc(e)&&n[t]===`visible`)},Ic=function(e){return Fc(e,`overflowY`)},Lc=function(e){return Fc(e,`overflowX`)},Rc=function(e,t){var n=t.ownerDocument,r=t;do{if(typeof ShadowRoot<`u`&&r instanceof ShadowRoot&&(r=r.host),Vc(e,r)){var i=Hc(e,r);if(i[1]>i[2])return!0}r=r.parentNode}while(r&&r!==n.body);return!1},zc=function(e){return[e.scrollTop,e.scrollHeight,e.clientHeight]},Bc=function(e){return[e.scrollLeft,e.scrollWidth,e.clientWidth]},Vc=function(e,t){return e===`v`?Ic(t):Lc(t)},Hc=function(e,t){return e===`v`?zc(t):Bc(t)},Uc=function(e,t){return e===`h`&&t===`rtl`?-1:1},Wc=function(e,t,n,r,i){var a=Uc(e,window.getComputedStyle(t).direction),o=a*r,s=n.target,c=t.contains(s),l=!1,u=o>0,d=0,f=0;do{if(!s)break;var p=Hc(e,s),m=p[0],h=p[1]-p[2]-a*m;(m||h)&&Vc(e,s)&&(d+=h,f+=m);var g=s.parentNode;s=g&&g.nodeType===Node.DOCUMENT_FRAGMENT_NODE?g.host:g}while(!c&&s!==document.body||c&&(t.contains(s)||t===s));return(u&&(i&&Math.abs(d)<1||!i&&o>d)||!u&&(i&&Math.abs(f)<1||!i&&-o>f))&&(l=!0),l},Gc=function(e){return`changedTouches`in e?[e.changedTouches[0].clientX,e.changedTouches[0].clientY]:[0,0]},Kc=function(e){return[e.deltaX,e.deltaY]},qc=function(e){return e&&`current`in e?e.current:e},Jc=function(e,t){return e[0]===t[0]&&e[1]===t[1]},Yc=function(e){return`
  .block-interactivity-${e} {pointer-events: none;}
  .allow-interactivity-${e} {pointer-events: all;}
`},Xc=0,Zc=[];function Qc(e){var t=v.useRef([]),n=v.useRef([0,0]),r=v.useRef(),i=v.useState(Xc++)[0],a=v.useState(bc)[0],o=v.useRef(e);v.useEffect(function(){o.current=e},[e]),v.useEffect(function(){if(e.inert){document.body.classList.add(`block-interactivity-${i}`);var t=Xs([e.lockRef.current],(e.shards||[]).map(qc),!0).filter(Boolean);return t.forEach(function(e){return e.classList.add(`allow-interactivity-${i}`)}),function(){document.body.classList.remove(`block-interactivity-${i}`),t.forEach(function(e){return e.classList.remove(`allow-interactivity-${i}`)})}}},[e.inert,e.lockRef.current,e.shards]);var s=v.useCallback(function(e,t){if(`touches`in e&&e.touches.length===2||e.type===`wheel`&&e.ctrlKey)return!o.current.allowPinchZoom;var i=Gc(e),a=n.current,s=`deltaX`in e?e.deltaX:a[0]-i[0],c=`deltaY`in e?e.deltaY:a[1]-i[1],l,u=e.target,d=Math.abs(s)>Math.abs(c)?`h`:`v`;if(`touches`in e&&d===`h`&&u.type===`range`)return!1;var f=window.getSelection(),p=f&&f.anchorNode;if(p&&(p===u||p.contains(u)))return!1;var m=Rc(d,u);if(!m)return!0;if(m?l=d:(l=d===`v`?`h`:`v`,m=Rc(d,u)),!m)return!1;if(!r.current&&`changedTouches`in e&&(s||c)&&(r.current=l),!l)return!0;var h=r.current||l;return Wc(h,t,e,h===`h`?s:c,!0)},[]),c=v.useCallback(function(e){var n=e;if(Zc.length&&Zc[Zc.length-1]===a){var r=`deltaY`in n?Kc(n):Gc(n),i=t.current.filter(function(e){return e.name===n.type&&(e.target===n.target||n.target===e.shadowParent)&&Jc(e.delta,r)})[0];if(i&&i.should)n.cancelable&&n.preventDefault();else if(!i){var c=(o.current.shards||[]).map(qc).filter(Boolean).filter(function(e){return e.contains(n.target)});(c.length>0?s(n,c[0]):!o.current.noIsolation)&&n.cancelable&&n.preventDefault()}}},[]),l=v.useCallback(function(e,n,r,i){var a={name:e,delta:n,target:r,should:i,shadowParent:$c(r)};t.current.push(a),setTimeout(function(){t.current=t.current.filter(function(e){return e!==a})},1)},[]),u=v.useCallback(function(e){n.current=Gc(e),r.current=void 0},[]),d=v.useCallback(function(t){l(t.type,Kc(t),t.target,s(t,e.lockRef.current))},[]),f=v.useCallback(function(t){l(t.type,Gc(t),t.target,s(t,e.lockRef.current))},[]);v.useEffect(function(){return Zc.push(a),e.setCallbacks({onScrollCapture:d,onWheelCapture:d,onTouchMoveCapture:f}),document.addEventListener(`wheel`,c,Nc),document.addEventListener(`touchmove`,c,Nc),document.addEventListener(`touchstart`,u,Nc),function(){Zc=Zc.filter(function(e){return e!==a}),document.removeEventListener(`wheel`,c,Nc),document.removeEventListener(`touchmove`,c,Nc),document.removeEventListener(`touchstart`,u,Nc)}},[]);var p=e.removeScrollBar,m=e.inert;return v.createElement(v.Fragment,null,m?v.createElement(a,{styles:Yc(i)}):null,p?v.createElement(Ac,{noRelative:e.noRelative,gapMode:e.gapMode}):null)}function $c(e){for(var t=null;e!==null;)e instanceof ShadowRoot&&(t=e.host,e=e.host),e=e.parentNode;return t}var el=uc(dc,Qc),tl=v.forwardRef(function(e,t){return v.createElement(pc,Js({},e,{ref:t,sideCar:el}))});tl.classNames=pc.classNames;var nl=function(e){return typeof document>`u`?null:(Array.isArray(e)?e[0]:e).ownerDocument.body},rl=new WeakMap,il=new WeakMap,al={},ol=0,sl=function(e){return e&&(e.host||sl(e.parentNode))},cl=function(e,t){return t.map(function(t){if(e.contains(t))return t;var n=sl(t);return n&&e.contains(n)?n:(console.error(`aria-hidden`,t,`in not contained inside`,e,`. Doing nothing`),null)}).filter(function(e){return!!e})},ll=function(e,t,n,r){var i=cl(t,Array.isArray(e)?e:[e]);al[n]||(al[n]=new WeakMap);var a=al[n],o=[],s=new Set,c=new Set(i),l=function(e){e&&!s.has(e)&&(s.add(e),l(e.parentNode))};i.forEach(l);var u=function(e){e&&!c.has(e)&&Array.prototype.forEach.call(e.children,function(e){if(s.has(e))u(e);else try{var t=e.getAttribute(r),i=t!==null&&t!==`false`,c=(rl.get(e)||0)+1,l=(a.get(e)||0)+1;rl.set(e,c),a.set(e,l),o.push(e),c===1&&i&&il.set(e,!0),l===1&&e.setAttribute(n,`true`),i||e.setAttribute(r,`true`)}catch(t){console.error(`aria-hidden: cannot operate on `,e,t)}})};return u(t),s.clear(),ol++,function(){o.forEach(function(e){var t=rl.get(e)-1,i=a.get(e)-1;rl.set(e,t),a.set(e,i),t||(il.has(e)||e.removeAttribute(r),il.delete(e)),i||e.removeAttribute(n)}),ol--,ol||(rl=new WeakMap,rl=new WeakMap,il=new WeakMap,al={})}},ul=function(e,t,n){n===void 0&&(n=`data-aria-hidden`);var r=Array.from(Array.isArray(e)?e:[e]),i=t||nl(e);return i?(r.push.apply(r,Array.from(i.querySelectorAll(`[aria-live], script`))),ll(r,i,n,`aria-hidden`)):function(){return null}},dl=Object.defineProperty,fl=(e,t)=>dl(e,`name`,{value:t,configurable:!0}),pl=`Dialog`,[ml,hl]=Za(pl),[gl,_l]=ml(pl),vl=fl(e=>{let{__scopeDialog:t,children:n,open:r,defaultOpen:i,onOpenChange:a,modal:o=!0}=e,s=v.useRef(null),c=v.useRef(null),{nodes:l,registry:u}=Es(),[d,f]=_o({prop:r,defaultProp:i??!1,onChange:a,caller:pl}),[p,m]=v.useState(0),[h,g]=v.useState(0);return(0,P.jsx)(gl,{scope:t,triggerRef:s,contentRef:c,contentId:Fo(),titleId:Fo(),descriptionId:Fo(),titlePresent:p>0,descriptionPresent:h>0,setTitleCount:m,setDescriptionCount:g,open:d,onOpenChange:f,onOpenToggle:v.useCallback(()=>f(e=>!e),[f]),modal:o,branchNodes:l,branchRegistry:u,children:n})},`Dialog`),yl=`DialogTrigger`,bl=v.forwardRef(fl(function(e,t){let{__scopeDialog:n,...r}=e,i=_l(yl,n),a=wa(t,i.triggerRef);return(0,P.jsx)(Ka.button,{type:`button`,"aria-haspopup":`dialog`,"aria-expanded":i.open,"aria-controls":i.open?i.contentId:void 0,"data-state":zl(i.open),...r,ref:a,onClick:ro(e.onClick,i.onOpenToggle)})},`DialogTrigger`)),xl=`DialogPortal`,[Sl,Cl]=ml(xl,{forceMount:void 0}),wl=fl(e=>{let{__scopeDialog:t,forceMount:n,children:r,container:i}=e,a=_l(xl,t);return(0,P.jsx)(Sl,{scope:t,forceMount:n,children:v.Children.map(r,e=>(0,P.jsx)(To,{present:n||a.open,children:(0,P.jsx)(Bs,{asChild:!0,container:i,children:e})}))})},`DialogPortal`),Tl=`DialogOverlay`,El=v.forwardRef(fl(function(e,t){let n=Cl(Tl,e.__scopeDialog),{forceMount:r=n.forceMount,...i}=e,a=_l(Tl,e.__scopeDialog);return a.modal?(0,P.jsx)(To,{present:r||a.open,children:(0,P.jsx)(Ol,{...i,ref:t})}):null},`DialogOverlay`)),Dl=Oa(`DialogOverlay.RemoveScroll`),Ol=v.forwardRef(fl(function(e,t){let{__scopeDialog:n,...r}=e,i=_l(Tl,n),a=wa(t,fs());return(0,P.jsx)(tl,{as:Dl,allowPinchZoom:!0,shards:v.useMemo(()=>[i.contentRef,...i.branchNodes.map(e=>({current:e}))],[i.contentRef,i.branchNodes]),children:(0,P.jsx)(Ka.div,{"data-state":zl(i.open),...r,ref:a,style:{pointerEvents:`auto`,...r.style}})})},`DialogOverlayImpl`)),kl=`DialogContent`,Al=v.forwardRef(fl(function(e,t){let n=Cl(kl,e.__scopeDialog),{forceMount:r=n.forceMount,...i}=e,a=_l(kl,e.__scopeDialog);return(0,P.jsx)(To,{present:r||a.open,children:a.modal?(0,P.jsx)(jl,{...i,ref:t}):(0,P.jsx)(Ml,{...i,ref:t})})},`DialogContent`)),jl=v.forwardRef(fl(function(e,t){let n=_l(kl,e.__scopeDialog),r=v.useRef(null),i=wa(t,n.contentRef,r);return v.useEffect(()=>{let e=r.current;if(e)return ul(e)},[]),(0,P.jsx)(Nl,{...e,ref:i,trapFocus:n.open,disableOutsidePointerEvents:n.open,onCloseAutoFocus:ro(e.onCloseAutoFocus,e=>{e.preventDefault(),n.triggerRef.current?.focus()}),onPointerDownOutside:ro(e.onPointerDownOutside,e=>{let t=e.detail.originalEvent,n=t.button===0&&t.ctrlKey===!0;(t.button===2||n)&&e.preventDefault()}),onFocusOutside:ro(e.onFocusOutside,e=>e.preventDefault())})},`DialogContentModal`)),Ml=v.forwardRef(fl(function(e,t){let n=_l(kl,e.__scopeDialog),r=v.useRef(!1),i=v.useRef(!1);return(0,P.jsx)(Nl,{...e,ref:t,trapFocus:!1,disableOutsidePointerEvents:!1,onCloseAutoFocus:t=>{e.onCloseAutoFocus?.(t),t.defaultPrevented||(r.current||n.triggerRef.current?.focus(),t.preventDefault()),r.current=!1,i.current=!1},onInteractOutside:t=>{e.onInteractOutside?.(t),t.defaultPrevented||(r.current=!0,t.detail.originalEvent.type===`pointerdown`&&(i.current=!0));let a=t.target;n.triggerRef.current?.contains(a)&&t.preventDefault(),t.detail.originalEvent.type===`focusin`&&i.current&&t.preventDefault()}})},`DialogContentNonModal`)),Nl=v.forwardRef(fl(function(e,t){let{__scopeDialog:n,trapFocus:r,onOpenAutoFocus:i,onCloseAutoFocus:a,"aria-describedby":o,children:s,...c}=e,l=_l(kl,n);return Ks(),(0,P.jsx)(Ts,{registry:l.branchRegistry,children:(0,P.jsx)(Cs,{asChild:!0,loop:!0,trapped:r,branches:l.branchNodes,onMountAutoFocus:i,onUnmountAutoFocus:a,children:(0,P.jsx)(ds,{role:`dialog`,id:l.contentId,"aria-labelledby":l.titlePresent?l.titleId:void 0,"aria-describedby":l.descriptionPresent?Rl(o,l.descriptionId):o,"data-state":zl(l.open),...c,ref:t,deferPointerDownOutside:!0,onDismiss:()=>l.onOpenChange(!1),children:s})})})},`DialogContentImpl`)),Pl=v.forwardRef(fl(function(e,t){let{__scopeDialog:n,...r}=e,i=_l(`DialogTitle`,n),{setTitleCount:a}=i;return $a(()=>(a(e=>e+1),()=>a(e=>e-1)),[a]),(0,P.jsx)(Ka.h2,{id:i.titleId,...r,ref:t})},`DialogTitle`)),Fl=v.forwardRef(fl(function(e,t){let{__scopeDialog:n,...r}=e,i=_l(`DialogDescription`,n),{setDescriptionCount:a}=i;return $a(()=>(a(e=>e+1),()=>a(e=>e-1)),[a]),(0,P.jsx)(Ka.p,{id:i.descriptionId,...r,ref:t})},`DialogDescription`)),Il=`DialogClose`,Ll=v.forwardRef(fl(function(e,t){let{__scopeDialog:n,...r}=e,i=_l(Il,n);return(0,P.jsx)(Ka.button,{type:`button`,...r,ref:t,onClick:ro(e.onClick,()=>i.onOpenChange(!1))})},`DialogClose`));function Rl(...e){let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of String(n).trim().split(/\s+/))e&&t.add(e);return t.size>0?Array.from(t).join(` `):void 0}fl(Rl,`concatAriaDescribedby`);function zl(e){return e?`open`:`closed`}fl(zl,`getState`);var Bl=Object.defineProperty,Vl=(e,t)=>Bl(e,`name`,{value:t,configurable:!0});function Hl(e,[t,n]){return Math.min(n,Math.max(t,e))}Vl(Hl,`clamp`);var Ul=Object.defineProperty,R=(e,t)=>Ul(e,`name`,{value:t,configurable:!0});function Wl(e,t){return v.useReducer((e,n)=>t[e][n]??e,e)}R(Wl,`useStateMachine`);var Gl={Auto:`auto`,Always:`always`,Scroll:`scroll`,Hover:`hover`},Kl={Vertical:`vertical`,Horizontal:`horizontal`},ql={LTR:`ltr`,RTL:`rtl`},Jl=`ScrollArea`,[Yl,Xl]=Za(Jl),[Zl,Ql]=Yl(Jl),$l=v.forwardRef(R(function(e,t){let{__scopeScrollArea:n,type:r=Gl.Hover,dir:i,scrollHideDelay:a=600,...o}=e,[s,c]=v.useState(null),[l,u]=v.useState(null),[d,f]=v.useState(null),[p,m]=v.useState(null),[h,g]=v.useState(null),[_,y]=v.useState(0),[b,x]=v.useState(0),[S,C]=v.useState(!1),[w,T]=v.useState(!1),E=wa(t,c),D=$o(i);return(0,P.jsx)(Zl,{scope:n,type:r,dir:D,scrollHideDelay:a,scrollArea:s,viewport:l,onViewportChange:u,content:d,onContentChange:f,scrollbarX:p,onScrollbarXChange:m,scrollbarXEnabled:S,onScrollbarXEnabledChange:C,scrollbarY:h,onScrollbarYChange:g,scrollbarYEnabled:w,onScrollbarYEnabledChange:T,onCornerWidthChange:y,onCornerHeightChange:x,children:(0,P.jsx)(Ka.div,{dir:D,...o,ref:E,style:{position:`relative`,"--radix-scroll-area-corner-width":_+`px`,"--radix-scroll-area-corner-height":b+`px`,...e.style}})})},`ScrollArea`)),eu=`ScrollAreaViewport`,tu=ja(eu),nu=v.forwardRef(R(function(e,t){let{__scopeScrollArea:n,children:r,nonce:i,disableImplicitContentElement:a,...o}=e,s=Ql(eu,n),c=wa(t,v.useRef(null),s.onViewportChange),l=v.isValidElement(r);return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(ru,{nonce:i}),(0,P.jsx)(Ka.div,{"data-radix-scroll-area-viewport":``,...o,ref:c,style:{overflowX:s.scrollbarXEnabled?`scroll`:`hidden`,overflowY:s.scrollbarYEnabled?`scroll`:`hidden`,...e.style},children:a?r:l?(0,P.jsx)(tu,{child:r,children:e=>(0,P.jsx)(au,{__scopeScrollArea:n,children:e})}):(0,P.jsx)(tu,{children:(0,P.jsx)(au,{__scopeScrollArea:n,children:r})})})]})},`ScrollAreaViewport`)),ru=v.memo(R(function({nonce:e}){return(0,P.jsx)(`style`,{dangerouslySetInnerHTML:{__html:`[data-radix-scroll-area-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-scroll-area-viewport]::-webkit-scrollbar{display:none}`},nonce:e})},`ScrollAreaViewportStyle`),(e,t)=>e.nonce===t.nonce),iu=`ScrollAreaContent`,au=v.forwardRef(R(function(e,t){let{__scopeScrollArea:n,children:r,...i}=e,a=wa(t,Ql(iu,n).onContentChange);return(0,P.jsx)(Ka.div,{...i,ref:a,style:{minWidth:`100%`,display:`table`,...e.style},children:r})},`ScrollAreaContent`)),ou=`ScrollAreaScrollbar`,su=v.forwardRef(R(function(e,t){let{forceMount:n,...r}=e,i=Ql(ou,e.__scopeScrollArea),{onScrollbarXEnabledChange:a,onScrollbarYEnabledChange:o}=i,s=e.orientation===Kl.Horizontal;return v.useEffect(()=>(s?a(!0):o(!0),()=>{s?a(!1):o(!1)}),[s,a,o]),i.type===Gl.Hover?(0,P.jsx)(cu,{...r,ref:t,forceMount:n}):i.type===Gl.Scroll?(0,P.jsx)(lu,{...r,ref:t,forceMount:n}):i.type===Gl.Auto?(0,P.jsx)(uu,{...r,ref:t,forceMount:n}):i.type===Gl.Always?(0,P.jsx)(z,{...r,ref:t,"data-state":`visible`}):null},`ScrollAreaScrollbar`)),cu=v.forwardRef(R(function(e,t){let{forceMount:n,...r}=e,i=Ql(ou,e.__scopeScrollArea),[a,o]=v.useState(!1);return v.useEffect(()=>{let e=i.scrollArea,t=0;if(e){let n=R(()=>{window.clearTimeout(t),o(!0)},`handlePointerEnter`),r=R(()=>{t=window.setTimeout(()=>o(!1),i.scrollHideDelay)},`handlePointerLeave`);return e.addEventListener(`pointerenter`,n),e.addEventListener(`pointerleave`,r),()=>{window.clearTimeout(t),e.removeEventListener(`pointerenter`,n),e.removeEventListener(`pointerleave`,r)}}},[i.scrollArea,i.scrollHideDelay]),(0,P.jsx)(To,{present:n||a,children:(0,P.jsx)(uu,{"data-state":a?`visible`:`hidden`,...r,ref:t})})},`ScrollAreaScrollbarHover`)),lu=v.forwardRef(R(function(e,t){let{forceMount:n,...r}=e,i=Ql(ou,e.__scopeScrollArea),a=e.orientation===Kl.Horizontal,o=Au(()=>c(`SCROLL_END`),100),[s,c]=Wl(`hidden`,{hidden:{SCROLL:`scrolling`},scrolling:{SCROLL_END:`idle`,POINTER_ENTER:`interacting`},interacting:{SCROLL:`interacting`,POINTER_LEAVE:`idle`},idle:{HIDE:`hidden`,SCROLL:`scrolling`,POINTER_ENTER:`interacting`}});return v.useEffect(()=>{if(s===`idle`){let e=window.setTimeout(()=>c(`HIDE`),i.scrollHideDelay);return()=>window.clearTimeout(e)}},[s,i.scrollHideDelay,c]),v.useEffect(()=>{let e=i.viewport,t=a?`scrollLeft`:`scrollTop`;if(e){let n=e[t],r=R(()=>{let r=e[t];n!==r&&(c(`SCROLL`),o()),n=r},`handleScroll`);return e.addEventListener(`scroll`,r),()=>e.removeEventListener(`scroll`,r)}},[i.viewport,a,c,o]),(0,P.jsx)(To,{present:n||s!==`hidden`,children:(0,P.jsx)(z,{"data-state":s===`hidden`?`hidden`:`visible`,...r,ref:t,onPointerEnter:ro(e.onPointerEnter,()=>c(`POINTER_ENTER`)),onPointerLeave:ro(e.onPointerLeave,()=>c(`POINTER_LEAVE`))})})},`ScrollAreaScrollbarScroll`)),uu=v.forwardRef(R(function(e,t){let n=Ql(ou,e.__scopeScrollArea),{forceMount:r,...i}=e,[a,o]=v.useState(!1),s=e.orientation===Kl.Horizontal,c=Au(()=>{if(n.viewport){let e=n.viewport.offsetWidth<n.viewport.scrollWidth,t=n.viewport.offsetHeight<n.viewport.scrollHeight;o(s?e:t)}},10);return ju(n.viewport,c),ju(n.content,c),(0,P.jsx)(To,{present:r||a,children:(0,P.jsx)(z,{"data-state":a?`visible`:`hidden`,...i,ref:t})})},`ScrollAreaScrollbarAuto`)),z=v.forwardRef(R(function(e,t){let{orientation:n=Kl.Vertical,...r}=e,i=Ql(ou,e.__scopeScrollArea),a=v.useRef(null),o=v.useRef(0),[s,c]=v.useState({content:0,viewport:0,scrollbar:{size:0,paddingStart:0,paddingEnd:0}}),l=Cu(s.viewport,s.content),u={...r,sizes:s,onSizesChange:c,hasThumb:l>0&&l<1,onThumbChange:R(e=>a.current=e,`onThumbChange`),onThumbPointerUp:R(()=>o.current=0,`onThumbPointerUp`),onThumbPointerDown:R(e=>o.current=e,`onThumbPointerDown`)};function d(e,t){return Tu(e,o.current,s,t)}return R(d,`getScrollPosition`),n===Kl.Horizontal?(0,P.jsx)(du,{...u,ref:t,onThumbPositionChange:()=>{if(i.viewport&&a.current){let e=i.viewport.scrollLeft,t=Eu(e,s,i.dir);a.current.style.transform=`translate3d(${t}px, 0, 0)`}},onWheelScroll:e=>{i.viewport&&(i.viewport.scrollLeft=e)},onDragScroll:e=>{i.viewport&&(i.viewport.scrollLeft=d(e,i.dir))}}):n===Kl.Vertical?(0,P.jsx)(fu,{...u,ref:t,onThumbPositionChange:()=>{if(i.viewport&&a.current){let e=i.viewport.scrollTop,t=Eu(e,s);a.current.style.transform=`translate3d(0, ${t}px, 0)`}},onWheelScroll:e=>{i.viewport&&(i.viewport.scrollTop=e)},onDragScroll:e=>{i.viewport&&(i.viewport.scrollTop=d(e))}}):null},`ScrollAreaScrollbarVisible`)),du=v.forwardRef(R(function(e,t){let{sizes:n,onSizesChange:r,...i}=e,a=Ql(ou,e.__scopeScrollArea),[o,s]=v.useState(),c=v.useRef(null),l=wa(t,c,a.onScrollbarXChange);return v.useEffect(()=>{c.current&&s(getComputedStyle(c.current))},[c]),(0,P.jsx)(hu,{"data-orientation":`horizontal`,...i,ref:l,sizes:n,style:{bottom:0,left:a.dir===ql.RTL?`var(--radix-scroll-area-corner-width)`:0,right:a.dir===ql.LTR?`var(--radix-scroll-area-corner-width)`:0,"--radix-scroll-area-thumb-width":wu(n)+`px`,...e.style},onThumbPointerDown:t=>e.onThumbPointerDown(t.x),onDragScroll:t=>e.onDragScroll(t.x),onWheelScroll:(t,n)=>{if(a.viewport){let r=a.viewport.scrollLeft+t.deltaX;e.onWheelScroll(r),Ou(r,n)&&t.preventDefault()}},onResize:()=>{c.current&&a.viewport&&o&&r({content:a.viewport.scrollWidth,viewport:a.viewport.offsetWidth,scrollbar:{size:c.current.clientWidth,paddingStart:Su(o.paddingLeft),paddingEnd:Su(o.paddingRight)}})}})},`ScrollAreaScrollbarX`)),fu=v.forwardRef(R(function(e,t){let{sizes:n,onSizesChange:r,...i}=e,a=Ql(ou,e.__scopeScrollArea),[o,s]=v.useState(),c=v.useRef(null),l=wa(t,c,a.onScrollbarYChange);return v.useEffect(()=>{c.current&&s(getComputedStyle(c.current))},[c]),(0,P.jsx)(hu,{"data-orientation":`vertical`,...i,ref:l,sizes:n,style:{top:0,right:a.dir===ql.LTR?0:void 0,left:a.dir===ql.RTL?0:void 0,bottom:`var(--radix-scroll-area-corner-height)`,"--radix-scroll-area-thumb-height":wu(n)+`px`,...e.style},onThumbPointerDown:t=>e.onThumbPointerDown(t.y),onDragScroll:t=>e.onDragScroll(t.y),onWheelScroll:(t,n)=>{if(a.viewport){let r=a.viewport.scrollTop+t.deltaY;e.onWheelScroll(r),Ou(r,n)&&t.preventDefault()}},onResize:()=>{c.current&&a.viewport&&o&&r({content:a.viewport.scrollHeight,viewport:a.viewport.offsetHeight,scrollbar:{size:c.current.clientHeight,paddingStart:Su(o.paddingTop),paddingEnd:Su(o.paddingBottom)}})}})},`ScrollAreaScrollbarY`)),[pu,mu]=Yl(ou),hu=v.forwardRef(R(function(e,t){let{__scopeScrollArea:n,sizes:r,hasThumb:i,onThumbChange:a,onThumbPointerUp:o,onThumbPointerDown:s,onThumbPositionChange:c,onDragScroll:l,onWheelScroll:u,onResize:d,...f}=e,p=Ql(ou,n),[m,h]=v.useState(null),g=wa(t,h),_=v.useRef(null),y=v.useRef(``),b=p.viewport,x=r.content-r.viewport,S=rs(u),C=rs(c),w=Au(d,10);function T(e){if(_.current){let t=e.clientX-_.current.left,n=e.clientY-_.current.top;l({x:t,y:n})}}return R(T,`handleDragScroll`),v.useEffect(()=>{let e=R(e=>{let t=e.target;m?.contains(t)&&S(e,x)},`handleWheel`);return document.addEventListener(`wheel`,e,{passive:!1}),()=>document.removeEventListener(`wheel`,e,{passive:!1})},[b,m,x,S]),v.useEffect(C,[r,C]),ju(m,w),ju(p.content,w),(0,P.jsx)(pu,{scope:n,scrollbar:m,hasThumb:i,onThumbChange:rs(a),onThumbPointerUp:rs(o),onThumbPositionChange:C,onThumbPointerDown:rs(s),children:(0,P.jsx)(Ka.div,{...f,ref:g,style:{position:`absolute`,...f.style},onPointerDown:ro(e.onPointerDown,e=>{e.button===0&&(e.target.setPointerCapture(e.pointerId),_.current=m.getBoundingClientRect(),y.current=document.body.style.webkitUserSelect,document.body.style.webkitUserSelect=`none`,p.viewport&&(p.viewport.style.scrollBehavior=`auto`),T(e))}),onPointerMove:ro(e.onPointerMove,T),onPointerUp:ro(e.onPointerUp,e=>{let t=e.target;t.hasPointerCapture(e.pointerId)&&t.releasePointerCapture(e.pointerId),document.body.style.webkitUserSelect=y.current,p.viewport&&(p.viewport.style.scrollBehavior=``),_.current=null})})})},`ScrollAreaScrollbarImpl`)),gu=`ScrollAreaThumb`,_u=v.forwardRef(R(function(e,t){let{forceMount:n,...r}=e,i=mu(gu,e.__scopeScrollArea);return(0,P.jsx)(To,{present:n||i.hasThumb,children:(0,P.jsx)(vu,{ref:t,...r})})},`ScrollAreaThumb`)),vu=v.forwardRef(R(function(e,t){let{__scopeScrollArea:n,style:r,...i}=e,a=Ql(gu,n),o=mu(gu,n),{onThumbPositionChange:s}=o,c=wa(t,o.onThumbChange),l=v.useRef(void 0),u=Au(()=>{l.current&&=(l.current(),void 0)},100);return v.useEffect(()=>{let e=a.viewport;if(e){let t=R(()=>{if(u(),!l.current){let t=ku(e,s);l.current=t,s()}},`handleScroll`);return s(),e.addEventListener(`scroll`,t),()=>e.removeEventListener(`scroll`,t)}},[a.viewport,u,s]),(0,P.jsx)(Ka.div,{"data-state":o.hasThumb?`visible`:`hidden`,...i,ref:c,style:{width:`var(--radix-scroll-area-thumb-width)`,height:`var(--radix-scroll-area-thumb-height)`,...r},onPointerDownCapture:ro(e.onPointerDownCapture,e=>{let t=e.target.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top;o.onThumbPointerDown({x:n,y:r})}),onPointerUp:ro(e.onPointerUp,o.onThumbPointerUp)})},`ScrollAreaThumbImpl`)),yu=`ScrollAreaCorner`,bu=v.forwardRef(R(function(e,t){let n=Ql(yu,e.__scopeScrollArea),r=!!(n.scrollbarX&&n.scrollbarY);return n.type!==Gl.Scroll&&r?(0,P.jsx)(xu,{...e,ref:t}):null},`ScrollAreaCorner`)),xu=v.forwardRef(R(function(e,t){let{__scopeScrollArea:n,...r}=e,i=Ql(yu,n),[a,o]=v.useState(0),[s,c]=v.useState(0),l=!!(a&&s),{onCornerWidthChange:u,onCornerHeightChange:d}=i;return ju(i.scrollbarX,()=>{let e=i.scrollbarX?.offsetHeight||0;i.onCornerHeightChange(e),c(e)}),ju(i.scrollbarY,()=>{let e=i.scrollbarY?.offsetWidth||0;i.onCornerWidthChange(e),o(e)}),v.useEffect(()=>()=>{u(0),d(0)},[u,d]),l?(0,P.jsx)(Ka.div,{...r,ref:t,style:{width:a,height:s,position:`absolute`,right:i.dir===ql.LTR?0:void 0,left:i.dir===ql.RTL?0:void 0,bottom:0,...e.style}}):null},`ScrollAreaCornerImpl`));function Su(e){return e?parseInt(e,10):0}R(Su,`toInt`);function Cu(e,t){let n=e/t;return isNaN(n)?0:n}R(Cu,`getThumbRatio`);function wu(e){let t=Cu(e.viewport,e.content),n=e.scrollbar.paddingStart+e.scrollbar.paddingEnd,r=(e.scrollbar.size-n)*t;return Math.max(r,18)}R(wu,`getThumbSize`);function Tu(e,t,n,r=ql.LTR){let i=wu(n),a=i/2,o=t||a,s=i-o,c=n.scrollbar.paddingStart+o,l=n.scrollbar.size-n.scrollbar.paddingEnd-s,u=n.content-n.viewport,d=r===ql.LTR?[0,u]:[u*-1,0];return Du([c,l],d)(e)}R(Tu,`getScrollPositionFromPointer`);function Eu(e,t,n=ql.LTR){let r=wu(t),i=t.scrollbar.paddingStart+t.scrollbar.paddingEnd,a=t.scrollbar.size-i,o=t.content-t.viewport,s=a-r,c=Hl(e,n===ql.LTR?[0,o]:[o*-1,0]);return Du([0,o],[0,s])(c)}R(Eu,`getThumbOffsetFromScroll`);function Du(e,t){return n=>{if(e[0]===e[1]||t[0]===t[1])return t[0];let r=(t[1]-t[0])/(e[1]-e[0]);return t[0]+r*(n-e[0])}}R(Du,`linearScale`);function Ou(e,t){return e>0&&e<t}R(Ou,`isScrollingWithinScrollbarBounds`);var ku=R((e,t=()=>{})=>{let n={left:e.scrollLeft,top:e.scrollTop},r=0;function i(){let a={left:e.scrollLeft,top:e.scrollTop},o=n.left!==a.left,s=n.top!==a.top;(o||s)&&t(),n=a,r=window.requestAnimationFrame(i)}return R(i,`loop`),i(),()=>window.cancelAnimationFrame(r)},`addUnlinkedScrollListener`);function Au(e,t){let n=rs(e),r=v.useRef(0);return v.useEffect(()=>()=>window.clearTimeout(r.current),[]),v.useCallback(()=>{window.clearTimeout(r.current),r.current=window.setTimeout(n,t)},[n,t])}R(Au,`useDebounceCallback`);function ju(e,t){let n=rs(t);$a(()=>{let t=0;if(e){let r=new ResizeObserver(()=>{cancelAnimationFrame(t),t=window.requestAnimationFrame(n)});return r.observe(e),()=>{window.cancelAnimationFrame(t),r.unobserve(e)}}},[e,n])}R(ju,`useResizeObserver`);function Mu(e){return(0,P.jsx)(Uo,{"data-slot":`collapsible`,...e})}function Nu(e){return(0,P.jsx)(Go,{"data-slot":`collapsible-trigger`,...e})}function Pu(e){return(0,P.jsx)(L,{"data-slot":`collapsible-content`,...e})}function Fu(e){var t,n,r=``;if(typeof e==`string`||typeof e==`number`)r+=e;else if(typeof e==`object`){if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=Fu(e[t]))&&(r&&(r+=` `),r+=n)}else for(n in e)e[n]&&(r&&(r+=` `),r+=n)}return r}function Iu(){for(var e,t,n=0,r=``,i=arguments.length;n<i;n++)(e=arguments[n])&&(t=Fu(e))&&(r&&(r+=` `),r+=t);return r}var Lu=(e,t)=>{let n=Array(e.length+t.length);for(let t=0;t<e.length;t++)n[t]=e[t];for(let r=0;r<t.length;r++)n[e.length+r]=t[r];return n},Ru=(e,t)=>({classGroupId:e,validator:t}),zu=(e=new Map,t=null,n)=>({nextPart:e,validators:t,classGroupId:n}),Bu=`-`,Vu=[],Hu=`arbitrary..`,Uu=e=>{let t=Ku(e),{conflictingClassGroups:n,conflictingClassGroupModifiers:r}=e;return{getClassGroupId:e=>{if(e.startsWith(`[`)&&e.endsWith(`]`))return Gu(e);let n=e.split(Bu);return Wu(n,+(n[0]===``&&n.length>1),t)},getConflictingClassGroupIds:(e,t)=>{if(t){let t=r[e],i=n[e];return t?i?Lu(i,t):t:i||Vu}return n[e]||Vu}}},Wu=(e,t,n)=>{if(e.length-t===0)return n.classGroupId;let r=e[t],i=n.nextPart.get(r);if(i){let n=Wu(e,t+1,i);if(n)return n}let a=n.validators;if(a===null)return;let o=t===0?e.join(Bu):e.slice(t).join(Bu),s=a.length;for(let e=0;e<s;e++){let t=a[e];if(t.validator(o))return t.classGroupId}},Gu=e=>e.slice(1,-1).indexOf(`:`)===-1?void 0:(()=>{let t=e.slice(1,-1),n=t.indexOf(`:`),r=t.slice(0,n);return r?Hu+r:void 0})(),Ku=e=>{let{theme:t,classGroups:n}=e;return qu(n,t)},qu=(e,t)=>{let n=zu();for(let r in e){let i=e[r];Ju(i,n,r,t)}return n},Ju=(e,t,n,r)=>{let i=e.length;for(let a=0;a<i;a++){let i=e[a];Yu(i,t,n,r)}},Yu=(e,t,n,r)=>{typeof e==`string`?Xu(e,t,n):typeof e==`function`?Zu(e,t,n,r):Qu(e,t,n,r)},Xu=(e,t,n)=>{let r=e===``?t:$u(t,e);r.classGroupId=n},Zu=(e,t,n,r)=>{ed(e)?Ju(e(r),t,n,r):(t.validators===null&&(t.validators=[]),t.validators.push(Ru(n,e)))},Qu=(e,t,n,r)=>{let i=Object.entries(e),a=i.length;for(let e=0;e<a;e++){let[a,o]=i[e];Ju(o,$u(t,a),n,r)}},$u=(e,t)=>{let n=e,r=t.split(Bu),i=r.length;for(let e=0;e<i;e++){let t=r[e],i=n.nextPart.get(t);i||(i=zu(),n.nextPart.set(t,i)),n=i}return n},ed=e=>`isThemeGetter`in e&&e.isThemeGetter===!0,td=e=>{if(e<1)return{get:()=>void 0,set:()=>{}};let t=0,n=Object.create(null),r=Object.create(null),i=(i,a)=>{n[i]=a,t++,t>e&&(t=0,r=n,n=Object.create(null))};return{get(e){let t=n[e];if(t!==void 0)return t;if((t=r[e])!==void 0)return i(e,t),t},set(e,t){e in n?n[e]=t:i(e,t)}}},nd=`!`,rd=`:`,id=[],ad=(e,t,n,r,i)=>({modifiers:e,hasImportantModifier:t,baseClassName:n,maybePostfixModifierPosition:r,isExternal:i}),B=e=>{let{prefix:t,experimentalParseClassName:n}=e,r=e=>{let t=[],n=0,r=0,i=0,a,o=e.length;for(let s=0;s<o;s++){let o=e[s];if(n===0&&r===0){if(o===rd){t.push(e.slice(i,s)),i=s+1;continue}if(o===`/`){a=s;continue}}o===`[`?n++:o===`]`?n--:o===`(`?r++:o===`)`&&r--}let s=t.length===0?e:e.slice(i),c=s,l=!1;s.endsWith(nd)?(c=s.slice(0,-1),l=!0):s.startsWith(nd)&&(c=s.slice(1),l=!0);let u=a&&a>i?a-i:void 0;return ad(t,l,c,u)};if(t){let e=t+rd,n=r;r=t=>t.startsWith(e)?n(t.slice(e.length)):ad(id,!1,t,void 0,!0)}if(n){let e=r;r=t=>n({className:t,parseClassName:e})}return r},od=e=>{let t=new Map;return e.orderSensitiveModifiers.forEach((e,n)=>{t.set(e,1e6+n)}),e=>{let n=[],r=[];for(let i=0;i<e.length;i++){let a=e[i],o=a[0]===`[`,s=t.has(a);o||s?(r.length>0&&(r.sort(),n.push(...r),r=[]),n.push(a)):r.push(a)}return r.length>0&&(r.sort(),n.push(...r)),n}},V=e=>({cache:td(e.cacheSize),parseClassName:B(e),sortModifiers:od(e),postfixLookupClassGroupIds:H(e),...Uu(e)}),H=e=>{let t=Object.create(null),n=e.postfixLookupClassGroups;if(n)for(let e=0;e<n.length;e++)t[n[e]]=!0;return t},sd=/\s+/,cd=(e,t)=>{let{parseClassName:n,getClassGroupId:r,getConflictingClassGroupIds:i,sortModifiers:a,postfixLookupClassGroupIds:o}=t,s=[],c=e.trim().split(sd),l=``;for(let e=c.length-1;e>=0;--e){let t=c[e],{isExternal:u,modifiers:d,hasImportantModifier:f,baseClassName:p,maybePostfixModifierPosition:m}=n(t);if(u){l=t+(l.length>0?` `+l:l);continue}let h=!!m,g;if(h){g=r(p.substring(0,m));let e=g&&o[g]?r(p):void 0;e&&e!==g&&(g=e,h=!1)}else g=r(p);if(!g){if(!h||(g=r(p),!g)){l=t+(l.length>0?` `+l:l);continue}h=!1}let _=d.length===0?``:d.length===1?d[0]:a(d).join(`:`),v=f?_+nd:_,y=v+g;if(s.indexOf(y)>-1)continue;s.push(y);let b=i(g,h);for(let e=0;e<b.length;++e){let t=b[e];s.push(v+t)}l=t+(l.length>0?` `+l:l)}return l},ld=(...e)=>{let t=0,n,r,i=``;for(;t<e.length;)(n=e[t++])&&(r=ud(n))&&(i&&(i+=` `),i+=r);return i},ud=e=>{if(typeof e==`string`)return e;let t,n=``;for(let r=0;r<e.length;r++)e[r]&&(t=ud(e[r]))&&(n&&(n+=` `),n+=t);return n},dd=(e,...t)=>{let n,r,i,a,o=o=>(n=V(t.reduce((e,t)=>t(e),e())),r=n.cache.get,i=n.cache.set,a=s,s(o)),s=e=>{let t=r(e);if(t)return t;let a=cd(e,n);return i(e,a),a};return a=o,(...e)=>a(ld(...e))},fd=[],U=e=>{let t=t=>t[e]||fd;return t.isThemeGetter=!0,t.themeKey=e,t},pd=/^\[(?:(\w[\w-]*):)?(.+)\]$/i,md=/^\((?:(\w[\w-]*):)?(.+)\)$/i,hd=/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,gd=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,_d=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,vd=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/,yd=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,bd=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,xd=e=>hd.test(e),W=e=>!!e&&!Number.isNaN(Number(e)),Sd=e=>!!e&&Number.isInteger(Number(e)),Cd=e=>e.endsWith(`%`)&&W(e.slice(0,-1)),wd=e=>gd.test(e),Td=()=>!0,Ed=e=>_d.test(e)&&!vd.test(e),Dd=()=>!1,Od=e=>yd.test(e),kd=e=>bd.test(e),Ad=e=>!G(e)&&!K(e),jd=e=>e.startsWith(`@container`)&&(e[10]===`/`&&e[11]!==void 0||e[11]===`s`&&e[16]!==void 0&&e.startsWith(`-size/`,10)||e[11]===`n`&&e[18]!==void 0&&e.startsWith(`-normal/`,10)),Md=e=>qd(e,Zd,Dd),G=e=>pd.test(e),Nd=e=>qd(e,Qd,Ed),Pd=e=>qd(e,$d,W),Fd=e=>qd(e,tf,Td),Id=e=>qd(e,ef,Dd),Ld=e=>qd(e,Yd,Dd),Rd=e=>qd(e,Xd,kd),zd=e=>qd(e,nf,Od),K=e=>md.test(e),Bd=e=>Jd(e,Qd),Vd=e=>Jd(e,ef),Hd=e=>Jd(e,Yd),Ud=e=>Jd(e,Zd),Wd=e=>Jd(e,Xd),Gd=e=>Jd(e,nf,!0),Kd=e=>Jd(e,tf,!0),qd=(e,t,n)=>{let r=pd.exec(e);return r?r[1]?t(r[1]):n(r[2]):!1},Jd=(e,t,n=!1)=>{let r=md.exec(e);return r?r[1]?t(r[1]):n:!1},Yd=e=>e===`position`||e===`percentage`,Xd=e=>e===`image`||e===`url`,Zd=e=>e===`length`||e===`size`||e===`bg-size`,Qd=e=>e===`length`,$d=e=>e===`number`,ef=e=>e===`family-name`,tf=e=>e===`number`||e===`weight`,nf=e=>e===`shadow`,rf=dd(()=>{let e=U(`color`),t=U(`font`),n=U(`text`),r=U(`font-weight`),i=U(`tracking`),a=U(`leading`),o=U(`breakpoint`),s=U(`container`),c=U(`spacing`),l=U(`radius`),u=U(`shadow`),d=U(`inset-shadow`),f=U(`text-shadow`),p=U(`drop-shadow`),m=U(`blur`),h=U(`perspective`),g=U(`aspect`),_=U(`ease`),v=U(`animate`),y=()=>[`auto`,`avoid`,`all`,`avoid-page`,`page`,`left`,`right`,`column`],b=()=>[`center`,`top`,`bottom`,`left`,`right`,`top-left`,`left-top`,`top-right`,`right-top`,`bottom-right`,`right-bottom`,`bottom-left`,`left-bottom`],x=()=>[...b(),K,G],S=()=>[`auto`,`hidden`,`clip`,`visible`,`scroll`],C=()=>[`auto`,`contain`,`none`],w=()=>[K,G,c],T=()=>[xd,`full`,`auto`,...w()],E=()=>[Sd,`none`,`subgrid`,K,G],D=()=>[`auto`,{span:[`full`,Sd,K,G]},Sd,K,G],O=()=>[Sd,`auto`,K,G],ee=()=>[`auto`,`min`,`max`,`fr`,K,G],te=()=>[`start`,`end`,`center`,`between`,`around`,`evenly`,`stretch`,`baseline`,`center-safe`,`end-safe`],ne=()=>[`start`,`end`,`center`,`stretch`,`center-safe`,`end-safe`],k=()=>[`auto`,...w()],re=()=>[xd,`auto`,`full`,`dvw`,`dvh`,`lvw`,`lvh`,`svw`,`svh`,`min`,`max`,`fit`,...w()],ie=()=>[s,xd,`screen`,`full`,`dvw`,`lvw`,`svw`,`min`,`max`,`fit`,...w()],ae=()=>[xd,`screen`,`full`,`lh`,`dvh`,`lvh`,`svh`,`min`,`max`,`fit`,...w()],A=()=>[e,K,G],oe=()=>[...b(),Hd,Ld,{position:[K,G]}],se=()=>[`no-repeat`,{repeat:[``,`x`,`y`,`space`,`round`]}],ce=()=>[`auto`,`cover`,`contain`,Ud,Md,{size:[K,G]}],le=()=>[Cd,Bd,Nd],ue=()=>[``,`none`,`full`,l,K,G],de=()=>[``,W,Bd,Nd],fe=()=>[`solid`,`dashed`,`dotted`,`double`],pe=()=>[`normal`,`multiply`,`screen`,`overlay`,`darken`,`lighten`,`color-dodge`,`color-burn`,`hard-light`,`soft-light`,`difference`,`exclusion`,`hue`,`saturation`,`color`,`luminosity`],me=()=>[W,Cd,Hd,Ld],he=()=>[``,`none`,m,K,G],ge=()=>[`none`,W,K,G],_e=()=>[`none`,W,K,G],ve=()=>[W,K,G],ye=()=>[xd,`full`,...w()];return{cacheSize:500,theme:{animate:[`spin`,`ping`,`pulse`,`bounce`],aspect:[`video`],blur:[wd],breakpoint:[wd],color:[Td],container:[wd],"drop-shadow":[wd],ease:[`in`,`out`,`in-out`],font:[Ad],"font-weight":[`thin`,`extralight`,`light`,`normal`,`medium`,`semibold`,`bold`,`extrabold`,`black`],"inset-shadow":[wd],leading:[`none`,`tight`,`snug`,`normal`,`relaxed`,`loose`],perspective:[`dramatic`,`near`,`normal`,`midrange`,`distant`,`none`],radius:[wd],shadow:[wd],spacing:[`px`,W],text:[wd],"text-shadow":[wd],tracking:[`tighter`,`tight`,`normal`,`wide`,`wider`,`widest`]},classGroups:{aspect:[{aspect:[`auto`,`square`,xd,G,K,g]}],container:[`container`],"container-type":[{"@container":[``,`normal`,`size`,K,G]}],"container-named":[jd],columns:[{columns:[W,`auto`,G,K,s]}],"break-after":[{"break-after":y()}],"break-before":[{"break-before":y()}],"break-inside":[{"break-inside":[`auto`,`avoid`,`avoid-page`,`avoid-column`]}],"box-decoration":[{"box-decoration":[`slice`,`clone`]}],box:[{box:[`border`,`content`]}],display:[`block`,`inline-block`,`inline`,`flex`,`inline-flex`,`table`,`inline-table`,`table-caption`,`table-cell`,`table-column`,`table-column-group`,`table-footer-group`,`table-header-group`,`table-row-group`,`table-row`,`flow-root`,`grid`,`inline-grid`,`contents`,`list-item`,`hidden`],sr:[`sr-only`,`not-sr-only`],float:[{float:[`right`,`left`,`none`,`start`,`end`]}],clear:[{clear:[`left`,`right`,`both`,`none`,`start`,`end`]}],isolation:[`isolate`,`isolation-auto`],"object-fit":[{object:[`contain`,`cover`,`fill`,`none`,`scale-down`]}],"object-position":[{object:x()}],overflow:[{overflow:S()}],"overflow-x":[{"overflow-x":S()}],"overflow-y":[{"overflow-y":S()}],overscroll:[{overscroll:C()}],"overscroll-x":[{"overscroll-x":C()}],"overscroll-y":[{"overscroll-y":C()}],position:[`static`,`fixed`,`absolute`,`relative`,`sticky`],inset:[{inset:T()}],"inset-x":[{"inset-x":T()}],"inset-y":[{"inset-y":T()}],start:[{"inset-s":T(),start:T()}],end:[{"inset-e":T(),end:T()}],"inset-bs":[{"inset-bs":T()}],"inset-be":[{"inset-be":T()}],top:[{top:T()}],right:[{right:T()}],bottom:[{bottom:T()}],left:[{left:T()}],visibility:[`visible`,`invisible`,`collapse`],z:[{z:[Sd,`auto`,K,G]}],basis:[{basis:[xd,`full`,`auto`,s,...w()]}],"flex-direction":[{flex:[`row`,`row-reverse`,`col`,`col-reverse`]}],"flex-wrap":[{flex:[`nowrap`,`wrap`,`wrap-reverse`]}],flex:[{flex:[W,xd,`auto`,`initial`,`none`,G]}],grow:[{grow:[``,W,K,G]}],shrink:[{shrink:[``,W,K,G]}],order:[{order:[Sd,`first`,`last`,`none`,K,G]}],"grid-cols":[{"grid-cols":E()}],"col-start-end":[{col:D()}],"col-start":[{"col-start":O()}],"col-end":[{"col-end":O()}],"grid-rows":[{"grid-rows":E()}],"row-start-end":[{row:D()}],"row-start":[{"row-start":O()}],"row-end":[{"row-end":O()}],"grid-flow":[{"grid-flow":[`row`,`col`,`dense`,`row-dense`,`col-dense`]}],"auto-cols":[{"auto-cols":ee()}],"auto-rows":[{"auto-rows":ee()}],gap:[{gap:w()}],"gap-x":[{"gap-x":w()}],"gap-y":[{"gap-y":w()}],"justify-content":[{justify:[...te(),`normal`]}],"justify-items":[{"justify-items":[...ne(),`normal`]}],"justify-self":[{"justify-self":[`auto`,...ne()]}],"align-content":[{content:[`normal`,...te()]}],"align-items":[{items:[...ne(),{baseline:[``,`last`]}]}],"align-self":[{self:[`auto`,...ne(),{baseline:[``,`last`]}]}],"place-content":[{"place-content":te()}],"place-items":[{"place-items":[...ne(),`baseline`]}],"place-self":[{"place-self":[`auto`,...ne()]}],p:[{p:w()}],px:[{px:w()}],py:[{py:w()}],ps:[{ps:w()}],pe:[{pe:w()}],pbs:[{pbs:w()}],pbe:[{pbe:w()}],pt:[{pt:w()}],pr:[{pr:w()}],pb:[{pb:w()}],pl:[{pl:w()}],m:[{m:k()}],mx:[{mx:k()}],my:[{my:k()}],ms:[{ms:k()}],me:[{me:k()}],mbs:[{mbs:k()}],mbe:[{mbe:k()}],mt:[{mt:k()}],mr:[{mr:k()}],mb:[{mb:k()}],ml:[{ml:k()}],"space-x":[{"space-x":w()}],"space-x-reverse":[`space-x-reverse`],"space-y":[{"space-y":w()}],"space-y-reverse":[`space-y-reverse`],size:[{size:re()}],"inline-size":[{inline:[`auto`,...ie()]}],"min-inline-size":[{"min-inline":[`auto`,...ie()]}],"max-inline-size":[{"max-inline":[`none`,...ie()]}],"block-size":[{block:[`auto`,...ae()]}],"min-block-size":[{"min-block":[`auto`,...ae()]}],"max-block-size":[{"max-block":[`none`,...ae()]}],w:[{w:[s,`screen`,...re()]}],"min-w":[{"min-w":[s,`screen`,`none`,...re()]}],"max-w":[{"max-w":[s,`screen`,`none`,`prose`,{screen:[o]},...re()]}],h:[{h:[`screen`,`lh`,...re()]}],"min-h":[{"min-h":[`screen`,`lh`,`none`,...re()]}],"max-h":[{"max-h":[`screen`,`lh`,`none`,...re()]}],"font-size":[{text:[`base`,n,Bd,Nd]}],"font-smoothing":[`antialiased`,`subpixel-antialiased`],"font-style":[`italic`,`not-italic`],"font-weight":[{font:[r,Kd,Fd]}],"font-stretch":[{"font-stretch":[`ultra-condensed`,`extra-condensed`,`condensed`,`semi-condensed`,`normal`,`semi-expanded`,`expanded`,`extra-expanded`,`ultra-expanded`,Cd,G]}],"font-family":[{font:[Vd,Id,t]}],"font-features":[{"font-features":[G]}],"fvn-normal":[`normal-nums`],"fvn-ordinal":[`ordinal`],"fvn-slashed-zero":[`slashed-zero`],"fvn-figure":[`lining-nums`,`oldstyle-nums`],"fvn-spacing":[`proportional-nums`,`tabular-nums`],"fvn-fraction":[`diagonal-fractions`,`stacked-fractions`],tracking:[{tracking:[i,K,G]}],"line-clamp":[{"line-clamp":[W,`none`,K,Pd]}],leading:[{leading:[`none`,a,...w()]}],"list-image":[{"list-image":[`none`,K,G]}],"list-style-position":[{list:[`inside`,`outside`]}],"list-style-type":[{list:[`disc`,`decimal`,`none`,K,G]}],"text-alignment":[{text:[`left`,`center`,`right`,`justify`,`start`,`end`]}],"placeholder-color":[{placeholder:A()}],"text-color":[{text:A()}],"text-decoration":[`underline`,`overline`,`line-through`,`no-underline`],"text-decoration-style":[{decoration:[...fe(),`wavy`]}],"text-decoration-thickness":[{decoration:[W,`from-font`,`auto`,K,Nd]}],"text-decoration-color":[{decoration:A()}],"underline-offset":[{"underline-offset":[W,`auto`,K,G]}],"text-transform":[`uppercase`,`lowercase`,`capitalize`,`normal-case`],"text-overflow":[`truncate`,`text-ellipsis`,`text-clip`],"text-wrap":[{text:[`wrap`,`nowrap`,`balance`,`pretty`]}],indent:[{indent:w()}],"tab-size":[{tab:[Sd,K,G]}],"vertical-align":[{align:[`baseline`,`top`,`middle`,`bottom`,`text-top`,`text-bottom`,`sub`,`super`,K,G]}],whitespace:[{whitespace:[`normal`,`nowrap`,`pre`,`pre-line`,`pre-wrap`,`break-spaces`]}],break:[{break:[`normal`,`words`,`all`,`keep`]}],wrap:[{wrap:[`break-word`,`anywhere`,`normal`]}],hyphens:[{hyphens:[`none`,`manual`,`auto`]}],content:[{content:[`none`,K,G]}],"bg-attachment":[{bg:[`fixed`,`local`,`scroll`]}],"bg-clip":[{"bg-clip":[`border`,`padding`,`content`,`text`]}],"bg-origin":[{"bg-origin":[`border`,`padding`,`content`]}],"bg-position":[{bg:oe()}],"bg-repeat":[{bg:se()}],"bg-size":[{bg:ce()}],"bg-image":[{bg:[`none`,{linear:[{to:[`t`,`tr`,`r`,`br`,`b`,`bl`,`l`,`tl`]},Sd,K,G],radial:[``,K,G],conic:[``,Sd,K,G]},Wd,Rd]}],"bg-color":[{bg:A()}],"gradient-from-pos":[{from:le()}],"gradient-via-pos":[{via:le()}],"gradient-to-pos":[{to:le()}],"gradient-from":[{from:A()}],"gradient-via":[{via:A()}],"gradient-to":[{to:A()}],rounded:[{rounded:ue()}],"rounded-s":[{"rounded-s":ue()}],"rounded-e":[{"rounded-e":ue()}],"rounded-t":[{"rounded-t":ue()}],"rounded-r":[{"rounded-r":ue()}],"rounded-b":[{"rounded-b":ue()}],"rounded-l":[{"rounded-l":ue()}],"rounded-ss":[{"rounded-ss":ue()}],"rounded-se":[{"rounded-se":ue()}],"rounded-ee":[{"rounded-ee":ue()}],"rounded-es":[{"rounded-es":ue()}],"rounded-tl":[{"rounded-tl":ue()}],"rounded-tr":[{"rounded-tr":ue()}],"rounded-br":[{"rounded-br":ue()}],"rounded-bl":[{"rounded-bl":ue()}],"border-w":[{border:de()}],"border-w-x":[{"border-x":de()}],"border-w-y":[{"border-y":de()}],"border-w-s":[{"border-s":de()}],"border-w-e":[{"border-e":de()}],"border-w-bs":[{"border-bs":de()}],"border-w-be":[{"border-be":de()}],"border-w-t":[{"border-t":de()}],"border-w-r":[{"border-r":de()}],"border-w-b":[{"border-b":de()}],"border-w-l":[{"border-l":de()}],"divide-x":[{"divide-x":de()}],"divide-x-reverse":[`divide-x-reverse`],"divide-y":[{"divide-y":de()}],"divide-y-reverse":[`divide-y-reverse`],"border-style":[{border:[...fe(),`hidden`,`none`]}],"divide-style":[{divide:[...fe(),`hidden`,`none`]}],"border-color":[{border:A()}],"border-color-x":[{"border-x":A()}],"border-color-y":[{"border-y":A()}],"border-color-s":[{"border-s":A()}],"border-color-e":[{"border-e":A()}],"border-color-bs":[{"border-bs":A()}],"border-color-be":[{"border-be":A()}],"border-color-t":[{"border-t":A()}],"border-color-r":[{"border-r":A()}],"border-color-b":[{"border-b":A()}],"border-color-l":[{"border-l":A()}],"divide-color":[{divide:A()}],"outline-style":[{outline:[...fe(),`none`,`hidden`]}],"outline-offset":[{"outline-offset":[W,K,G]}],"outline-w":[{outline:[``,W,Bd,Nd]}],"outline-color":[{outline:A()}],shadow:[{shadow:[``,`inner`,`none`,u,Gd,zd]}],"shadow-color":[{shadow:A()}],"inset-shadow":[{"inset-shadow":[`none`,d,Gd,zd]}],"inset-shadow-color":[{"inset-shadow":A()}],"ring-w":[{ring:de()}],"ring-w-inset":[`ring-inset`],"ring-color":[{ring:A()}],"ring-offset-w":[{"ring-offset":[W,Nd]}],"ring-offset-color":[{"ring-offset":A()}],"inset-ring-w":[{"inset-ring":de()}],"inset-ring-color":[{"inset-ring":A()}],"text-shadow":[{"text-shadow":[`none`,f,Gd,zd]}],"text-shadow-color":[{"text-shadow":A()}],opacity:[{opacity:[W,K,G]}],"mix-blend":[{"mix-blend":[...pe(),`plus-darker`,`plus-lighter`]}],"bg-blend":[{"bg-blend":pe()}],"mask-clip":[{"mask-clip":[`border`,`padding`,`content`,`fill`,`stroke`,`view`]},`mask-no-clip`],"mask-composite":[{mask:[`add`,`subtract`,`intersect`,`exclude`]}],"mask-image-linear-pos":[{"mask-linear":[W]}],"mask-image-linear-from-pos":[{"mask-linear-from":me()}],"mask-image-linear-to-pos":[{"mask-linear-to":me()}],"mask-image-linear-from-color":[{"mask-linear-from":A()}],"mask-image-linear-to-color":[{"mask-linear-to":A()}],"mask-image-t-from-pos":[{"mask-t-from":me()}],"mask-image-t-to-pos":[{"mask-t-to":me()}],"mask-image-t-from-color":[{"mask-t-from":A()}],"mask-image-t-to-color":[{"mask-t-to":A()}],"mask-image-r-from-pos":[{"mask-r-from":me()}],"mask-image-r-to-pos":[{"mask-r-to":me()}],"mask-image-r-from-color":[{"mask-r-from":A()}],"mask-image-r-to-color":[{"mask-r-to":A()}],"mask-image-b-from-pos":[{"mask-b-from":me()}],"mask-image-b-to-pos":[{"mask-b-to":me()}],"mask-image-b-from-color":[{"mask-b-from":A()}],"mask-image-b-to-color":[{"mask-b-to":A()}],"mask-image-l-from-pos":[{"mask-l-from":me()}],"mask-image-l-to-pos":[{"mask-l-to":me()}],"mask-image-l-from-color":[{"mask-l-from":A()}],"mask-image-l-to-color":[{"mask-l-to":A()}],"mask-image-x-from-pos":[{"mask-x-from":me()}],"mask-image-x-to-pos":[{"mask-x-to":me()}],"mask-image-x-from-color":[{"mask-x-from":A()}],"mask-image-x-to-color":[{"mask-x-to":A()}],"mask-image-y-from-pos":[{"mask-y-from":me()}],"mask-image-y-to-pos":[{"mask-y-to":me()}],"mask-image-y-from-color":[{"mask-y-from":A()}],"mask-image-y-to-color":[{"mask-y-to":A()}],"mask-image-radial":[{"mask-radial":[K,G]}],"mask-image-radial-from-pos":[{"mask-radial-from":me()}],"mask-image-radial-to-pos":[{"mask-radial-to":me()}],"mask-image-radial-from-color":[{"mask-radial-from":A()}],"mask-image-radial-to-color":[{"mask-radial-to":A()}],"mask-image-radial-shape":[{"mask-radial":[`circle`,`ellipse`]}],"mask-image-radial-size":[{"mask-radial":[{closest:[`side`,`corner`],farthest:[`side`,`corner`]}]}],"mask-image-radial-pos":[{"mask-radial-at":b()}],"mask-image-conic-pos":[{"mask-conic":[W]}],"mask-image-conic-from-pos":[{"mask-conic-from":me()}],"mask-image-conic-to-pos":[{"mask-conic-to":me()}],"mask-image-conic-from-color":[{"mask-conic-from":A()}],"mask-image-conic-to-color":[{"mask-conic-to":A()}],"mask-mode":[{mask:[`alpha`,`luminance`,`match`]}],"mask-origin":[{"mask-origin":[`border`,`padding`,`content`,`fill`,`stroke`,`view`]}],"mask-position":[{mask:oe()}],"mask-repeat":[{mask:se()}],"mask-size":[{mask:ce()}],"mask-type":[{"mask-type":[`alpha`,`luminance`]}],"mask-image":[{mask:[`none`,K,G]}],filter:[{filter:[``,`none`,K,G]}],blur:[{blur:he()}],brightness:[{brightness:[W,K,G]}],contrast:[{contrast:[W,K,G]}],"drop-shadow":[{"drop-shadow":[``,`none`,p,Gd,zd]}],"drop-shadow-color":[{"drop-shadow":A()}],grayscale:[{grayscale:[``,W,K,G]}],"hue-rotate":[{"hue-rotate":[W,K,G]}],invert:[{invert:[``,W,K,G]}],saturate:[{saturate:[W,K,G]}],sepia:[{sepia:[``,W,K,G]}],"backdrop-filter":[{"backdrop-filter":[``,`none`,K,G]}],"backdrop-blur":[{"backdrop-blur":he()}],"backdrop-brightness":[{"backdrop-brightness":[W,K,G]}],"backdrop-contrast":[{"backdrop-contrast":[W,K,G]}],"backdrop-grayscale":[{"backdrop-grayscale":[``,W,K,G]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[W,K,G]}],"backdrop-invert":[{"backdrop-invert":[``,W,K,G]}],"backdrop-opacity":[{"backdrop-opacity":[W,K,G]}],"backdrop-saturate":[{"backdrop-saturate":[W,K,G]}],"backdrop-sepia":[{"backdrop-sepia":[``,W,K,G]}],"border-collapse":[{border:[`collapse`,`separate`]}],"border-spacing":[{"border-spacing":w()}],"border-spacing-x":[{"border-spacing-x":w()}],"border-spacing-y":[{"border-spacing-y":w()}],"table-layout":[{table:[`auto`,`fixed`]}],caption:[{caption:[`top`,`bottom`]}],transition:[{transition:[``,`all`,`colors`,`opacity`,`shadow`,`transform`,`none`,K,G]}],"transition-behavior":[{transition:[`normal`,`discrete`]}],duration:[{duration:[W,`initial`,K,G]}],ease:[{ease:[`linear`,`initial`,_,K,G]}],delay:[{delay:[W,K,G]}],animate:[{animate:[`none`,v,K,G]}],backface:[{backface:[`hidden`,`visible`]}],perspective:[{perspective:[h,K,G]}],"perspective-origin":[{"perspective-origin":x()}],rotate:[{rotate:ge()}],"rotate-x":[{"rotate-x":ge()}],"rotate-y":[{"rotate-y":ge()}],"rotate-z":[{"rotate-z":ge()}],scale:[{scale:_e()}],"scale-x":[{"scale-x":_e()}],"scale-y":[{"scale-y":_e()}],"scale-z":[{"scale-z":_e()}],"scale-3d":[`scale-3d`],skew:[{skew:ve()}],"skew-x":[{"skew-x":ve()}],"skew-y":[{"skew-y":ve()}],transform:[{transform:[K,G,``,`none`,`gpu`,`cpu`]}],"transform-origin":[{origin:x()}],"transform-style":[{transform:[`3d`,`flat`]}],translate:[{translate:ye()}],"translate-x":[{"translate-x":ye()}],"translate-y":[{"translate-y":ye()}],"translate-z":[{"translate-z":ye()}],"translate-none":[`translate-none`],zoom:[{zoom:[Sd,K,G]}],accent:[{accent:A()}],appearance:[{appearance:[`none`,`auto`]}],"caret-color":[{caret:A()}],"color-scheme":[{scheme:[`normal`,`dark`,`light`,`light-dark`,`only-dark`,`only-light`]}],cursor:[{cursor:[`auto`,`default`,`pointer`,`wait`,`text`,`move`,`help`,`not-allowed`,`none`,`context-menu`,`progress`,`cell`,`crosshair`,`vertical-text`,`alias`,`copy`,`no-drop`,`grab`,`grabbing`,`all-scroll`,`col-resize`,`row-resize`,`n-resize`,`e-resize`,`s-resize`,`w-resize`,`ne-resize`,`nw-resize`,`se-resize`,`sw-resize`,`ew-resize`,`ns-resize`,`nesw-resize`,`nwse-resize`,`zoom-in`,`zoom-out`,K,G]}],"field-sizing":[{"field-sizing":[`fixed`,`content`]}],"pointer-events":[{"pointer-events":[`auto`,`none`]}],resize:[{resize:[`none`,``,`y`,`x`]}],"scroll-behavior":[{scroll:[`auto`,`smooth`]}],"scrollbar-thumb-color":[{"scrollbar-thumb":A()}],"scrollbar-track-color":[{"scrollbar-track":A()}],"scrollbar-gutter":[{"scrollbar-gutter":[`auto`,`stable`,`both`]}],"scrollbar-w":[{scrollbar:[`auto`,`thin`,`none`]}],"scroll-m":[{"scroll-m":w()}],"scroll-mx":[{"scroll-mx":w()}],"scroll-my":[{"scroll-my":w()}],"scroll-ms":[{"scroll-ms":w()}],"scroll-me":[{"scroll-me":w()}],"scroll-mbs":[{"scroll-mbs":w()}],"scroll-mbe":[{"scroll-mbe":w()}],"scroll-mt":[{"scroll-mt":w()}],"scroll-mr":[{"scroll-mr":w()}],"scroll-mb":[{"scroll-mb":w()}],"scroll-ml":[{"scroll-ml":w()}],"scroll-p":[{"scroll-p":w()}],"scroll-px":[{"scroll-px":w()}],"scroll-py":[{"scroll-py":w()}],"scroll-ps":[{"scroll-ps":w()}],"scroll-pe":[{"scroll-pe":w()}],"scroll-pbs":[{"scroll-pbs":w()}],"scroll-pbe":[{"scroll-pbe":w()}],"scroll-pt":[{"scroll-pt":w()}],"scroll-pr":[{"scroll-pr":w()}],"scroll-pb":[{"scroll-pb":w()}],"scroll-pl":[{"scroll-pl":w()}],"snap-align":[{snap:[`start`,`end`,`center`,`align-none`]}],"snap-stop":[{snap:[`normal`,`always`]}],"snap-type":[{snap:[`none`,`x`,`y`,`both`]}],"snap-strictness":[{snap:[`mandatory`,`proximity`]}],touch:[{touch:[`auto`,`none`,`manipulation`]}],"touch-x":[{"touch-pan":[`x`,`left`,`right`]}],"touch-y":[{"touch-pan":[`y`,`up`,`down`]}],"touch-pz":[`touch-pinch-zoom`],select:[{select:[`none`,`text`,`all`,`auto`]}],"will-change":[{"will-change":[`auto`,`scroll`,`contents`,`transform`,K,G]}],fill:[{fill:[`none`,...A()]}],"stroke-w":[{stroke:[W,Bd,Nd,Pd]}],stroke:[{stroke:[`none`,...A()]}],"forced-color-adjust":[{"forced-color-adjust":[`auto`,`none`]}]},conflictingClassGroups:{"container-named":[`container-type`],overflow:[`overflow-x`,`overflow-y`],overscroll:[`overscroll-x`,`overscroll-y`],inset:[`inset-x`,`inset-y`,`inset-bs`,`inset-be`,`start`,`end`,`top`,`right`,`bottom`,`left`],"inset-x":[`start`,`end`,`right`,`left`],"inset-y":[`inset-bs`,`inset-be`,`top`,`bottom`],flex:[`basis`,`grow`,`shrink`],gap:[`gap-x`,`gap-y`],p:[`px`,`py`,`ps`,`pe`,`pbs`,`pbe`,`pt`,`pr`,`pb`,`pl`],px:[`ps`,`pe`,`pr`,`pl`],py:[`pbs`,`pbe`,`pt`,`pb`],m:[`mx`,`my`,`ms`,`me`,`mbs`,`mbe`,`mt`,`mr`,`mb`,`ml`],mx:[`ms`,`me`,`mr`,`ml`],my:[`mbs`,`mbe`,`mt`,`mb`],size:[`w`,`h`],"font-size":[`leading`],"fvn-normal":[`fvn-ordinal`,`fvn-slashed-zero`,`fvn-figure`,`fvn-spacing`,`fvn-fraction`],"fvn-ordinal":[`fvn-normal`],"fvn-slashed-zero":[`fvn-normal`],"fvn-figure":[`fvn-normal`],"fvn-spacing":[`fvn-normal`],"fvn-fraction":[`fvn-normal`],"line-clamp":[`display`,`overflow`],rounded:[`rounded-s`,`rounded-e`,`rounded-t`,`rounded-r`,`rounded-b`,`rounded-l`,`rounded-ss`,`rounded-se`,`rounded-ee`,`rounded-es`,`rounded-tl`,`rounded-tr`,`rounded-br`,`rounded-bl`],"rounded-s":[`rounded-ss`,`rounded-es`],"rounded-e":[`rounded-se`,`rounded-ee`],"rounded-t":[`rounded-tl`,`rounded-tr`],"rounded-r":[`rounded-tr`,`rounded-br`],"rounded-b":[`rounded-br`,`rounded-bl`],"rounded-l":[`rounded-tl`,`rounded-bl`],"border-spacing":[`border-spacing-x`,`border-spacing-y`],"border-w":[`border-w-x`,`border-w-y`,`border-w-s`,`border-w-e`,`border-w-bs`,`border-w-be`,`border-w-t`,`border-w-r`,`border-w-b`,`border-w-l`],"border-w-x":[`border-w-s`,`border-w-e`,`border-w-r`,`border-w-l`],"border-w-y":[`border-w-bs`,`border-w-be`,`border-w-t`,`border-w-b`],"border-color":[`border-color-x`,`border-color-y`,`border-color-s`,`border-color-e`,`border-color-bs`,`border-color-be`,`border-color-t`,`border-color-r`,`border-color-b`,`border-color-l`],"border-color-x":[`border-color-s`,`border-color-e`,`border-color-r`,`border-color-l`],"border-color-y":[`border-color-bs`,`border-color-be`,`border-color-t`,`border-color-b`],translate:[`translate-x`,`translate-y`,`translate-none`],"translate-none":[`translate`,`translate-x`,`translate-y`,`translate-z`],"scroll-m":[`scroll-mx`,`scroll-my`,`scroll-ms`,`scroll-me`,`scroll-mbs`,`scroll-mbe`,`scroll-mt`,`scroll-mr`,`scroll-mb`,`scroll-ml`],"scroll-mx":[`scroll-ms`,`scroll-me`,`scroll-mr`,`scroll-ml`],"scroll-my":[`scroll-mbs`,`scroll-mbe`,`scroll-mt`,`scroll-mb`],"scroll-p":[`scroll-px`,`scroll-py`,`scroll-ps`,`scroll-pe`,`scroll-pbs`,`scroll-pbe`,`scroll-pt`,`scroll-pr`,`scroll-pb`,`scroll-pl`],"scroll-px":[`scroll-ps`,`scroll-pe`,`scroll-pr`,`scroll-pl`],"scroll-py":[`scroll-pbs`,`scroll-pbe`,`scroll-pt`,`scroll-pb`],touch:[`touch-x`,`touch-y`,`touch-pz`],"touch-x":[`touch`],"touch-y":[`touch`],"touch-pz":[`touch`]},conflictingClassGroupModifiers:{"font-size":[`leading`]},postfixLookupClassGroups:[`container-type`],orderSensitiveModifiers:[`*`,`**`,`after`,`backdrop`,`before`,`details-content`,`file`,`first-letter`,`first-line`,`marker`,`placeholder`,`selection`]}});function q(...e){return rf(Iu(e))}function af({className:e,type:t,...n}){return(0,P.jsx)(`input`,{type:t,"data-slot":`input`,className:q(`flex h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30`,`focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50`,e),...n})}function of({className:e,children:t,viewportRef:n,...r}){return(0,P.jsxs)($l,{"data-slot":`scroll-area`,className:q(`relative overflow-hidden`,e),...r,children:[(0,P.jsx)(nu,{ref:n,"data-slot":`scroll-area-viewport`,className:`size-full rounded-[inherit] outline-none transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:ring-ring/50 [&>div]:!block`,children:t}),(0,P.jsx)(sf,{}),(0,P.jsx)(bu,{})]})}function sf({className:e,orientation:t=`vertical`,...n}){return(0,P.jsx)(su,{"data-slot":`scroll-area-scrollbar`,orientation:t,className:q(`flex touch-none select-none p-px transition-colors`,t===`vertical`&&`h-full w-2.5 border-l border-l-transparent`,t===`horizontal`&&`h-2.5 flex-col border-t border-t-transparent`,e),...n,children:(0,P.jsx)(_u,{"data-slot":`scroll-area-thumb`,className:`relative flex-1 rounded-full bg-border`})})}var cf={"site.name":`Radiant`,"site.docs":`Docs`,"site.skipToContent":`Skip to content`,"nav.guides":`Guides`,"nav.api":`API Reference`,"nav.github":`GitHub repository`,"nav.openMenu":`Open navigation`,"nav.filterTypes":`Filter types…`,"nav.noTypes":`No types match “{query}”.`,"nav.more":`More`,"theme.toggle":`Toggle theme`,"theme.light":`Light`,"theme.dark":`Dark`,"theme.system":`System`,"search.open":`Search documentation…`,"search.placeholder":`Search guides, types and members…`,"search.empty":`No results for “{query}”.`,"search.loading":`Loading members…`,"search.guides":`Guides`,"search.types":`Types`,"search.members":`Members`,"search.suggested":`Suggested`,"search.navigate":`to navigate`,"search.select":`to open`,"search.close":`to close`,"search.title":`Search`,"home.title":`Radiant Engine`,"home.headline":`Build your world.`,"home.tagline":`A complete C# game engine, from the first prototype to the final release.`,"home.getStarted":`Get started`,"home.browseApi":`Browse the API`,"home.featuresTitle":`Explore the engine`,"home.feature.ecs.title":`Entities`,"home.feature.ecs.body":`Attach plain-data components and query thousands of entities in parallel.`,"home.feature.systems.title":`Systems`,"home.feature.systems.body":`Add behavior that runs every frame, in the right order, with pausing built in.`,"home.feature.renderer.title":`Renderer`,"home.feature.renderer.body":`Draw shapes, sprites, text and shader passes with one fluent API.`,"home.feature.lighting.title":`Lighting`,"home.feature.lighting.body":`Choose HRC for emissive 2D worlds, or raster lighting and path tracing for 2D and 3D scenes.`,"home.feature.inspector.title":`Inspector`,"home.feature.inspector.body":`Build tuning panels in a few lines and edit entities while the game runs.`,"home.feature.runtime.title":`Runtime`,"home.feature.runtime.body":`Open a window, read input, keep time and simulate without a window for tests.`,"home.firstScene.title":`Your first scene`,"home.firstScene.body":`Twelve colored lights orbit a dark triangle, surrounded by 150 dots in five outer rings. Place or erase dots while the lighting updates.`,"home.firstScene.more":`Read the getting started guide`,"home.noData":`API data has not been generated yet. Run eng/docs.sh from the repository root (requires the .NET SDK).`,"footer.label":`Site footer`,"footer.navigation":`Footer navigation`,"footer.github":`Source on GitHub`,"footer.documentation":`Documentation`,"footer.project":`Project`,"footer.issues":`Report an issue`,"footer.releases":`Releases`,"footer.changelog":`Commit history`,"footer.allTypes":`Explore all types`,"footer.backToTop":`Back to top`,"footer.credit":`Created by Lester Cordero Murillo.`,"guides.sections.start":`Getting started`,"guides.sections.worlds":`Worlds and characters`,"guides.sections.ecs":`ECS`,"guides.sections.generalRendering":`General rendering`,"guides.sections.advancedRendering":`Advanced rendering`,"guides.sections.tools":`Tools`,"guides.sections.runtime":`Runtime`,"guides.nav.introduction":`Introduction`,"guides.nav.shaders":`Shaders`,"guides.overviewTitle":`Radiant Engine`,"guides.editOnGithub":`Edit this page on GitHub`,"guides.previous":`Previous`,"guides.next":`Next`,"guides.notFound":`Guide not found.`,"reference.title":`API Reference`,"reference.description":`{types} public types and {members} members generated from radiant.csproj. Signatures link to their declarations; summaries come from XML doc comments.`,"reference.filter":`Filter by type name or summary…`,"reference.noMatches":`No types match “{query}”.`,"reference.members":`{count} members`,"reference.filterMembers":`Filter members…`,"reference.noMemberMatches":`No members match “{query}”.`,"reference.namespace":`Namespace`,"reference.openInEditor":`Open in VS Code`,"reference.inheritance":`Inheritance`,"reference.implements":`Implements`,"reference.derived":`Derived types`,"reference.implementations":`Implementations`,"reference.nested":`Nested types`,"reference.containingType":`Declared in`,"reference.extensions":`Extension methods`,"reference.examples":`Examples`,"reference.example":`Example`,"reference.remarks":`Remarks`,"reference.parameters":`Parameters`,"reference.typeParameters":`Type parameters`,"reference.returns":`Returns`,"reference.value":`Value`,"reference.exceptions":`Exceptions`,"reference.overrides":`Overrides`,"reference.implementsMember":`Implements`,"reference.inherited":`Inherited from {type}`,"reference.inheritedMembers":`Inherited members`,"reference.obsolete":`Obsolete`,"reference.noSummary":`No summary documented.`,"reference.default":`Default: {value}`,"reference.overloads":`{count} overloads`,"reference.copy":`Copy declaration`,"reference.copied":`Copied`,"reference.notFound":`Type “{id}” is not part of the generated API.`,"reference.name":`Name`,"reference.description.column":`Description`,"reference.valueColumn":`Value`,"reference.sections.values":`Values`,"reference.sections.constructors":`Constructors`,"reference.sections.fields":`Fields`,"reference.sections.properties":`Properties`,"reference.sections.events":`Events`,"reference.sections.methods":`Methods`,"reference.sections.operators":`Operators`,"reference.sections.overview":`Overview`,"kind.class":`class`,"kind.struct":`struct`,"kind.interface":`interface`,"kind.enum":`enum`,"kind.delegate":`delegate`,"kind.constructor":`constructor`,"kind.field":`field`,"kind.constant":`constant`,"kind.property":`property`,"kind.indexer":`indexer`,"kind.event":`event`,"kind.method":`method`,"kind.operator":`operator`,"kind.value":`value`,"toc.title":`On this page`,"code.copy":`Copy code`,"code.copied":`Copied`,"error.notFound":`Page not found`,"error.notFoundBody":`The page you are looking for does not exist or was renamed.`,"error.home":`Back to home`};function J(e,t){let n=cf[e];return t?n.replace(/\{(\w+)\}/g,(e,n)=>n in t?String(t[n]):e):n}var lf={hrc:`lighting`,udr4:`upscaling`,"tree-lighting":`subsurface-scattering`},uf=e=>{let t=e.replace(/\.md$/,``).replace(/([a-z])([A-Z])/g,`$1-$2`).replace(/([A-Z]+)([A-Z][a-z])/g,`$1-$2`).toLowerCase();return lf[t]??t},df=`# 3D scenes

Build 3D scenes from meshes, cameras and transforms. In the standard 3D pipeline,
use the [camera controls](CameraControls.md) to frame a surface with a curved edge.
Under **Lighting → Renderer**, choose **Wireframe** to inspect its triangles at
display resolution. Switch to **Raster** for direct lighting or **ReSTIRPTGI**
to see how light bounces between surfaces. To inspect unlit materials, choose
**Raster** and then **Geometry / Color** in the buffer selector.

Open [Atrium](Examples.md#atrium) to compare the balcony in both views or
play a film on the [cinema wall](Examples.md#signal). In [Night Pool](Examples.md#night-pool),
watch the screen's reflection move with the water.

## Build a 3D entity

| Component | What it holds |
| --- | --- |
| \`Transform3D\` | Position, rotation in radians, scale |
| \`Mesh3D\` | A shared mesh and its base color |
| \`Camera3D\` | Perspective, orthographic or isometric camera (Y up) |
| \`SurfaceEmission\` | Optional HDR emission that can light other surfaces in a traced scene |

Start with a red cube. If you can see it, the camera and mesh agree on where the scene begins.

\`\`\`csharp
int cube = ECS.CreateEntity(new Vector3(0, 0.5f, 0));
ECS.AddComponent<Mesh3D>(cube) = new Mesh3D { Geometry = Mesh.Cube, Color = new Color(200, 40, 40) };

int camera = ECS.CreateEntity();
ECS.AddComponent<Camera3D>(camera) = new Camera3D { Position = new Vector3(0, 2, 6), Target = Vector3.Zero };
\`\`\`

Scale the unit primitives \`Mesh.Plane\`, \`Mesh.Cube\`, \`Mesh.Sphere\` and \`Mesh.Pyramid\` with
\`Transform3D\`. You can also [build meshes](Math.md#meshes) from vertices and indices.
Any number of entities can share a mesh.

## Tile a material on a mesh

Assign the scene's linear RGB texture to \`MeshGeometry3D.AlbedoAtlas\` before the
first draw. On each textured mesh, set \`Mesh3D.AlbedoRegion\` to the normalized
origin and size of its tile, measured from the first texel center to the last.
The mesh UVs repeat within that region. The sampled color multiplies \`Mesh3D.Color\`.
A zero region keeps the solid color. A tintable tile packs linear brightness, tangent normal XY
and height into RGBA. Use \`TextureStream.UploadTintable\` for a prepared material and pass
its returned region to \`Mesh3D.AlbedoRegion\`. A negative region height marks a packed tile.
For [thin-sheet transmission](TreeLighting.md#thin-sheet-transmission), the height channel describes relative thickness.

A tiled \`SurfaceReflection.Texture\` uses the
same layout. For wood, align the grain across both maps so that polished areas
catch the light in the right places.

## Generate mountains and biomes

Use [PerlinField](../src/Radiant.Core/Generation/PerlinField.cs) in world coordinates so adjacent patches share the same features.
\`Fractal\` adds signed detail at successively smaller scales. \`Ridged\` concentrates that detail along connected crests.
The 2D \`PerlinNoise2D\` system accepts the same \`GenerationSeed\` and uses the same gradient field.

Use [PerlinLayers](../src/Radiant.Core/Generation/PerlinLayers.cs) to combine independent scales.
Build the layers once and share the sampler across terrain workers.

\`\`\`csharp
var coast = new PerlinLayers(new GenerationSeed(42),
    new("islands", Wavelength: 4000, Amplitude: 900, Octaves: 3, Persistence: 0.45f),
    new("coves", Wavelength: 320, Amplitude: 120, Octaves: 2),
    new("reefs", Wavelength: 80, Amplitude: 24, Octaves: 3, Ridged: true));
float CoastDistance(float x, float z) => coast.Sample(new Vector2(x, z)) - 60;
\`\`\`

Here positive values mark land. Increase the \`islands\` wavelength for wider islands or the
\`coves\` amplitude for deeper inlets. Each key selects a stable seed, orientation and offset.
Add another key to introduce detail without moving the existing patterns. Each layer sums 1 to 16
octaves and scales the result by its amplitude. The layers then add directly. A ridged layer adds
only positive relief with a positive amplitude. Use a negative amplitude to cut gullies.

For a mountain range around a level valley, combine \`MountainRange\` with a height field.

\`\`\`csharp
var seed = new GenerationSeed(42);
var range = new MountainRange(seed.Fork("range"), width: 400, relief: 320);
var climate = new PerlinField(seed.Fork("climate"));
var field = new HeightField(new(-800, -800), 800, 800, 2, (x, z) =>
{
    var p = new Vector2(x, z);
    return range.Elevation(p, p.Length() - 160);
});
var mountains = Mesh.Grid(field.Columns, field.Rows, (i, j) =>
{
    var (point, normal) = field.Vertex(i, j);
    var position = new Vector2(point.X, point.Z);
    var biome = SurfaceBiomes.Evaluate(point.Y, normal.Y, snowLine: 150,
        variation: climate.Fractal(position / 50, 5));
    return new MeshVertex(point, normal, new Vector2(biome.Snow, 0));
});
\`\`\`

Here \`position\` is a world XZ point. The first 160 metres around the origin stay level.
Replace the radius with distance to a road, river or district to protect a different shape.
[HeightField](../src/Radiant.Core/Generation/HeightField.cs) counts cells. Use \`Vertex(i,j)\` for mesh vertices and split
each cell between \`(i+1,j)\` and \`(i,j+1)\` to match \`Sample\`.
For distant terrain, pass a positive \`heightTolerance\` in world units to \`Mesh.Grid\` to merge nearly flat cells.
The mesh keeps every sample along the patch border. Use \`preserve\` to retain interior samples near roads or shorelines.
Leave the tolerance at zero for an exact match with \`HeightField.Sample\`.

For close views of a coarse survey, \`field.Subdivide()\` halves the sample spacing
and rounds crests with a cubic B-spline. Pass a predicate in world XZ to protect
roads or level lots. The perimeter stays linear between the original samples.

\`\`\`csharp
var fine = field.Subdivide().Subdivide();
var slope = TerrainPatch.Build(fine, 0, 0, fine.Columns, fine.Rows, stride: 4, heightTolerance: 0.12f);
\`\`\`

[\`TerrainPatch\`](../src/Radiant.Core/Rendering/Terrain/TerrainPatch.cs) measures
the height difference at each edge midpoint. It adds shorter edges on bends
and keeps every border sample where two patches meet. The stride sets the
largest cell width in fine intervals. Use the resulting triangles for ground
contact and vegetation. \`HeightField.Sample\` follows the regular grid.

Use \`biome.Rock\` and \`biome.Sand\` to mix the ground materials. Supply signed \`shoreDistance\` (positive inland)
and \`beachWidth\` to enable sand. For snow, set \`Mesh3D.Terrain\` and \`Mesh3D.TerrainSnow\` to true and store
\`biome.Snow\` in the U coordinate of each vertex. The coverage ranges from zero to one and keeps the four
paint channels available.

## Fit a road to surveyed terrain

[ElevationRaster](../src/Radiant.Core/Generation/ElevationRaster.cs) reads unsigned little-endian R16 elevation posts.
Rows advance along +Z and columns along +X. The origin locates the first post. The scale converts stored values to metres.
For a straight road, supply a 257 × 257 grid with a post every four metres and
heights stored in decimetres. The centre of the survey lies at the world origin.

\`\`\`csharp
var data = File.ReadAllBytes(Path.Combine(Services.ProjectDirectory, "Media", "Survey.r16"));
var survey = new ElevationRaster(data, 257, 257, new(-512, -512), new(4), 0.1f);
float Ground(float distance) => survey.Sample(new Vector2(-450 + distance, 0));
var road = new RoadProfile(900, Ground(0), Ground(900), Ground, maxGrade: 0.105f);
float midpoint = road.At(450);
\`\`\`

For a curve, sample the undisturbed terrain at the horizontal distance along its centreline.
Pass the same junction height to every connecting road. [RoadProfile](../src/Radiant.Core/Generation/RoadProfile.cs)
keeps the approaches level and rejects endpoints that cannot connect within the grade limit.
Use \`road.Bridges\` to place abutments and keep the ground open under each span.
Elsewhere, compare \`road.At(distance)\` with \`Ground(distance)\`. Cut into the slope
where the road lies below ground and add fill where it lies above.

## Stream terrain beyond a designed map

Assign a [TerrainClipmap](../src/Radiant.Core/Rendering/Terrain/TerrainClipmap.cs) to
\`MeshGeometry3D.Horizon\` before the first frame. Supply a \`TerrainAtlas\` with grass,
sand, rock and soil in that order. For an existing map, pass the rectangle occupied
by the original meshes. Omit the rectangle to generate terrain everywhere.

\`\`\`csharp
var inset = new GenerationArea(-512, -512, 512, 512);
meshes.Horizon = new TerrainClipmap(Height, Cover, inset);
\`\`\`

\`Height(float x, float z)\` returns metres above the scene origin. \`Cover(Vector3 position,
Vector3 normal)\` returns a \`Vector2\` containing snow coverage and a signed material
weight. Positive values expose rock and negative values add sand. Use deterministic,
thread-safe samplers of world coordinates. Match the heights and slopes along
the survey perimeter before blending into the generated field.
The rectangle needs an integer origin and dimensions divisible by four metres.
Keep matching posts every four metres along all four edges.
By default the open ocean leaves the inset free for separate surf meshes.
Set \`OceanCoversInset = true\` on the clipmap when the same ocean continues
through the inset, for example into harbour channels between painted banks.
For close views of hills, pass \`nearSpacing: 2\` after the inset to add a
two-metre grid around the perspective camera and in zoomed parallel views.
Its extra border samples stay on the four-metre edges. Use \`GroundAt\` for contact with the loaded
triangles and fall back to the elevation sampler outside the loaded grid.

For grass, register the authored meshes once with \`ground.Ground(mesh)\` or
\`ground.Ground(mesh, snow: true)\` for terrain with snow in the first texture
coordinate. Call \`ground.UseTerrain(meshes.Horizon, meshes.Terrain.Paint)\`
to continue the same field beyond the inset. Roots follow the published
triangles and blend the painted edge into the surrounding biome. Use
\`ground.ExcludeCircle(center, radius)\` for round paving. Detach the horizon
with \`ground.UseTerrain(null)\` when replacing the streamed terrain.

The first frame builds the initial window. In perspective the quadtree follows
the camera in 64 metre steps. With a terrain horizon, the renderer extends
the default far plane to the streaming radius of 8192 metres without changing
the camera component. Custom clipping distances take precedence.

When distance fog is active, surfaces fade into the sky colour before the
camera or terrain limit. Looking down beyond the terrain shows horizon haze.
Clouds remain visible when the view crosses their actual altitude.

In orthographic and isometric views, the four corner rays determine the
ground area and automatic clipping range. Set \`TerrainClipmap.VerticalExtent\`
to the largest absolute elevation in metres if the terrain rises or drops
more than 640 metres from Y=0. The output resolution and \`MeshGeometry3D.PixelError\`
set the sample spacing within a bounded window. To give a surveyed map the same
detail as its surroundings, supply its ground meshes in \`TerrainClipmap.InsetMeshes\`
and sample the survey inside the rectangle. When spacing exceeds four metres
the complete window replaces those meshes together. Keep buildings, roads and
other independent features out of the set.

Call \`VegetationSystem.StreamForest(terrain, populate, canopies)\` to generate
trees on newly exposed land outside the inset. Workers receive half-open
world rectangles and may call the generator concurrently. Use
\`PlantDistribution.Scatter\` with a stable seed so returning to a tile
restores its trees. The camera frustum and the published terrain
bounds determine which stands to stream. Distant stands batch the canopy
projections directly. Approaching a stand or selecting an impostor creates
editable entities from those same sites. Edits last while the tile is resident.
Supply \`TerrainClipmap.Woodland\` with the same stand density for distant ground.
Pass the terrain as the third argument to \`PlantForest\` for surveyed stands
that should fade into this coverage at the same projected crown size.
Gardens and specimen trees can keep their individual canopies.

Workers reuse blocks and samples. Adjacent detail levels share vertices along
their edges. The renderer uploads replacements over several frames, then swaps
the window and releases retired buffers. Set \`WaterSurface3D.OpenOcean\` on a
sea mesh centred at its local origin to track the same area outside the rectangle.

Wireframe, Raster and ReSTIRPTGI show the streaming surface. ReSTIRPTGI
depth-tests it against primary hits. Moving the window leaves the static acceleration
structure intact. Ground painting applies to the original map.

## Shadows from streamed objects

Attach a \`FoliageLayer\` to \`MeshGeometry3D\` for trees and other streamed meshes.
Its \`TerrainScatter\` draws cast shadows even when \`Solid\` is false. That flag
controls camera collision. Supply an albedo region for opaque meshes or an
RGBA atlas for cutouts. Include nearby offscreen casters in custom gatherers.

Raster and ReSTIRPTGI use four local depth maps aligned with the
directional light. The inner squares start at 12 and 36 metres wide and scale
with the projected size of a pixel. Isometric and orthographic views center
detail on the framed casters and keep them within the first three maps.
The outer map covers shadows entering from outside the view. In perspective,
the three inner maps shift toward the ground ahead of the camera by up to
three quarters of each radius. This keeps fine shadows farther ahead at
the same texel size. The shift follows whole texels and falls to zero when
looking straight down. Elevated cameras still track the casters' footprint.
Each renderer blends four depth comparisons within a map to
smooth the edges of streamed shadows. ReSTIRPTGI combines these
shadows with those from the static scene and moving actors. A Gaussian
filter keeps contact edges sharp and softens them as the distance to the
nearest blocker grows. Ambient light and ground colour remain independent
of these shadows. Secondary rays and local lights still
use the trace scene.

## Paint the ground

Create a \`TerrainPaint\` with exactly four named \`TerrainLayer\` values. Load a saved file before building the atlas.
For a generated landscape, call \`TerrainPaint.FromBase(weights, grass, sand, stone, soil)\`.
The thread-safe \`weights\` function takes world XZ and returns a \`Color\` with four byte weights
adding up to 255. Radiant samples this base every two metres. Painting creates detailed chunks
on demand and **Erase** restores the underlying mix. Regenerate the same base before loading edits.

Use a thread-safe loader for the three [aligned maps](../Assets/Textures/README.md#tintable-surfaces) of each layer.

\`\`\`csharp
meshes.Terrain = new TerrainAtlas(Services, paint, loadMaps);
ECS.GetComponent<Mesh3D>(ground).Terrain = true;
if (Services.Inspector.IsSupported) Services.Inspector.AddTerrainTools(meshes, savePath);

// A two-metre brush paints sand at half strength along a line in world XZ.
paint.Paint(new Vector2(-5, 0), new Vector2(8, 0), 1, 2, 0.5f);
\`\`\`

With the tools registered, choose **Terrain > Tool > Paint** in the Inspector.
Drag over the landscape and click **Save terrain** to store brush weights and layer settings together.
Group multiple segments between \`BeginStroke()\` and \`EndStroke()\` for one undo step.
Layer zero covers untouched areas. The shader blends linear albedo, occlusion, normals and finish using the painted weights and height.
Meshes sharing the same world XZ coordinates share the mask. Painting leaves the geometry and trace hierarchy intact.

Pass a \`GenerationSeed\` as the fourth argument to \`TerrainAtlas\` to vary the fine relief.
Sand, stone and soil combine their height maps with two bands of Perlin noise.
On steep faces the material blends between three projections. At close range
the view ray samples the height field to reveal the sides of grains and cracks.
As those features shrink, filtered slopes carry the shading into the distance.
A uniform height map keeps its supplied normals and disables procedural relief.

Set \`TerrainStone = true\` on an opaque, textured \`FoliageDraw\` to give a
scattered rock the stone layer's relief while retaining the mesh's colour map.
The detail affects shading and parallax. For changes to silhouettes, contact
or collision, displace the source mesh and the clipmap elevation sampler.

The editable area spans −2560 m to just under 2560 m on both axes. The brush stores eight samples per metre in sparse 16 m chunks with shared edges.
Loading validates all chunks and retains the compressed data in memory. Only edited chunks need writable samples.
A 49 MiB GPU atlas holds all four material mip chains, distant overviews and up to 42 detailed chunks.
The renderer uploads at most four detailed masks per frame, prioritizing the brush and then the camera.
This streams paint detail to the GPU. The material maps and terrain mesh stay resident.

## Light a room with a textured screen

Add an emission map to a mesh with UVs. In ReSTIRPTGI, the image appears on the mesh and lights nearby surfaces.

\`\`\`csharp
ECS.AddComponent<SurfaceEmission>(screen) = new()
{
    Texture = image,
    Radiance = new Vector3(4)
};
\`\`\`

\`Radiance\` multiplies the linear RGB channels. A black pixel blocks rays and emits no light.
In **Entity Properties**, select **SurfaceEmission** and **Radiance**. Use the
colour picker and **Intensity** to change the light independently. Intensity
accepts values above one for HDR emission.

For a shared material, set \`Material.EmissiveTexture\` (also named \`Texture\`) and leave
\`SurfaceEmission.Texture\` unset. Without a \`SurfaceEmission\` component, the multiplier comes
from \`Material.Emissive\` including its brightness alpha. The base color still comes from \`Mesh3D.Color\`.

With light sampling enabled, ReSTIRPTGI samples the first distinct emission map directly
in the shader. The screen stays at two triangles. Changing the texture or using MonoGame
\`SetData\` refreshes lighting without rebuilding the hierarchy. GPU-only pixel changes do
not signal a revision. Additional distinct maps and native compute tracing (NRD or Vulkan
without light sampling) use readable \`Color\` or \`Vector4\` textures and split triangles at
texel boundaries, averaging down to at most 128 cells per axis.

### Stream a photo by projected size

Pack a 16:9 sRGB photo using FFmpeg. The default file holds five linear RGBA8 levels
from 240 × 135 through 3840 × 2160. Place the result under the project's \`Media/\` folder.

\`\`\`sh
python3 eng/pack-texture.py photo.jpg Plasma.rgba
\`\`\`

Open the stream in \`SetupScene\` and store it in a field. The Player supplies the project
directory. Keep the loose media file alongside the project when moving it.

\`\`\`csharp
plasma = Services.OpenTextureStream(Path.Combine(Services.ProjectDirectory, "Media", "Plasma.rgba"));
ECS.AddComponent<Material>(screen) = new() { EmissiveTexture = plasma.Texture };
ECS.AddComponent<SurfaceEmission>(screen) = new() { Radiance = new Vector3(3) };
\`\`\`

In \`Update\`, estimate the width in pixels from a front-facing panel's size, distance and
vertical field of view. Assign the returned texture each frame to every material using it.

\`\`\`csharp
float pixels = panelWidth * viewHeight / (2 * MathF.Max(distance, 0.01f) * MathF.Tan(camera.FieldOfView / 2));
ECS.GetComponent<Material>(screen).EmissiveTexture = plasma.Update(pixels);
\`\`\`

Each stream reads one level at a time asynchronously after the initial preview. Keep calling
\`Update\` each frame while \`Loading\` is true. The renderer blends the two levels and releases
the previous one when the transition finishes. Reversing the zoom during a transition reuses
both levels. Scene teardown cancels pending reads and releases resident textures.

### Play a looping video on the same surface

The Player can stream a local MP4 through FFmpeg on the system PATH. The scene owns the
decoder and its texture. Supply the frame rate and frame count of the video. For adaptive
resolution, use synchronized tracks with identical frame rates and durations, ordered by
increasing width. The first argument of each \`VideoLevel\` is its zero-based video track index.

\`\`\`csharp
// SetupScene, with a VideoTextureStream field named video
video = Services.OpenVideoStream(Path.Combine(Services.ProjectDirectory, "Media", "Nature.mp4"),
    25, 469, new VideoLevel(1, 960, 540), new VideoLevel(0, 3840, 2160));

// Update, using the projected width from the photo example
if (video.Update(pixels) is { } frame)
    ECS.GetComponent<Material>(screen).EmissiveTexture = frame;
\`\`\`

Playback is silent. FFmpeg decodes one frame ahead, converts RGB to approximate linear
light and loops the file. During a track change, the renderer blends the full frame with
a smaller copy of that same frame so motion stays synchronized. Fixed tracks skip this step.
Keep a still image on the material until the first frame arrives.
If decoding fails, \`Update\` returns null and \`Error\` contains the failure message. Use the
light-sampled shader path for video so the changing pixels keep the geometry intact.

To show several programs, create a shared atlas with \`Services.CreateTexture\`.
Give each channel a region matching one fixed-size video track. Use
\`TextureStream.TryUploadLevel(path, atlas, region)\` for its opening still, then
\`video.UpdateInto(atlas, region)\` once per visible channel per frame. Point all
screens at the atlas and map their UVs to the matching regions.

In static scenes with \`MeshRefreshInterval\` above one, \`FixedTextureBindings = true\`
keeps pixel updates live between component scans. Call \`InvalidateMeshes()\` when
replacing the texture on a mesh.

## Show it on screen

For a complete view, register [\`RenderPipeline3D\`](HRC.md#path-tracing) in \`SetupECS\`. To inspect the mesh colors in a custom pipeline, connect the geometry output to a flat renderer and a presenter.

\`\`\`csharp
var meshes = ECS.AddSystem<MeshGeometry3D>();
var geometry = ECS.AddSystem(new Geometry3D { Source = meshes, After = [meshes] });
var flat = ECS.AddSystem(new FlatRenderer { Input = geometry.GetOutput, After = [geometry] });
ECS.AddSystem(new RenderPresenter { Input = flat.GetOutput, After = [flat] });
\`\`\`

For lighting, connect \`Geometry3D\` to \`RasterRenderer\` or pass \`MeshGeometry3D\`
to \`ReSTIRPTGI\`. See [rendering pipelines](Rendering.md) for the image stages
that follow lighting.

## Animated water

Open [Night Pool](Examples.md#night-pool) to see how the water changes the reflections and the view of the pool floor.

Give a water entity a \`Transform3D\` and a \`WaterSurface3D\` with a subdivided
horizontal mesh. Keep the floor, banks and submerged objects in the opaque
scene. The water samples their lit colour and depth, so changing waves leave
the opaque scene and its lighting history intact.

Each surface references one of three water types. The scene shares optics,
reflection and foam settings across surfaces of each type. Each volume owns
its colour, mesh, motion and sampling settings.

\`\`\`csharp
ECS.AddComponent<WaterSurface3D>(entity) = new(WaterType.Pool) { Geometry = mesh };
var water = ECS.GetSystem<WaterRenderer3D>();
water.Material(WaterType.Pool).Caustics = 0.65f;
ECS.GetComponent<WaterSurface3D>(entity).Tint = new Color(72, 147, 156);
\`\`\`

\`Ocean\` starts with a blue tint. \`Pool\` and \`River\` start clear. Their colour
comes from the floor, lighting and reflection. Set \`WaterSurface3D.Tint\` to
override one volume, or set it to \`null\` to restore its default. Read
\`EffectiveTint\` for the resolved colour. A neutral water column transmits
\`exp(-distance / AbsorptionLength)\` of the bottom light. A tint absorbs
complementary colours more strongly as the path through water gets longer.

Add \`ECS.AddSystem<WaterSettings>()\` in \`SetupECS\`. Select water in the
preview to assign its **Type**, pick a **Color** or **Reset color** in
**Water surface**. Under **Motion**, zero speed freezes the current phase.
Negative speed reverses travel. Give strips of a continuous body of water
the same \`Group\` to edit them together. Leave independent surfaces ungrouped.

Choose **Edit type** or open **View → Water grading** and select a **Type**.
Edits last for the current session.

| Section | Controls |
| --- | --- |
| Optics | Adjust transparency, distortion and caustics. Zero distortion keeps the bottom image in place. |
| Reflections | Adjust intensity, roughness and highlight smoothness. Smoothness starts at 0% for sharp glints. On a beach, **Wet sand** sets how much of the reflection remains as waves retreat. |
| Foam | **Strength** and **Bubble size** control foam at objects, crests and the waterline. They start at 15% and 250%. On a beach, **Wash depth** starts at 45 cm and **Shore bubbles** controls how much of the thinning foam breaks into bubbles. |

Rivers start with **Strength** at 10% and **Wash depth** at 16 cm.
Foam follows the submerged slope of the bank as waves pass. It fades
at the waterline and disappears at the chosen depth. Flat shallows stay
clear. Set **Strength** to zero to turn it off.

### Reflections and refraction

Enable **Lighting → Reflections** and raise **Reflection** above zero in
**Water grading → Reflections**. With ReSTIRPTGI, the current wave normals
direct reflection rays into the scene. A ray that hits a
[video screen](#light-a-room-with-a-textured-screen) samples its emission
from the current frame, even when the screen is outside the camera view.
Rays that miss the scene show the sky. Without a tracer, water reflects
the sky and sunlight.

Under **Water surface → Resolution**, choose **Full**, **Half** or **Quarter**
for each effect. \`WaterSurface3D.ReflectionResolution\` sets the resolution
of the wave normals and traced reflections. \`RefractionResolution\` sets the
resolution of the view through the water. Both use \`WaterResolution\`.
\`RippleResolution\` and \`FoamResolution\` limit
the finest mip of the source textures. Along the shore, foam breaks into
larger flecks at reduced resolution. Quarter resolution also skips one
noise layer.

With spatial UDR reconstruction, \`RenderPipeline3D\` renders water at the
display resolution. For example, a 3840 × 2160 Raster view at Balanced
uses 1920 × 1080 for opaque geometry and 3840 × 2160 for the water layer.
The scene supplies the colour and depth for refraction. Water shortens
the distortion near depth changes so a ray aimed at the floor cannot
copy a swimmer's silhouette into the surrounding water. Reduced refraction
also checks the distance between the surface and the submerged object.

### Waves and wind

Swells travel in groups whose crests vary in length and spacing. The
shore and the open ocean share the same wave field in world coordinates.
Keep their wave and wind settings in sync so the crests meet across the
boundary. The renderer measures how much water each pixel covers. As the
camera pulls back, the slope facing the sun contributes more of the crest
contrast, while wave height contributes less. Waves too small to resolve
still spread sunlight and sky reflections along and across the wind.
The transition follows the zoom and viewport resolution. The scene's
distance fog still controls how the ocean blends into the horizon.

\`WaterSurface3D.Amplitude\`, \`WaterMaterial.FoamDepth\` and
\`WaterMaterial.AbsorptionLength\` use metres. Shorter absorption
lengths hide the floor sooner. \`WaveScale\` multiplies the wavelength and
\`WindAngle\` rotates the wave field in degrees. **Ripples** (\`RippleStrength\`)
also controls a fine layer of Perlin noise on oceans, pools and rivers.
It moves in world space so the current can bend the waves without
stretching this detail. Lower \`RippleStrength\` and \`Speed\` to calm a pool.

### Wakes and impacts

\`WaterRenderer3D\` tracks entities with \`CharacterController3D\` or
\`Movement3D\` after each movement step. Walking through water leaves a trail
of expanding rings. Entering or leaving the surface makes a stronger ripple.
In an ocean, waves striking a stationary body generate smaller ripples.
Their strength and spacing depend on amplitude, speed and wavelength.
Zero amplitude or speed stops new ripples from the swell. Stationary bodies
in pools and rivers stay quiet. Airborne and fully submerged bodies leave
the surface undisturbed.
Contact uses the mean water level and the triangles of the surface. Strips
with the same \`Group\` share their wakes.

For a scripted object, add \`WaterInteractor3D\` to its moving transform.
By default an object uses its mesh bounds. A positive \`Radius\` instead tests
a sphere in metres around the transform origin. The same component can tune
or disable an automatic wake. Edit \`Strength\` on the body in the Component
Inspector or **Water surface → Motion → Wakes** on the selected water
(\`WakeStrength\`). Both multipliers range from zero to two.

\`\`\`csharp
ECS.AddComponent<WaterInteractor3D>(floatId) = new() { Radius = 0.18f, Strength = 0.7f };
// A one-time impact at world XZ, even if the source has already disappeared.
water.EmitSplash(ECS.GetEntityRef(entity), new Vector2(hit.X, hit.Z), strength: 1.2f);
\`\`\`

Each wake contributes to a two-channel distortion map. The travelling
offsets stretch and compress the submerged image, bend reflections and shift
sun glints. Set the material's **Distortion** to zero to keep the bottom
image still.

The ocean also forms a narrow band of white bubbles where visible objects
cross the moving surface. The renderer uses the opaque depth around the
waterline, so a fixed pier needs no interaction component. **Foam** controls
this band independently of **Wakes**.

Wakes follow simulation time even on a windless pool with \`Speed = 0\`. Pausing
gameplay, animation or the water renderer freezes them. Up to 32 rings can
travel at once, each fading over 3.2 seconds.

### Shore and underwater views

For a beach with \`Surf = true\`, store signed distance offshore in UV.y and its derivative
along world X in UV.x. Use the same shoreline for the sand and the waves. Build the grid with
\`WaterSurface3D.ShoreGrid\`, starting row zero a few metres inland and
increasing the row index toward the sea. This keeps the wet edge on the
terrain even when viewed from water level. Dampness spreads a little beyond the
foam and fades offshore. Each point on the ground accumulates moisture
from recent waves. The mark fades over about eight seconds at unit speed
and scale, unless another wave reaches it first. The wet film reflects
the sky and direct light while it dries. Through the first centimetre of
water, the wet sand still reflects the sky. As the water deepens to eight
centimetres, the surface gradually takes over that reflection.
Set \`WaterMaterial.WetSandReflection\`
to zero to keep only the darker sand.

As the wash thins, the foam at its edge opens into individual bubbles.
The rims catch sunlight and stretch, pop or fade as the water retreats.
They stay inside the foam and disappear when the sand is exposed.
\`WaterMaterial.ShoreBubbles\` blends between continuous foam at zero and
fully resolved bubbles at one. It defaults to 0.9. Setting \`FoamStrength\`
to zero removes the foam and its bubbles while the wet sand keeps its
reflection and drying time.

For a perspective camera, the renderer checks whether the camera lies
under a water mesh, including gaps and the open-ocean inset.
Underwater light attenuation follows the length of the camera ray to the
floor or the surface. Looking up reveals the sky through the refracted
window. The bottom and walls of finite volumes belong in the opaque scene.

### Custom water pipelines

[\`RenderPipeline3D\`](../src/Radiant.Core/Systems/Rendering/RenderPipeline3D.cs)
connects water to the active view automatically. In a custom pipeline, run
\`WaterRenderer3D\` after lighting and reconstruction. Set \`Source\` to the
view's \`MeshGeometry3D\` and supply matching colour and normalized linear
depth textures through \`Input\` and \`Depth\`. For scene reflections, set
\`Tracer\` to the active \`ReSTIRPTGI\` that uses the same mesh source.

Assign the renderer to \`Water\` on the tone mapper, volume renderer and
temporal antialiaser. In perspective views, the tone mapper also reflects
visible clouds from the current volume pass.

Standalone water uses the input resolution. For a custom compositor, read
the alpha channel of \`WaterRenderer3D.GetOutput()\`.
Positive values give normalized water depth with linear radiance in RGB.
Zero leaves the scene unchanged. For negative values, multiply the opaque
ground colour by \`1 + alpha\`, then add the reflected light in RGB
before fog. Preserve the ground's depth and motion.

## Drive cameras with transforms

Give a camera entity a \`Transform3D\` and the transform positions and rotates it, while \`Camera3D\` keeps the lens
(field of view, clip range). Without a transform, the camera's \`Position\`, \`Target\` and \`Up\` decide where it
looks. The same works in 2D with \`Camera2D\` and \`Transform2D\`.

Use \`CameraEditor.SetProjection(ECS, camera, projection)\` to switch lenses while remembering the clip range
and zoom for each projection. See [Camera](CameraControls.md) for defaults, tracking and animation.

## Ask for extra buffers

\`Geometry3D\` produces color by default. Request normals and depth when another stage needs them, such as TAA or
the buffer inspector.

\`\`\`csharp
var geometry = ECS.AddSystem(new Geometry3D { Source = meshes, Channels = GeometryChannels.All, After = [meshes] });
\`\`\`

| Buffer | Contents |
| --- | --- |
| Color | Unlit base color, transparent background |
| Normals | World normals encoded as \`normal * 0.5 + 0.5\` |
| Depth | Linear depth divided by the camera's far plane |

## Diffuse light below a surface

Use [subsurface scattering](TreeLighting.md) to soften shading across a visible surface.
The managed view applies the skin profile to humanoids by default. For a custom
material, supply a [surface mask and matching guides](TreeLighting.md#custom-surfaces)
to \`SubsurfaceScattering\` before compositing reflections and emission.

## Render thin surfaces

Closed meshes hide their back faces. Set \`Mesh3D.DoubleSided = true\` to show both sides
of an open mesh. Set \`Mesh3D.Transmission\` above zero to let a directional light or
spotlight illuminate the back of a thin sheet. See [backlit leaves](TreeLighting.md#backlit-leaves)
for an example with varying thickness.

Objects can rest exactly on a surface. Where two faces touch, ray-traced renderers always pick the face seen from
behind, so a floor hides what stands on it when viewed from below and contacts never flicker; you do not need to lift
objects off the floor.

## Edit the scene live

Open **F1 → ECS → Open Entity Inspector**, pick an entity and edit any public field (positions, colors, lens
settings) while the scene runs. Every renderer updates immediately. Edits are not saved to your source files.
`,ff=`# Anti-aliasing

An edge can cross a pixel even when the centre of the pixel misses it. More lighting samples reduce path noise. To smooth a silhouette, choose how the view samples or reconstructs the edge.

## Smooth a 3D view

\`RenderPipeline3D\` starts with **Post AA → Auto**. It uses SMAA on the tone-mapped image. With guided UDR5, this runs on the reconstructed display surface, so a lower lighting resolution still gets full-sized edge detection. SMAA adds image passes without increasing path count. Wireframe shows raw edges.

When FSR 3.1 is actively upscaling, Auto lets FSR resolve the edges. At native scale, Auto uses SMAA again. An explicit **None** bypasses post AA. You can still select **FXAA** or **SMAA** explicitly.

For railings and wires thinner than a pixel, try **TAA** with **TAA jitter** under **F1 → View → Antialiasing**. This changes the sample position across frames. With a stationary camera and unchanged geometry, the pixel can contain both railing and sky samples. A moving camera uses depth to reject unrelated history. Jitter can require fresh visibility work even for a still view.

\`\`\`csharp
var view = RenderPipeline3D.Register(ECS);
view.AA.Mode = PostAAMode.TAA;
view.AA.JitterEnabled = true;
\`\`\`

## Pick a method

| Raster geometry (\`RasterSampler.Mode\`) | Post (\`AntiAliaser.Mode\`) |
| --- | --- |
| MSAA 2x / 4x / 8x: hardware multisampling | FXAA: fast edge smoothing |
| SSAA 2x / 3x: render bigger, then average | SMAA: sharper, high-quality edges |
| | TAA: smooth, stable edges using previous frames |

MSAA and SSAA apply to rasterization. TAA uses the camera and depth for reprojection and can also accept motion vectors. In a custom pipeline, supply the unjittered camera and a revision that changes when surfaces move.

## Combine geometry and post

Try 4× MSAA for geometry edges and TAA for shimmer as the camera moves.

\`\`\`csharp
var sampling = ECS.AddSystem(new RasterSampler { Mode = RasterAAMode.MSAA4x });
var meshes = ECS.AddSystem(new MeshGeometry3D { Sampling = sampling });
var geometry = ECS.AddSystem(new Geometry3D { Source = meshes, Channels = GeometryChannels.All, After = [meshes] });
var aa = ECS.AddSystem(new AntiAliaser
{
    Input = geometry.GetOutput,
    Mode = PostAAMode.TAA,
    Camera = () => meshes.SelectionCamera,
    Depth = () => geometry.DepthTexture,
    GeometryRevision = () => meshes.SurfaceRevision,
    OutputSize = () => meshes.ViewSize,
    After = [geometry]
});
aa.SetSampling(sampling);
ECS.AddSystem(new AntiAliaserSettings { Id = "mainAA", Source = aa, Sampling = sampling });
\`\`\`

\`AntiAliaserSettings\` adds the **Antialiasing** window under F1 → View. You can switch methods while the game runs. \`RasterSampler.ActualSamples\` reports the sample count the GPU supplied.

## Use TAA in 2D

Set \`ShapeGeometry2D.CaptureDepth = true\` so the 2D producer writes the depth TAA needs.

## Continue

- [Image quality](RenderingPipeline.md): balance anti-aliasing against lighting quality and upscaling.
- [UDR](UDR4.md): reconstruction that also stabilises edges.
`,pf=`# Project assets

A texture can appear on dozens of objects. Decide who will keep it alive before you share it. If the first object releases the only copy, the others lose their texture too.

## Load a shared asset

If your host provides an [asset service](../src/Radiant.Core/Assets/AssetServices.cs), pass it a typed \`AssetRef<T>\`. You get back a lease. Read the asset through \`Value\` and dispose the lease when you finish with it.

\`\`\`csharp
using var lease = await assets.LoadAsync(reference, cancellationToken);
var texture = lease.Value;
// Use the texture here, while the lease is alive.
\`\`\`

A second variable pointing to \`lease\` still refers to the same lease. If another object needs the asset for longer, give it \`lease.Retain()\` and have that object dispose its own lease when it finishes.

## Choose where to make changes

- For a sprite you draw yourself, [load the texture and draw it](Renderer.md#draw-sprites-and-text). Tint individual copies at draw time.
- For an image you generate each frame, [draw into a render target](GraphicsResources.md) and sample the result in the next pass.
- For a 3D object, [attach a mesh](3D.md#build-a-3d-entity) and adjust its transform. Several objects can share the same geometry.
`,mf=`# Camera

Open **ECS → Camera** or **View → Camera**. Press **F1** to show or hide the workspace.
The panel starts folded when the scene uses \`SystemCollections.Debugging\`.

Choose a camera if the scene has several. With more than four, search by ID or component type.
If several render views accept the camera, choose **Render view** and **Use selected camera**.
Selecting an entity in the Entity Inspector leaves the active view alone.

## Frame the shot

Move the pointer over the preview. **Navigate camera** starts enabled.

**Collision** starts on for each free perspective camera. The camera stops at the ground, floors and walls
and slides along them when you approach at an angle. Turn it off to fly through surfaces.

Scroll up to zoom in and down to zoom out. Each notch matches one click on **Zoom in** or **Zoom out**.
Zoom keeps the center of the frame fixed. It changes field of view in perspective, view height in parallel
projections and magnification in 2D.

| View | WASD | Left drag | Right drag |
| --- | --- | --- | --- |
| Perspective | Fly forward, left, back or right | Look around | Look around |
| Orthographic | Pan across the image | Pan | Look around |
| Isometric | Pan across the image | Pan | Pan |
| Look at, Follow and aim, Orbit | A/D circle the target. W/S change distance in perspective or elevation in orthographic. | Orbit the target | Orbit the target |
| 2D camera | Pan along the screen axes | Pan | Rotate |
| Fitted world or tile viewport | Pan | Pan | Pan |

**Q/E** descend and rise in 3D. **Shift** moves four times faster in the Inspector. **H** also moves right.
Follow and Attach use the current projection's controls and keep the new offset as the target moves.
The middle button stays available to the scene. Custom viewports can implement
\`IZoomableViewportCamera2D\` to support the wheel and zoom buttons.

Choose **Edit → Lens**. For 3D cameras, **Vignette** darkens the edges while keeping the center clear.
Set it to 0 to turn it off or 1 for black corners.
Bind the view's \`MeshGeometry3D\` to \`ToneMapper.SkySource\` even when there is no sky.

**Perspective** uses vertical field of view in degrees. **Orthographic** keeps parallel
lines parallel and allows free rotation. **Isometric** fixes the direction so all three world axes have the same
projected scale. **View height** is the visible vertical span in world units. Use **Edit → Transform** for precise
position and angles.

Each camera remembers its clip range, zoom and Inspector speed separately for each projection.
The first switch to a parallel view matches the current visible height. Subsequent switches restore
the saved height for that projection. Position and tracking remain shared as you move.

| Projection | Default near clip | Default far clip |
| --- | ---: | ---: |
| Perspective | 0.01 | 1000 |
| Orthographic | -100 | 1000 |
| Isometric | -100 | 1000 |

Distances are measured along the viewing direction in world units. In perspective, keep **Near clip** positive.
In a parallel view, a negative value includes geometry behind the camera. Set it to zero to start at the eye.
**Far clip** must be positive and greater than **Near clip**. A scene can supply its own starting range.

In **Orthographic** and **Isometric**, the default limits expand independently to include the scene.
This keeps the ground and roofs visible when you pan or zoom out. Enter a different value to fix that
plane at a specific distance. Restore **Near clip** to \`-100\` or **Far clip** to \`1000\` to fit that side again.

## Track an entity

Under **Edit → Tracking**, choose a mode and search for a target by ID or component.
You can also pick an entity in the preview and click **Use selection**. The target needs an
enabled transform of the same dimension. Change modes at any time without picking the target again.

For a single active perspective view, select an entity and use **Attach camera** in its
properties. Choose **First person** to look from its eye or **Third person** to start behind it.
The selector shows the active tracking mode, including **Attach**. Choose **Off** to release
the camera where it is. With several views, use the Camera panel.

### Control the attached entity

When the scene provides character input, **Entity Properties → Character controller**
lets an entity take control in Play. Enable it on a unit and attach the active camera.
Only the attached unit moves. Selecting another entity for editing leaves control alone.
Use **Camera → View** to switch between first and third person without changing players.
The Camera window also exposes **Character controller** for the attached unit, even
when the character is out of view. On the Tracking page, use the full **Tracking** selector.

In third person, drag with either mouse button to orbit and scroll to change the
follow distance. Both work in Play and Pause. Move forward to walk in the direction
of the view, even after circling the character. The character turns toward travel
and the camera follows without swinging around. Under **Edit → Tracking**, use
**Distance** to set the framing, **Shoulder offset** to shift the camera right or
left and **Damping** to smooth the follow. **Collision** brings the camera closer
when a wall or the ground blocks the view, then eases it back out.

In first person, horizontal dragging turns the body and vertical dragging tilts the
view. Pause to look around without turning the body. Walking stays level in both views.
Turn off **Character controller** to restore camera navigation without detaching.
The entity's \`CharacterController3D\` sets **WalkSpeed**, **RunSpeed** and **TurnSpeed**.
In third person, **FacingSpeed** limits how fast the body turns toward travel and
**Acceleration** controls starting, changing direction and braking.

### Camera tracking modes

| Mode | Behavior |
| --- | --- |
| Follow | Move with the target while keeping a world-space offset. |
| Attach | Rotate with the target. Offsets use its local axes. |
| First person | Look out from the target. Drag to turn your view. The eye follows without damping. |
| Third person | Start behind the target. Drag to orbit. With character control off, W/S changes distance and the camera follows the target's turns. |
| Look at | Keep the camera in place and aim at the target. |
| Follow and aim | Move with the target and keep it centered. |
| Orbit | Circle the target around the Y axis. Negative speed reverses direction. |

First and third person require perspective. **Snap to target** restores their initial framing.
Other modes keep the current position when chosen. For a custom mounting point, choose
**Attach**, click **Snap to target**, then adjust the offsets.
Set **Damping** to zero for immediate tracking or increase it to smooth motion.
2D and isometric cameras offer Follow and Attach. Changing to a projection that cannot use
the current mode keeps translation tracking.
**Detach** keeps the current view. Removing or disabling the target also releases the camera.

## Animate a shot

1. Choose **Edit → Animation** and click **Add keyframe**.
2. Pan, move, rotate or zoom. Add another keyframe for each stop.
3. Select a keyframe to revisit it. **Replace** updates its pose and lens. **Delete** removes it.
4. Set the transition time in seconds and the easing. **Hold** cuts to the next key at the end of the interval.
5. Press **Play** or drag **Time** to preview. **Loop** blends back to the first key. **Ping pong** retraces
   the path. **Rewind** returns to the start.

Manual navigation pauses playback. Tracking and playback continue with the panel hidden and in a paused
scene preview. Each camera keeps its own keys for the scene session. For a reusable shot, set it up in scene code.

## Use the SDK

A \`Camera3D\` or \`Camera2D\` entity can use its own pose or a matching transform. Lens settings always belong
to the camera. This example animates a camera relative to a moving target from \`SetupScene\`.

\`\`\`csharp
var camera = ECS.GetEntityRef(cameraId);
var rig = Services.Cameras.For3D(camera);
rig.Track(ECS.GetEntityRef(targetId), CameraTracking.FollowAndAim);
rig.Offset = new Vector3(0, 3, 8);
rig.Capture(3, CameraEasing.Smooth);
rig.Offset = new Vector3(4, 2, 5);
rig.Capture();
rig.Playback = CameraPlayback.PingPong;
rig.Play();
\`\`\`

Use \`Services.Cameras.For2D(camera)\` for a 2D animation. The rig runs without an inspector.
To open the panel from a system with the inspector registered, call
\`Scene.Services.Inspector.OpenCameraControls(ECS.GetEntityRef(cameraId))\`.

### Mount a perspective camera

Humanoid actors supply their own \`CameraMount3D\` on the root. For another unit, set
the eye and focus in model space. Both points follow the target's scale. Facing defaults
to local negative Z. Use \`Yaw = MathF.PI\` for a model facing positive Z.

\`\`\`csharp
var unit = ECS.GetEntityRef(unitId);
ECS.AddComponent<CameraMount3D>(unit) = new()
{
    Eye = new(0, 1.6f, -0.15f), Focus = new(0, 1, 0)
};
var rig = Services.Cameras.For3D(ECS.GetEntityRef(cameraId));
rig.Damping = 0.09f;
rig.ShoulderOffset = 0.32f;
rig.Track(unit, CameraTracking.ThirdPerson);
rig.ThirdPersonDistance = 2.6f;
// Switch to the same unit's eye.
rig.Track(unit, CameraTracking.FirstPerson);
\`\`\`

Without a mount, the camera uses the front of the mesh bounds for the eye and the
center for the focus. Both default to the transform origin when there is no mesh.

### Bind character input

Register \`CharacterController3DSystem\` during \`SetupECS\`. Supply a function that reads
held controls. Positive X moves right, positive Y moves forward and positive steering
turns right. Set \`LookDown\` between -1 (up) and 1 (down). Third person uses the
camera's horizontal axes. Set \`BodyRelative = true\` on a command to follow the unit's
facing for a scripted shot. First person and Attach always use the unit's facing,
including the mount yaw.

\`\`\`csharp
var controller = ECS.AddSystem<CharacterController3DSystem>();
controller.TurnButton = MouseButton.Right;
controller.ReadInput = input =>
{
    int Down(Key key) => input.IsDown(key) ? 1 : 0;
    return new(new(Down(Key.D) - Down(Key.A), Down(Key.W) - Down(Key.S)),
        Down(Key.Right) - Down(Key.Left), input.IsDown(Key.LeftShift))
        { LookDown = Down(Key.Down) - Down(Key.Up) };
};
\`\`\`

During scene setup, add \`ECS.AddComponent<CharacterController3D>(unit)\` and attach
the camera with \`Track\`. The system handles First person, Third person and Attach
on a perspective view. By default, \`GroundHeight(x, z)\` keeps the original clearance
over terrain. Without a height function, movement stays level.

For a character whose origin is at its feet, set \`CollisionEnabled = true\` on
\`CharacterController3D\`. With \`MeshGeometry3D\` active, the body slides along solid
meshes, climbs steps and follows the highest reachable floor. Keep \`GroundHeight\`
for terrain beneath structures and beyond the loaded meshes. The camera's
**Collision** setting controls only the view.

Adjust **CollisionRadius**, **CollisionHeight** and **StepHeight** on the selected
entity in world units. Leave an opening wider than twice the radius and taller
than the body. The controller ignores its own mesh and parts linked through
\`SelectionOwner3D\`. For scripted movement, call \`controller.Move(unit, velocity, dt)\`
once per fixed tick with a world-space XZ velocity and elapsed seconds.

For large traced scenes, add the component at load time to units that may move later.
Set \`Enabled = false\` until needed. This includes the units in the initial motion data
so their first movement can reuse the existing scene upload.

\`controller.ControlledEntity\` reports the active target. Multiple competing views
leave it empty. Without a render view, a single live 3D rig supports input replay.
Use \`CameraNavigation.Navigate\` in \`UpdatePreview\` for third person drag and wheel
input, including when the Inspector is hidden. The controller reads held steering in
Play. Pass keyboard look to \`Navigate\` for paused preview. \`TurnButton\` steers the
body in first person and Attach.

## Fitted worlds and tile viewports

**World view** pans and zooms around the center established by \`Renderer.FitWorld\`. Call \`FitWorld\` again
to restore the framing. Tileset zooms inside its cached tile grid and keeps room for light propagation.
All 2D views start at 500 pixels per second. The Inspector starts 3D cameras at 5 world units per second.
Gameplay brushes can check \`Scene.Services.Inspector.IsCameraInputActive\` to avoid editing during navigation.

For player controls, keep a \`CameraNavigation\` instance per view and call \`Navigate\` with the rig,
\`Controls\` and the distance for the frame from \`UpdatePreview\`. Use \`NavigateWorld\` for a fitted world.
Skip input and call \`CancelDrag()\` while the Inspector is editing text or has claimed camera input
through \`IsCameraInputActive\`. Pass \`allowPointer: false\` to \`Navigate\` over UI. For 2D painting,
\`NavigateWorld\` accepts \`middleOnly: true\` to keep the left and right buttons free.
`,hf=`# Compute shaders

Run your own GPU compute kernels on Vulkan and draw their results like any other texture, with no CPU round
trip.

## Enable compute

Compute needs the optional Vulkan runtime. Build it once, then build your game with it:

\`\`\`sh
python eng/build-vulkan-rt.py
dotnet build MyGame -p:RadiantVulkanRT=true
\`\`\`

The build needs Python 3.12+, CMake, a C/C++ compiler and \`glslangValidator\` (part of the Vulkan SDK). Check at
runtime with \`Renderer.Graphics.Compute.IsSupported\`. Use \`Renderer.Graphics.Compute.Check(new(width, height, pushConstantBytes))\` to check an image and constant layout against the device limits; its result includes \`IsSupported\` and \`Reason\`.

## Write a kernel

Write GLSL and compile it to SPIR-V:

\`\`\`sh
python eng/compile-compute.py shaders/Fill.comp artifacts/compute/Fill.spv
\`\`\`

Your kernel follows a few rules:

- The entry point is \`main\`.
- It writes one \`rgba32f image2D\` at set 0, binding 0. That image becomes the kernel's \`Output\` texture.
- Optional push constants must match the byte count you pass when creating the kernel (a multiple of four). Lay
  them out explicitly; a C# \`Vector3\` doesn't match GLSL padding.
- Declare the local group size in the shader and skip pixels outside the image.
- Write every pixel before reading it; new images start with undefined contents.

## Dispatch and draw

Create the kernel once. Each frame, dispatch it to fill the texture, then draw that texture.

\`\`\`csharp
// In Initialize:
kernel = Renderer.CreateComputeShader(File.ReadAllBytes("Fill.spv"), 65, 49, 16); // 65 × 49 pixels, 16 bytes of constants

// In Render:
Vector4 color = new(0.2f, 0.4f, 0.8f, 1);
kernel.Dispatch(9, 7, Constants: MemoryMarshal.AsBytes(MemoryMarshal.CreateReadOnlySpan(ref color, 1)));
Renderer.DrawTexture(kernel.Output, Vector2.Zero).Commit();
\`\`\`

\`Dispatch\` takes workgroup counts. Consecutive dispatches can read and update the same image; synchronization is
automatic.

## Read results on the CPU

Call \`kernel.Synchronize()\` before \`kernel.Output.GetData(...)\`. Drawing the output needs no synchronization.

## Keep it healthy

- Create, dispatch and dispose kernels from render callbacks.
- Dispose the kernel in your system's \`Dispose\`; never dispose \`Output\` yourself or draw into it.
- Recreate the kernel when its output size should change.
`,gf=`# Denoising

If a still image looks grainy, pause the camera and watch a shadow for a few frames. A temporal filter can use those frames to reduce noise. Move again and check whether the shadow leaves a trail.

Select **ReSTIRPTGI** in **Lighting → Renderer** and choose one filter in **Lighting → Denoising**.
The filter works on linear HDR lighting before tone mapping. Each view has its own history.
Changing the filter clears that history.

## Pick a mode

| Mode | Best for |
| --- | --- |
| Off, Accumulate frames unchecked | A single frame before tone mapping, AA and upscaling |
| Off, Accumulate frames checked | Average successive frames without a filter |
| À-trous | Strong cleanup of still or slow scenes |
| Temporal + Spatial | Moving cameras |
| NRD REBLUR | Diffuse lighting with Vulkan image guides or native trace signals |
| NRD RELAX | Diffuse lighting and incident light in reflections |
| RayDenoiser | Neural denoising of diffuse lighting and incident light in reflections |

The managed 3D view starts with **NRD RELAX** when available and **Temporal + Spatial**
otherwise. The Inspector lists filters supported by the current device and view.
**Denoising strength** and **Wavelet iterations** apply to À-trous and Temporal + Spatial.
**Off** restores the **Accumulate frames** preference.

## Use RayDenoiser with UDR5

Choose **RayDenoiser** in **Denoising** and **UDR5** in **Reconstruction → Upscaler**.
RayDenoiser filters the traced lighting at its own resolution. UDR5 reconstructs the
image with the display's surface detail. To use **FSR 3.1** instead, change only the
[upscaler](UDR4.md).

For a registered \`RenderPipeline3D\` view, check availability before switching.

\`\`\`csharp
if (view.Denoiser.TrySelectBackend("raydenoiser", out string reason))
    view.Upscaler.Select(UpscalerMode.UDR5);
else
    Console.WriteLine(reason);
\`\`\`

An unavailable filter leaves the current selection in place. To request the filter
when registering a view on a supported device, pass \`denoiser: DenoiserMode.RayDenoiser\`.

## Temporal filtering

**Temporal + Spatial** uses SVGF (Spatiotemporal Variance-Guided Filtering). It uses up to
32 frames of history per pixel while the camera moves, 64 with a still camera and 128 when the
camera is still and the lighting is stable. It uses local variance to filter noisy areas with nearby pixels.

With **Adaptive sampling** and **ReSTIR GI** enabled, single-sample ReSTIRPTGI views with
at least four path vertices reuse indirect diffuse light on distant surfaces during
play. The projected size of a lighting texel determines the transition. Each stored
sample follows a world position, normal and material. New surfaces trace immediately.
Established samples refresh in staggered groups, at least once every four lighting
updates. Direct light, emission and reflections stay separate. Pausing uses fresh
paths for convergence. Streaming finer terrain pages refreshes the surface guides
while preserving lighting history on unchanged surfaces.

## Connect the guide buffers

Supply matching radiance, albedo, encoded world normals and linear depth divided by the camera far plane.
Supply emission when available. Temporal filters also need the camera and a revision that changes when lighting is invalidated.
When several renderers share a view, bind these callbacks to the active renderer, order the stage after all inputs
and call \`denoiser.ResetHistory()\` when switching. Keep separate stages for simultaneous views.

Give the à-trous filter the buffers it needs to tell a surface boundary from noise.

\`\`\`csharp
tracer.Channels = TraceChannels.All;

var denoiser = ECS.AddSystem(new Denoiser
{
    Input = tracer.GetOutput,
    Mode = DenoiserMode.Atrous,
    Albedo = () => tracer.AlbedoTexture,
    Normals = () => tracer.NormalTexture,
    Depth = () => tracer.DepthTexture,
    Emission = () => tracer.EmissionTexture,
    After = [tracer]
});
var color = ECS.AddSystem(new ToneMapper { Input = denoiser.GetOutput, After = [denoiser] });
ECS.AddSystem(new DenoiserSettings { Source = denoiser });
\`\`\`

SVGF also needs a way to match pixels across frames.

\`\`\`csharp
denoiser.SingleSample = () => tracer.SampleTexture;
denoiser.Camera = () => tracer.Geometry.HasCamera ? tracer.Geometry.Camera : null;
denoiser.Revision = () => tracer.RadianceRevision;
denoiser.Mode = DenoiserMode.Svgf;
\`\`\`

## Stay clean while the camera moves

Games need a clean image while the camera moves, not only after it stops. Output raw frames from the tracer,
reproject their history with an \`Accumulator\`, then let the denoiser smooth only pixels whose history is short,
such as surfaces the camera has just uncovered.

When the camera moves, reuse samples only where the same surface is still visible.

\`\`\`csharp
tracer.Accumulate = false;
tracer.Channels = TraceChannels.All;

var accumulated = ECS.AddSystem(new Accumulator
{
    Input = tracer.GetOutput,
    Camera = () => tracer.Geometry.HasCamera ? tracer.Geometry.Camera : null,
    Revision = () => tracer.RadianceRevision,
    Depth = () => tracer.DepthTexture,
    Normals = () => tracer.NormalTexture,
    Albedo = () => tracer.AlbedoTexture,
    Emission = () => tracer.EmissionTexture,
    After = [tracer]
});
var denoiser = ECS.AddSystem(new Denoiser
{
    Input = accumulated.GetOutput,
    Mode = DenoiserMode.Atrous,
    Accumulation = accumulated,
    Albedo = () => tracer.AlbedoTexture,
    Normals = () => tracer.NormalTexture,
    Depth = () => tracer.DepthTexture,
    Emission = () => tracer.EmissionTexture,
    After = [accumulated]
});
\`\`\`

- With depth and normals, \`Accumulator\` follows camera motion and rejects history at disocclusions and abrupt lighting changes.
  \`MotionSamples\` limits history during movement (32 frames by default). Fast screen motion
  shortens it to at most four frames. A stationary camera reuses the exact pixel up to \`MaxSamples\` when lighting is stable.
- \`FireflyLimit\` (8 by default) limits isolated spikes to that multiple of its pixel's history brightness
  once the pixel has four frames of history. During the first three frames of history, the filter checks
  unusually bright samples against nearby pixels before adding them to the average.
  A neighborhood that brightens together can recover immediately. Set the limit to 0 to disable it.
- À-trous uses the history length at each pixel. New pixels get full smoothing and converged pixels get very little.
- With \`Accumulation\` connected, \`none\` bypasses both stages and \`accumulate\` averages frames alone.
  Use **Lighting → Denoising → Accumulate frames** for À-trous. SVGF, REBLUR, RELAX and RayDenoiser use
  their own history and take single samples. The setting persists across renderers. Attach the accumulator to \`Denoiser.Accumulation\` and register a single \`DenoiserSettings\` panel for the view.
- If you manage an upstream accumulator independently, leave \`Accumulation\` unset. Off then passes through
  whatever \`Input\` supplies. Supply \`HistoryLength\` separately for history-aware spatial filtering.

## Native Vulkan denoisers

Bind \`denoiser.SignalSource = tracer\` to supply the view's motion, direct lighting
and diffuse hit data. Clear the binding when changing to a different producer.
With image guides, the filter uses \`SingleSample\` when supplied and \`Input\` otherwise.
RayDenoiser uses the image guides even when Vulkan ray queries trace the scene.

**NRD** uses the Vulkan compute runtime built with \`python3 eng/build-vulkan-rt.py --nrd\`.
Select \`nrd.reblur\` or \`nrd.relax\` through \`denoiser.TrySelectBackend\`. The GPU removes
emission and albedo, converts depth and normals, then restores surface color after
filtering. ReSTIR GI supplies the selected secondary hit. Independent paths supply
the first diffuse hit distance. A standalone trace session can supply native NRD signals.

RELAX and REBLUR enable **Suppress fireflies** by default to reduce isolated bright
pixels that can flash even with a still camera. In RELAX the same switch controls
the main view and the light filtered for reflections.

## Reflections

Choose **NRD RELAX** or **RayDenoiser** once for the view. The selected filter handles
both the main view and light in mirrors. Each reflection ray identifies the surface
and projects its hit into the current frame. Where depth and normal agree, the
reflection reuses the visible texture, HDR emission and filtered lighting before
tone mapping. Occluded and offscreen details come from the ray. With at least
three path vertices, the filter tracks those surfaces in a separate history.

With light sampling enabled, ReSTIR DI proposes emitters for those surfaces.
The renderer checks the shadow at the real hit and follows the virtual image
behind the mirror to reuse samples. The filter combines this light with indirect
light before applying the reflected material. Texture, emission, sun and spot
shadows retain the reflection ray's resolution. Unsupported edges use a local
light sample. **Reset lighting history** clears both histories.

## Plug in your own

Register your backend before selecting it.

\`\`\`csharp
denoiser.RegisterBackend("studio.neural", () => new StudioDenoiser());
if (!denoiser.TrySelectBackend("studio.neural", out string reason)) Console.WriteLine(reason);
\`\`\`

## Continue

- [Global illumination](HRC.md): the path tracer that produces the noisy input.
- [Tone mapping](ToneMapping.md): the stage that follows denoising.
`,_f=`# Dependency resolution

Declare what each system must run before or after, and the engine orders the whole frame for you. Registration
order never matters, and adding a system never means editing a scheduling list.

## Declare dependencies

An overlay that reads geometry needs two constraints. Run it after geometry and before gizmos.

\`\`\`csharp
[RunAfter(typeof(Geometry))]
[RunBefore(typeof(GizmosRenderer))]
public class FogOfWar : System { }
\`\`\`

Both attributes accept several types and can be repeated. Radiant sorts the systems once when the scene starts
with a topological sort, so cycles are reported as an error at startup rather than hidden at runtime.

## Order instances of one type

When a scene contains several instances of the same system type, for example two \`ToneMapper\` stages, order
them by instance with the \`After\` field instead of attributes.

For a chain of image passes, each pass only needs to name its immediate predecessor.

\`\`\`csharp
var denoiser = ECS.AddSystem(new Denoiser { Input = tracer.GetOutput, After = [tracer] });
var color = ECS.AddSystem(new ToneMapper { Input = denoiser.GetOutput, After = [denoiser] });
var aa = ECS.AddSystem(new AntiAliaser { Input = color.GetOutput, After = [color] });
\`\`\`

## Separate render order from draw order

\`Render\` callbacks follow the dependency order exactly, because later systems read what earlier ones produced.
\`LateRender\` is stacked by \`RenderLayer\` first (\`World\`, \`Gameplay\`, \`Overlay\`, \`UI\`) and only then by
dependency, so a minimap always lands above the game even if it was registered first.

Put a screen overlay last so the game cannot draw over it.

\`\`\`csharp
public class Minimap : System
{
    public override RenderLayer RenderLayer => RenderLayer.Overlay;
}
\`\`\`

## Disabled systems

A system registered with \`enabled: false\` is left out of the sort until it is activated, which is how a
[\`SystemGroup\`](SystemControl.md) swaps alternatives without rebuilding the scene.

## Continue

- [Systems](Systems.md): write systems and choose their callbacks.
- [System control](SystemControl.md): pause, group and switch systems at runtime.
`,vf=`# ECS architecture

A player starts as an ID. Add a transform to put it in the world and a movement component to give it a velocity. The movement system finds every entity with both components and updates their positions.

Reach the scene's [\`ECS\`](../src/Radiant.Core/ECS/ECS.cs) through \`ECS\` in a scene, or \`Scene.ECS\` in a system.

## Create entities

Choose the overload by asking where the entity lives. A score counter needs no position. A player does.

\`\`\`csharp
int marker = ECS.CreateEntity();                              // Just an ID
int player = ECS.CreateEntity(new Vector2(400, 300));         // With a Transform2D
int crate = ECS.CreateEntity(new Vector2(600, 300), layer: 2); // Drawn above layer 0 and 1
int probe = ECS.CreateEntity(new Vector3(0, 1, 0));           // With a Transform3D
\`\`\`

Entities created with a position are tracked by spatial queries right away.

## Add components

Components are plain structs. \`AddComponent\` and \`GetComponent\` return references, so you can assign or edit
them in place.

Give the player a radius of 24 units and a pale blue glow.

\`\`\`csharp
ECS.AddComponent<Circle2D>(player) = new Circle2D(24f);

ref var material = ref ECS.AddComponent<Material>(player);
material.Emissive = new Color(120, 200, 255);
\`\`\`

> Adding a component moves the entity in memory. Add all components first, then take the references you need.

Radiant ships with components for the common cases:

| Component | What it does |
| --- | --- |
| \`Transform2D\`, \`Transform3D\` | Position, rotation, scale (and draw layer in 2D) |
| \`Circle2D\`, \`Rectangle2D\`, \`Triangle2D\` | 2D shapes drawn by \`Geometry\` |
| \`Material\` | Color, light emission and how much light a shape blocks |
| \`Movement2D\`, \`Movement3D\` | Velocity and acceleration, applied by the movement systems |
| \`Camera2D\`, \`Camera3D\` | Cameras |
| \`Mesh3D\`, \`SurfaceEmission\` | 3D meshes and glowing 3D surfaces |

## Make your own component

Store health and regeneration together. The Component Inspector displays the description above the struct.

\`\`\`csharp
[ComponentDescription("Hit points and regeneration per second.")]
public struct Health : Component
{
    public float Current;
    public float RegenPerSecond;
}
\`\`\`

## Query entities

\`Query\` runs your code on every entity that has the requested components, in parallel, and \`InRadius\`, \`InBox\`,
\`Nearest\` and \`AtExact\` find entities by position with no allocation. See [Queries](Queries.md).

For a cached query, compare \`ecs.MembershipRevision<T>()\` with its last value.
The revision changes when entities with \`T\` enter or leave an archetype or
change visibility. It covers slot reuse and bulk clears. Track writes to
existing component values separately. Use \`EntityRevision\` as a quick check
before checking the relevant component types.

## Group entities with tags

Tags are useful at the end of a round. Disable the enemies you want to reuse and remove any projectiles still in flight.

\`\`\`csharp
ECS.AddTag(enemy, "enemy");

if (ECS.WithTag("enemy") is { } enemies)
    foreach (int each in enemies) ECS.DisableEntity(each);

ECS.DestroyEntitiesWithTag("projectile");
\`\`\`

## Remove entities

- \`ECS.DestroyEntity(id)\` removes an entity immediately.
- \`ECS.ScheduleDestroy(id)\` removes it at the start of the next update, which is safe inside queries.
- \`ECS.DisableEntity(id)\` hides it from queries until \`ECS.EnableEntity(id)\`.

## Pause gameplay

\`ECS.GameplayPaused\` and \`ECS.AnimationPaused\` stop systems marked \`[Pausable]\` while rendering and UI keep
running. See [System control](SystemControl.md).

A scene can use up to 64 component types.
`,yf=`# Example projects

Open the scenes from the Radiant Player recordings. Each download includes the C# source, scene and media. Extract the archive, choose **Open project** in Radiant and select the folder containing \`project.yaml\`.

## Atrium

[Download Atrium](demos/Atrium) or open \`docs/demos/Atrium\` in an SDK checkout. Press **F5**, then **Space** to start or pause the [camera move](CameraControls.md#use-the-sdk). Change the two camera poses in \`Code/Atrium.cs\` to frame a different part of the lounge.

![A curved gallery and staircase above a lounge in the Atrium scene](images/Atrium.webp)

Radiant Player rendered the path-traced still at 3840 × 2160 with **UDR5** set to **Native** and temporal antialiasing (**TAA**) enabled. The wireframe uses the same camera at 1920 × 1080.

Switch **Lighting → Renderer** between **Wireframe** and **ReSTIRPTGI**. Follow the outer edge of the sofa. Each row of triangles wraps around its seat, back and piping.

**Change the upholstery.** In \`Code/Design.cs\`, find the first call to \`Lounge\` inside \`Seating\`. Change its last argument from \`Velvet\` to \`Cream\`, save and press **F7**. The teal sofa now uses the same ivory bouclé as the smaller sofa. The pillows and throw keep their own fabrics.

The project uses [Mesh.Grid](../src/Radiant.Core/Rendering/Mesh.cs) to sample each curved surface. [StaticMeshBatches](../src/Radiant.Core/Rendering/StaticMeshBatch.cs) groups pieces by material. In \`Code/Materials.cs\`, Atrium combines wood, stone and fabric textures from the Player into one atlas. The \`Publish\` method in \`Code/Atrium.cs\` assigns each mesh its tile, tint, reflection and emission.

Look at the [backlit leaves](TreeLighting.md#backlit-leaves) by the window. In \`Code/Planting.cs\`, the midrib and veins have a higher thickness value than the tissue between them, so they transmit less sunlight.

For the city beyond the glass, \`Code/Skyline.cs\` uses [SkylineProfile](ProceduralGeneration.md#generate-a-skyline) to vary building heights. \`TowerTier\` steps the upper floors back from the street, and \`CurtainWall\` divides each facade into window bays.

### Signal

Install FFmpeg and make sure \`ffmpeg\` is on your PATH. In Atrium, press **F5** to play, then **V** to face the screen. Press **V** again to turn back to the lounge.

The screen is a mesh. Each decoded frame becomes a source of light for the path tracer. The project includes a silent ten-second film at 24 frames per second. Open the file once during scene setup.

\`\`\`csharp
video = Services.OpenVideoStream(
    Path.Combine(Services.ProjectDirectory, "Media", "Signal.mp4"),
    24, 240, new VideoLevel(0, 960, 540));
\`\`\`

During \`Update\`, apply the frame to the screen's [SurfaceEmission](../src/Radiant.Core/Components/GPU/SurfaceEmission.cs) when it becomes available.

\`\`\`csharp
if (watching && video.Update(960) is { } frame)
    ECS.GetComponent<SurfaceEmission>(screen) = new()
    {
        Texture = frame,
        Radiance = new Vector3(2.5f)
    };
\`\`\`

Reduce the multiplier to \`1.25f\` and compare the reflected light on the frame. To swap in your own film, use its frame rate, total frame count and track dimensions. See [video streaming](3D.md#play-a-looping-video-on-the-same-surface) for adaptive resolution.

## Night pool

[Download Night Pool](demos/NightPool) and make sure \`ffmpeg\` is on your PATH. Press **F5**. Watch the changing light on the stone beside the screen and follow the same highlights across the pool.

![A film playing between two illuminated arches reflects across the swimming pool in Radiant Player](images/Screen.webp)

In \`Code/NightPool.cs\`, the video plays on an emissive mesh. The scene advances the decoder at 24 frames per second of simulation time with \`ReadNextFrame()\`. The water and film keep their timing when recording a sequence of frames offline.

With **ReSTIRPTGI** and **Reflections** enabled, rays follow the moving surface normals into the scene. Select the [water surface](3D.md#animated-water) and reduce the wave amplitude and ripple strength to see a steadier reflection.

## Sunken arches

[Download Sunken Arches](demos/SunkenArches) and press **F5**. As the jellyfish swims past a pillar, watch its shadow stretch across the floor. Drag with the left mouse button or use the arrow keys to steer. Press **Home** to reset or **Space** to pause or resume swimming.

![A golden jellyfish shines between two columns in the Radiant Player](images/Arches.webp)

In \`Code/Arches.cs\`, \`Geometry\` reads the stone layer as a mask. The pillars block the light, but the fish painted into the water layer let it pass. The scene runs [Holographic Radiance Cascades](HRC.md#holographic-radiance-cascades) and tone maps the result before drawing the foreground. Change the color in \`LightFactory.CreateLight\` and press **F7**. Watch the pool of light change while the jellyfish keeps its original colors.
`,bf=`# Run your first project

Create a game, start the simulation and make one change you can see. The Linux desktop release includes the compiler and runtime, so you can start without installing the .NET SDK.

## Open Radiant

You’ll need Linux x64, a Vulkan-capable GPU, the Vulkan loader and SDL2.
Sign in to GitHub with an account that has access to the private SDK repository.
Open [Radiant releases](https://github.com/lestercorderomurillo/radiant-ecs-sdk/releases/latest),
download the Linux x64 archive, extract it and run \`./radiant\` from that folder.

Already have a game? Choose **Open project** and select the folder containing \`project.yaml\`. Next time, click the project name in **Projects** to launch it again.

For a furnished scene, open [Atrium](Examples.md#atrium). Inspect the room as
a wireframe, then watch a film on its wall.

## Create a game

1. Choose **New project** and give your game a name.
2. Pick the **Parent folder**. Radiant creates a folder inside it. Check the full path below **New folder name** before you continue.
3. Click **Create project**. The game opens in a separate window.

## Start the simulation

The Player opens paused. Press **F5** and watch the blue rectangle pulse.
Press **F1** to give the scene the whole window. Press **F1** again to bring the tools back.

Pause with **F5**, select the rectangle in **Entity Inspector** and change its
horizontal position in **Transform2D**. Press **F6** to restart from the saved
scene. The rectangle returns to its original position.

## Keep a change

Open \`Code/Starter.cs\` in your editor. In \`MainScene.Render()\`, find the
\`Renderer.DrawRect\` call. Change \`new Color(102, 180, 255)\` to
\`new Color(255, 130, 63)\`.

Save, return to the Player and press **F7** to recompile. The rectangle is
now orange. Press **F5** to start the pulse. To change the speed, edit the
\`2\` in \`MathF.Sin(elapsed * 2)\` and recompile again.

The [starter template](../src/Radiant.ProjectSystem/Workspace/StarterProjectTemplate.cs)
keeps the initial position and size in \`Assets/Scenes/Starter.yaml\`. C# draws
the shape and controls the pulse.

If the old scene stays open, check **Project Files** for the first compiler error. Fix it, save and press **F7** again. **F6** restarts the code already loaded, so it won’t pick up a source edit.

## What to try next

- [Build a scene](Scenes.md) to see how a moving entity gets its first position and velocity.
- [Handle input](Input.md) to make a key press or mouse click change the game.
- [Move the camera](CameraControls.md) to check a 3D scene from another angle.
- [Use the Inspector](Inspector.md) to arrange panels and add your own controls.

## Build from the SDK checkout

If you’re working on the engine, install the .NET 8 SDK and the desktop Vulkan dependencies. Run these commands from the repository root to prepare the example projects, build the solution and launch Radiance.

\`\`\`sh
python3 eng/prepare-examples.py
dotnet build radiant.sln -c Release -m:1 -p:RadiantVulkanRT=true
dotnet run --project tests/Radiant.Scenes -c Release --no-build -- radiance
\`\`\`

Drag with the left mouse button to paint dots and the right to erase them. Press **Space** to pause the lights and **R** to reset the scene.

The documentation project is in \`docs/demos/Atrium\`. Edit the separate
Radiance demo in \`radiant-examples\`. The copies under \`artifacts/examples\` are
pinned [regression inputs](../eng/examples-pin.json). For a standalone C#
application, see the [project reference](../README.md#get-radiant) and
[window setup](RuntimeBackends.md).
`,xf=`# Resources and textures

Create textures and render targets through the renderer, fill them with pixels or draw into them, and use them
anywhere a texture is accepted.

## Create and fill a texture

A checkerboard makes it easy to spot a flipped texture or unexpected filtering. Draw it into a larger target to inspect the edges.

\`\`\`csharp
using Radiant.Core.Graphics;
using Radiant.Core.Math;

using Texture2D checker = Renderer.CreateTexture(2, 2);
checker.SetData(new[] { Color.Red, Color.White, Color.White, Color.Red });

using RenderTarget2D output = Renderer.CreateRenderTarget(256, 256, usage: RenderTargetUsage.PreserveContents);
Renderer.Reset().Configure(SamplerState.PointClamp).SetTarget(output).DrawTexture(checker, output.Bounds).Commit();
Renderer.SetTarget(null);
\`\`\`

## Keep a target's contents

Targets are cleared when you switch away from them unless you create them with
\`RenderTargetUsage.PreserveContents\`. Use it for anything you read in a later frame, such as history buffers.

## Choose a format

| Format | Good for |
| --- | --- |
| \`Color\` | Regular images, 8 bits per channel |
| \`HalfVector4\`, \`Vector4\` | HDR lighting and accumulation |
| \`HalfVector2\`, \`Vector2\` | Motion vectors, distance fields |
| \`HalfSingle\`, \`Single\` | Depth and other single values |
| \`Alpha8\` | Masks |

For lighting, choose a target that can store values brighter than white.

\`\`\`csharp
var lighting = Renderer.CreateRenderTarget(Renderer.ScaledWidth, Renderer.ScaledHeight, SurfaceFormat.HalfVector4);
\`\`\`

## Read pixels back

\`GetData\` and \`SetData\` work with whole textures or regions. Use an array type that matches the format:
\`Color[]\` for \`Color\`, \`Vector4[]\` for \`Vector4\`. Reading back waits for the GPU, so avoid it every frame.

## Know who disposes what

- Textures and targets from \`CreateTexture\` and \`CreateRenderTarget\` are yours: dispose them in your system's
  \`Dispose\`, and unbind a target before disposing it.
- Textures from \`GetTexture\`, \`GetSolidTexture\` and the other \`Get…\` helpers are shared and cached. Never dispose
  them; the renderer does.
- Shaders from \`GetShaderEffect\` are cached too. Call \`ReleaseShader(name)\` to unload one.
- A compute shader's \`Output\` belongs to the compute shader.

## Set shader parameters

The fluent \`SetParameter\` works on the active shader. To prepare a shader ahead of time, set its parameters
directly:

\`\`\`csharp
var bloom = Renderer.GetShaderEffect("Effects/Bloom");
bloom.Parameters["Threshold"].SetValue(0.8f);
\`\`\`

A missing parameter name returns null, which lets one system feed several shader variants.
`,Sf=`# Global illumination

Indirect light reaches a surface after bouncing off another object. A red wall can tint a white floor, and a bright display can light a nearby table. Use holographic radiance cascades for emissive 2D shapes or path tracing for indirect light and reflections in 3D.

## Choose a technique

| Goal | Scene | System |
| --- | --- | --- |
| Preserve the original colors without a lighting pass | 2D or 3D | \`FlatRenderer\` |
| Add direct lighting and a constant ambient term | 2D or 3D | [Raster lighting](#raster-lighting) with \`RasterRenderer\` |
| Cast soft shadows and transmit colored light between shapes | 2D | [Holographic Radiance Cascades](#holographic-radiance-cascades) with \`HRCGI\` |
| Trace diffuse bounces and reflections | 2D or 3D trace geometry | [Path tracing](#path-tracing) with \`ReSTIRPTGI\` |

For a [3D scene](3D.md) using \`RenderPipeline3D\`, open **Lighting → Renderer**. Choose **Wireframe** to inspect the geometry, **Raster** for direct lighting or **ReSTIRPTGI** for path tracing.

## Holographic Radiance Cascades

In 2D, \`Geometry\` supplies the emission and absorption of each shape. \`HRCGI\` gathers light at points across the scene and combines samples from different distances. Moving or recoloring a shape changes the lighting on the next frame.

In [Sunken Arches](Examples.md#sunken-arches), move a light behind a stone arch. Watch the shadow on the other side change as you bring the light closer.

### Set up a 2D scene

Place a wall near a light. Look for the shadow on the far side of the wall.

\`\`\`csharp
public override void SetupECS()
{
    ECS.AddSystem<Geometry>();
    var lighting = ECS.AddSystem<HRCGI>();
    var color = ECS.AddSystem<HRCToneMapper>();
    color.SetInputSource(lighting.GetOutput);
}

public override void SetupScene()
{
    var size = Renderer.VirtualSize;
    Renderer.FitWorld(size / 2, size);
    LightFactory.CreateLight(ECS, new Vector2(size.X * 0.4f, size.Y * 0.5f),
        size.Y * 0.03f, Color.White, Color.White);

    int wall = ECS.CreateEntity(new Vector2(size.X * 0.5f, size.Y * 0.35f));
    ECS.AddComponent<Rectangle2D>(wall) = new Rectangle2D(new Vector2(size.X * 0.02f, size.Y * 0.3f));
    ECS.AddComponent<Material>(wall).Albedo = Color.Black;
}
\`\`\`

### Shape the light

HRC reads emission and transmission from the shape’s \`Material\` component.

| Result | Material setting |
| --- | --- |
| Emissive light | Set \`Emissive\` and adjust its alpha for brightness |
| Opaque blocker | Set \`Albedo = Color.Black\` |
| Colored transmission | Set \`Albedo\` to a color with partial alpha |
| No effect on light | Keep white \`Albedo\` and black \`Emissive\` |

For example, \`new Color(60, 255, 60, 160)\` in \`Albedo\` creates green transmission. Use \`Renderer.FitWorld\` to keep the world framing consistent as the window changes shape.

### Adjust quality

Open **View → Holographic Radiance Cascades**. Performance, Balanced, Ultra and Native change probe spacing. Ultra is the default. Wider spacing reduces lighting detail. The [upscaler](UDR4.md#connect-hrc-lighting) separately controls the image resolution.

## Raster lighting

Use \`RasterRenderer\` for directional diffuse shading. It accepts an \`IRasterGeometry\` producer, including the 2D and 3D raster adapters. With geometry supplied, it shades covered samples before MSAA resolves the image.

\`\`\`csharp
var lighting = ECS.AddSystem(new RasterRenderer
{
    Geometry = geometry,
    Input = geometry.GetOutput,
    After = [geometry],
    LightColor = Vector3.One,
    Ambient = 0.12f
});
\`\`\`

Supply your existing raster geometry system as \`geometry\`. \`LightDirection\`, \`LightColor\` and \`Ambient\` control the directional and ambient terms. In 3D, spotlights also illuminate nearby meshes. Use [thin-sheet transmission](TreeLighting.md#thin-sheet-transmission) for backlighting on foliage.

## Path tracing

A path starts at the camera and intersects the scene. At each surface, the tracer samples incoming light and can continue toward another surface. It uses the material color, emission and reflection properties at the hit. A [textured screen](3D.md#light-a-room-with-a-textured-screen) can illuminate its surroundings as the image changes.

Register a managed view in \`SetupECS\` and choose the tracer by name. The view owns the geometry, denoising and image stages.

\`\`\`csharp
var view = RenderPipeline3D.Register(ECS);
view.SelectRenderer(Array.IndexOf(RenderPipeline3D.RendererNames, "ReSTIRPTGI"));
view.Tracer.MaxBounces = 3;
\`\`\`

**Max bounces** includes the first hit. A value of 1 shows emission at that hit. At 2, direct lighting reaches the surface. At 3 or more, light can bounce off another surface first. Try changing 2 to 3 while looking into a shaded corner.

With **Sample lights directly** enabled, the tracer aims rays at emissive triangles. This reduces noise from small lights. **ReSTIR GI** reuses indirect light paths from nearby surfaces and previous frames. See [temporal filtering](Denoising.md#temporal-filtering) for the conditions that enable adaptive sampling.

## Adjust noise per frame

Use **Lighting → Samples per pixel** to choose how many paths to sample for each lighting pixel. Start at 1 and try 2 if shadows remain grainy. The range is 1 to 8. The control is hidden when a native denoiser signal requires one path per pixel.

Increasing the sample count adds work at the same resolution. **Lighting quality (%)** changes the dimensions of the lighting buffer. If the problem is jagged silhouettes, check [anti-aliasing](AntiAliasing.md) and [upscaling](UDR4.md) first.

## Build the final image

- [Rendering pipelines](Rendering.md) shows how to connect geometry, lighting and presentation.
- [Image quality](RenderingPipeline.md) explains where to apply denoising, tone mapping and anti-aliasing.
- [Subsurface scattering](TreeLighting.md) covers diffusion across skin and transmission through thin surfaces.
- [Hardware ray tracing](Rendering.md#hardware-ray-tracing) explains the Vulkan and shader traversal options.
`,Cf=`# Humanoid characters

Build characters with individual proportions, clothing, hairstyles and animation.
\`Radiant.Core.Humanoid\` uses the original Godot ARPG body assets. You can also edit
character profiles without loading geometry or starting a renderer.

## Animate and inspect a character

Register \`HumanoidSystem\` from \`Radiant.Core.Systems\` in \`SetupECS\`. The system
works without a renderer or Inspector. Add \`FlowSystem\` for wind and local currents.
With no flow field, gravity and the fitted springs still act on the hair.

\`\`\`csharp
// SetupECS
ECS.AddSystem<HumanoidSystem>();
ECS.AddSystem(new FlowSystem { Ambient = new Vector3(2, 0, 0.6f) });
\`\`\`

In \`SetupScene\`, choose the content and reuse one rig for characters with the same
pose and proportions. The available cuts come from the project.

\`\`\`csharp
var look = new HumanoidAppearance { Hair = HumanoidAppearance.HairStyle.hair_05 };
var body = HumanoidBody.Load(humanoidDirectory, look.GenderValue);
var cut = HumanoidHead.LoadCut(humanoidDirectory, look.Hair);
var rig = new HumanoidRig(body, [cut]);
var actor = ECS.GetSystem<HumanoidSystem>().Spawn(rig, Vector3.Zero, look, gaze: HumanoidGaze.Camera);
var edited = actor.Appearance;
edited.EyelashLength = 1.2f;
actor.Appearance = edited;
\`\`\`

The root entity has a \`HumanoidCharacter\` component. Transform or disable
\`actor.Root\` to move or hide every surface. Call \`actor.Dispose()\` to release
the actor immediately. Deleting the root also clears the remaining parts
before the next mesh extraction. Retain the \`EntityRef\` and call
\`HumanoidSystem.TryGetActor\` to resolve later edits safely.

Each actor has a [camera mount](CameraControls.md#mount-a-perspective-camera) on its root.
The eye and third person focus adjust when you edit the body shape.
Use \`new HumanoidRig(body, HumanoidPose.Relaxed, cuts)\` for a character who can
walk, run and turn. At rest the character breathes with relaxed shoulders,
slightly bent elbows and loosely curled fingers.
For a stationary group, \`HumanoidPose.Standing\` shares the same arms-down
stance across actors while each character blinks and moves their hair independently.

### Clothing

Select an adult with a wardrobe, open **Character > Edit > Clothing** and choose
**View body**. Change **Top** or **Bottom**, then use the fabric and color
controls below that piece. **Reset clothing** restores the original outfit, including shoes,
without changing the face or body. Babies retain their fitted suit.

Use a long-sleeved shirt to compare fabrics on the same body. Watch how
stiffness affects the depth of the folds at the waist, elbows and knees.
The cut determines the collar, cuffs, pockets, closures and seams. These
details follow the fitted surface and move with the garment.

Choose **Biker Jacket** under **Top** for folded lapels, an offset zipper and
sleeves rolled to the elbows. **Bomber Jacket** has full sleeves, gathered cuffs
and a fitted waistband. **Hardware** colors the zippers and snaps independently
of the fabric. A saved shirt print reappears when you switch back to a shirt.
When assembling the surfaces yourself, call \`wardrobe.FitTop(model, outfit, out var hardware)\`.
Draw the hardware when \`hardware.Geometry\` is present.

To add shirt graphics, give each \`GarmentPrint\` a unique name, a collection
and a function that loads its \`AtlasOverlay\`. Use \`AtlasOverlay.Upload\` with
\`repeat\` for all-over patterns or \`mask\` for artwork whose alpha channel
defines ink coverage. Pass the prints to \`HumanoidWardrobe\`.

Select a shirt, then choose **Collection** and **Print**. For recolorable
prints, ink defaults to black or white for contrast with the fabric. Choose
a custom color under **Ink** or select **Plain** to remove a print.
Profiles save the print name and ink color. Missing designs leave the shirt plain.

Share a wardrobe across rigs built from one body. Supply atlas regions, repeat lengths in metres and fabric
stiffness from zero to one. A zero region gives a solid color.

\`\`\`csharp
var wardrobe = new HumanoidWardrobe(body, [
    new GarmentFabric("Cotton", Vector4.Zero, 0.2f, 0.35f),
    new GarmentFabric("Twill", Vector4.Zero, 0.3f, 0.8f)
]);
var dressedRig = new HumanoidRig(body, HumanoidPose.Relaxed, [cut]) { Wardrobe = wardrobe };
look.Outfit = new(BottomCut.Bootcut, TopCut.VNeck, "Twill", "Cotton", new Color(48, 70, 98), Color.White);
var wearer = ECS.GetSystem<HumanoidSystem>().Spawn(dressedRig, Vector3.Zero, look);
var change = wearer.Appearance;
change.Outfit = change.Outfit with { Top = TopCut.LongSleeve };
wearer.Appearance = change;
\`\`\`

The profile saves the cut, fabric name and dye for each piece. Missing fabric
names fall back to the first swatch. Fitting uses the resting skin and sleeve
weights. Stiffness changes the folds at fit time. The rig animates each piece
with the skeleton. Color changes reuse the geometry.

For a custom single surface, set the rig's \`FitClothing\` initializer to a function that returns
a fitted \`Mesh3D\` for the supplied model. Use \`model.DetailSeed\` to vary fabric
or color between actors sharing a rig. The actor owns this surface, updates its
transform and visibility, and refits it when proportions change. Picking the clothing
selects the actor.

For a close waistband or a draped panel, call \`GarmentSection.Fit\` with the
open reference mesh, the fitted skin and a descending list of heights in metres.
Use \`halfWidth\` to exclude the arms in the reference pose. The first \`pinnedRows\`
follow the skin. Lower rows hang between contact points, with \`taper\` controlling
the inward slope below the last contact. Sample each section with \`Point\` in the
XZ plane and use its \`Height\` for Y. Set \`separate: true\` for an individual leg
and mirror the positive X contour for the other side. The rig computes the drape
at fitting time and animates the resulting mesh with the body.

### Shoes

Select an adult with a wardrobe
and open **Character > Edit > Shoes**. Use **View shoes** to see the pair up close
and **View body** to check the fit with trousers. Choose **Style** and **Fabric**,
then color the **Upper**, **Panels**, **Sole** and **Trim** independently.
The fabric covers the upper. Trim includes laces, piping and stitching.
**Barefoot** takes the shoes off. **Reset shoes** restores just the original pair.

\`\`\`csharp
var profile = wearer.Appearance;
profile.Outfit = profile.Outfit with
{
    Shoes = new(ShoeCut.Runner, "Cotton", Upper: new Color(238, 224, 196),
        Panels: new Color(47, 59, 84), Sole: Color.White, Trim: new Color(177, 85, 56))
};
wearer.Appearance = profile;
\`\`\`

Choose **Combat Boot** for a tall lace-up shaft and a lugged sole.
The wardrobe fits the pair to the resting feet and adjusts narrow trouser cuffs for boots.
The actor moves the shoes with the feet and uses the soles for ground contact.
Profiles save the style, fabric and four colors. Older profiles start barefoot.
When assembling meshes by hand, use \`wardrobe.FitSkin(model, outfit)\` for the
visible skin and \`wardrobe.FitShoes(model, outfit)\` for the four surfaces.

### Tattoos

Select an adult and open **Character > Edit > Tattoos**. Choose **Bands**,
**Waves**, **Compass** or **None** for each upper arm and forearm. **View left arm**
and **View right arm** frame the wearer's arms. Switch to a sleeveless top to
see the full design. **Neck star** places a compass rose on either side or both.

**Ink** sets all designs to Black, Indigo, Jade or Carmine. **Fade** runs from
fresh ink at 0% to invisible at 100% in steps of 10%. **Clear tattoos** removes
all designs. **Reset tattoos** restores the original markings and ink.

\`\`\`csharp
var inked = wearer.Appearance;
inked.Tattoos = new(LeftForearm: ArmTattoo.Waves, RightForearm: ArmTattoo.Compass,
    NeckStar: TattooSide.Right);
wearer.Appearance = inked;
\`\`\`

The skin shader uses the body's texture coordinates, so the designs follow
movement and changes in build. Tattoos work on either adult body without a
wardrobe. Profiles retain the designs while the baby stage hides them.
Older profiles load with bare skin.

### Appearance controls

With [Inspector](Inspector.md) active, click a body part in the preview or select
the root entity. In **Character**, use **Edit** to choose a feature such as hair,
skin, tattoos, clothing or body proportions. **View face** frames the head in the
active 3D camera. **View eyes** moves closer. **Reset character** restores the authored look and gaze.
Under **Face**, choose a **Region** and drag a slider to preview its value.
Release it to refit the selected actor, including hair and clothing. For numeric
entry of head dimensions, cheek fullness, jaw width, chin size or neck proportions,
choose the same property in **Body > Shape**. Both controls use
\`HumanoidAppearance.EditorMorphs\` for these shared ranges and steps.
Colour channels run from 0 to 1. A proportion edit refits only the selected actor.

| Animation control | Range | Initial value |
| --- | --- | --- |
| Body motion | On or off for relaxed rigs | On |
| Gesture interval | Off or 1 to 120 seconds for relaxed adult rigs | 30 seconds |
| Glance at people | On or off for relaxed rigs | On |
| Blink and hair motion | On or off, independently | On |
| Look at camera | On or off | Spawn gaze |
| Wind response | 0 to 3 times the flow at the hair | 1 |
| Flexibility | 0.25 to 2 times the fitted compliance | 1 |
| Damping | 0.05 to 1 of momentum lost per solver step | 0.15 |

The system samples the shared field at the fitted hair in world coordinates and
rotates velocity into the character's axes. Pausing either gameplay or animation
stops the simulation while the Inspector and attachment updates remain available.

### Baby proportions

Choose **Character > Life stage > Baby** on either body. Use **View face** to
frame the new proportions, then refine the cheeks, jaw and head under **Edit > Face**.
Under **Edit > Body**, use **View body** to check the full figure and choose **Height**
to adjust its size. A framed portrait follows a change of stage until you move the
camera. Selecting **Adult** restores the adult fit with the same slider values.
**Reset character** restores the starting profile.

\`\`\`csharp
var look = actor.Appearance;
look.Stage = HumanoidAppearance.LifeStage.Baby;
actor.Appearance = look;
\`\`\`

The default baby stands about 0.65 m tall. The rig refits the limbs, skull, eyes,
mouth and hair. Adult teeth, wrinkles, beard, tattoos and arm hair stay in the profile
and appear again in the adult fit. A knit suit covers the torso, upper arms and
thighs. A project can return \`default\` from \`FitClothing\` when \`model.Stage\` is
\`HumanoidAppearance.LifeStage.Baby\` to omit an additional garment. Profiles store
\`stage\` as \`"adult"\` or \`"baby"\`. Profiles without that field load as adults.

### Mouth and teeth

Choose **Character > Edit > Mouth** and click **View mouth**. Drag **Opening**
from 0 (closed) to 100 (fully open). In adults, **Teeth** offers **Natural**,
**Spaced** for gaps between the front teeth, and **Fanged** for longer canines.
Choose **Side** from the character's perspective and toggle any of the eight
teeth in that quadrant. Switching styles keeps the gaps you made.

\`\`\`csharp
var face = actor.Appearance;
face.MouthOpen = 65;
face.Teeth = HumanoidAppearance.ToothStyle.Spaced;
face.SetToothPresent(HumanoidAppearance.DentalQuadrant.UpperRight, 1, false);
actor.Appearance = face;
\`\`\`

\`HasTooth\` and \`SetToothPresent\` count from 1 at the central incisor to 8 at
the wisdom tooth. Pass \`true\` to restore a tooth. **Reset mouth** or
\`actor.ResetMouth()\` restores the original mouth settings for this character.
Older profiles start with the mouth closed and all 32 natural teeth present.

### Walking and running

Move the root in fixed updates with \`CharacterController3DSystem\`, \`Movement3DSystem\`
or a system that runs before \`HumanoidSystem\`. The actor faces local +Z. Horizontal
distance and turning set the pace, so the same rig works with keyboard input,
a path or an AI controller. To vary speed, pass a movement vector of length
0 to 1 in \`CharacterInput3D\`. With the default controller, half input gives a
slow walk (0.9 m/s) and full input gives a normal walk (1.8 m/s). With \`Run\`
enabled, 62.5% input gives a jog (3 m/s) and full input a run (4.8 m/s).

The animation blends continuously according to actual travel and leg length.
At a slow walk the steps are short and narrow. The toes pass close to the
ground and the hips shift less from side to side. A jog introduces a short
flight phase. As the stride opens up, the chest turns against the pelvis and
the neck cushions the movement of the shoulders. The stride shortens for side
steps and reverses when backing up. When running forward, the elbow swings
back as the knee on the same side rises. The heel stays behind the hips
until the other foot lands, then swings forward in a low arc. The first person camera
follows the head forward while keeping a steady height relative to the root.
Both feet sample the controller's optional \`GroundHeight\` on slopes.

After 30 seconds at rest, an adult crosses their arms. Every 30 seconds after
that they cycle through brushing their hair, looking around, stretching their
neck and flexing their fingers. Walking or turning eases out of the gesture
and restarts the wait. Pausing freezes the pose and the timer. The first person
camera stays steady while the character breathes or gestures.

In **Character > Edit > Animation**, set **Gesture interval** to **Off** to keep
breathing without automatic gestures. Select an **Idle gesture** and click
**Play gesture** to try it once while standing still in Play. The same controls
are available as \`actor.IdleGestureInterval\` (seconds, zero turns it off) and
\`actor.PlayIdleGesture(HumanoidGesture.BrushHair)\`.

Set \`actor.AnimateMovement = false\` to restore the relaxed stance while retaining
movement controls, gaze and hair simulation. In **Character**, choose **Animation**
and toggle **Body motion**. Rest and T-pose rigs keep their authored poses.
Each relaxed actor has its own dynamic skin and fitted clothing. The rig shares
the resting geometry and joint measurements. Proportion edits refit the joints.

#### Locomotion references

Each foot keeps its place in the cycle across speed changes, following the
[contact timing used in Unity blend trees](https://docs.unity3d.com/es/2018.3/Manual/class-BlendTree.html).
Stride length follows movement speed, as in [Unreal's stride warping](https://dev.epicgames.com/documentation/en-us/unreal-engine/pose-warping-in-unreal-engine).
The procedural curves draw on studies of [support time in walking and running](https://journals.physiology.org/doi/full/10.1152/jn.00081.2006),
[chest and pelvis timing](https://pmc.ncbi.nlm.nih.gov/articles/PMC6355803/)
and [head stabilization](https://pmc.ncbi.nlm.nih.gov/articles/PMC7139831/).

[Slow walking measurements](https://pmc.ncbi.nlm.nih.gov/articles/PMC2674051/)
guided the cadence. The toes dip between two peaks in clearance near
[the middle of the swing](https://www.sciencedirect.com/science/article/pii/S0966636205002596).
The running curve separates the early heel lift from the
[backward sweep before landing](https://pmc.ncbi.nlm.nih.gov/articles/PMC10203846/).

The forward run aims for about 7° from vertical between the hips and shoulders.
This target comes from eight [Carnegie Mellon running trials](https://mocap.cs.cmu.edu/search.php?maincat=3&subcat=1)
with two runners at about 3.2 to 3.6 m/s. The median angle per trial ranged from
5.8° to 8.0°. To reproduce the measurement, use trials 1, 4, 6, 8 and 10 of
subject 9 and trials 17, 19 and 26 of subject 35. Project the line from the
midpoint of \`LHJ0\` and \`RHJ0\` to the midpoint of \`LSHO\` and \`RSHO\` into the
vertical plane of travel. Estimate the travel direction from the hip positions
12 frames before and after each sample at 120 Hz.

For the faster run, the [5 m/s sequence in Hamner and Delp, figure 1](https://med.stanford.edu/content/dam/sm/ortho/documents/humanperformance/publications/Hamner2013.pdf#page=10)
guided the arm swing and heel recovery. [Figure 3](https://med.stanford.edu/content/dam/sm/ortho/documents/humanperformance/publications/Hamner2013.pdf#page=12)
shows how the knee bends during loading and again during flight. The rig adapts
the timing to the actor's stride and shortens ground contact when needed to
keep the leg within reach.

## Create a person

Include the two GLBs from [Assets/Humanoid](../Assets/Humanoid/SOURCES.md) in your game's content directory.
Pass their containing directory to \`HumanoidBody.Load\`. Cache each body once and reuse it for characters of the same type.

\`\`\`csharp
using Radiant.Core.Humanoid;
using System.Numerics;

var appearance = new HumanoidAppearance().Randomize(42UL);
var body = HumanoidBody.Load(humanoidDirectory, appearance.GenderValue);
var model = body.Bake(appearance);
var person = model.Spawn(scene.ECS, Vector3.Zero);

appearance.ApplyPreset(HumanoidAppearance.HeroicPresetId);
appearance.ApplyFacePreset(HumanoidAppearance.FaceModel.Regal);
model = body.Bake(appearance);
person.Apply(model);
\`\`\`

Enable \`MeshGeometry3D\` and your scene's usual 3D rendering pipeline. The model stands in meters with
its feet at the origin. Use \`person.SetTransform(transform)\` to move the skin, eyes, lashes and teeth together.
Call \`person.Dispose()\` before disposing the world to release all four entities.

\`Bake\` creates the rest pose. Reuse the result until the appearance changes.
It applies the 36 paired morphs and the selected face and eyelid shapes. The masculine body has
a more defined brow ridge, nose and chin, lower brows and shorter natural lashes.
The optional \`blink\` parameter controls
eyelid closure from 0 to 1. For a custom animation pipeline, use \`HumanoidMorphs.Resolve\` to read
all 72 named weights. Use \`HumanoidAppearance.EditorMorphs\` to expose sliders, since neck fat also
drives the compatibility channel for neck width.

Use \`body.BakeTPose(appearance)\` to inspect the neutral body with both arms raised to
shoulder height. It uses the arm and hand joint weights from the GLB after applying morphs.
The pose is calibrated for the default proportions of each body.

## Face shape

In **Character → Edit → Face**, choose **Preset** and optionally **Blend with**.
**Blend** runs from 0 for the first preset to 1 for the second. The sliders show
the resulting values. Changing a preset carries your adjustments over to the new
starting values within each slider's range.

Choose a **Region** and release a slider to refit the character.
**Reset region** restores that region's original adjustments on the current blend.
**Reset to preset** clears all facial parameter edits, keeping the blend,
body dimensions, eye style and grooming.

| Region | Controls |
| --- | --- |
| Head & neck | Head dimensions, cheek fullness, jaw width, chin size, neck length, thickness and definition, adult wrinkles |
| Face outline | Temple and midface width, compression, cheek span, jaw flare and taper |
| Eyes & brows | Spacing, opening, tilt, lid arches and fold, brow depth, lift and angle, forehead slope |
| Forehead & sockets | Brow ridge, arch, forehead roundness and under-eye fold |
| Nose | Width, length, projection, bridge height and width, tip width and rotation |
| Nose contours | Bridge curve, nasal root, sidewalls, nostrils, septum and tip |
| Mouth | Width, height, projection, upper and lower lip volume, Cupid's bow, corners and philtrum depth |
| Lip contours | Roll, contact line, peaks, corners and crease |
| Cheeks & jaw | Cheekbone width, height and projection, cheek hollow, jaw angle, chin width, length and projection |
| Cheek & jaw contours | Cheek pads, smile fold, jaw corners and edges |
| Chin contours | Base height and depth, tip, corners and cleft |

Each body uses one base mesh. The presets supply values for the same
\`HumanoidAppearance.FaceMorphs\` controls. Zero is neutral on that body.
The SDK interpolates the parameters before fitting the mesh once. Use
\`ApplyFacePreset\` for a fresh starting point, then edit individual values.

\`\`\`csharp
var look = actor.Appearance;
look.ApplyFacePreset(HumanoidAppearance.FaceModel.Strong, HumanoidAppearance.FaceModel.Regal, 0.4f);
look.CheekboneHeight += 0.15f;
look.EyeSpacing = -0.2f;
actor.Appearance = look;
\`\`\`

To author a face in a project, supply a \`faceParameters\` object in the appearance JSON.
Omitted controls are neutral. The preset names and blend are optional editor settings.
For the same body and head proportions, copying the object reproduces the facial
parameters independently of the preset catalog.

\`\`\`json
{
  "gender": "feminine",
  "faceParameters": {
    "cheekboneHeight": 0.35,
    "eyeSpacing": -0.2,
    "jawSpan": 0.12,
    "tipRoundness": 0.4
  }
}
\`\`\`

\`FromJson\` converts older profiles with relative edits on load, including
\`classical\` (now \`portrait\`). \`ToJson\` saves the resulting absolute values.
For a custom editor, use each control's \`Key\`, \`Min\`, \`Max\` and \`Step\`.
Apply increments with \`+=\` for edits relative to the current preset.

## Skin and eyes

Choose **Face > Preset** and **Eyes > Shape** independently in **Character**.
Both bodies support E1 Natural, E2 Large, E3 Almond, E4 Focused, E5 Hooded and
E6 Downturned. Changing the face preserves the eye shape, iris and skin tone.
For example, combine F2 Strong with E3 Almond on the selected actor.

\`\`\`csharp
var look = actor.Appearance;
look.FaceModelValue = HumanoidAppearance.FaceModel.Strong;
look.EyeShapeValue = HumanoidAppearance.EyeShape.Almond;
actor.Appearance = look;
\`\`\`

Profiles without \`eyeShape\` use Natural. For standalone meshes, bake the open
and closed poses again after changing the shape so both sets of lashes follow the lids.

Both poses use the same skin and eye materials. Set \`SkinColor\` directly or use
\`SkinTone\` to interpolate from light (0) to deep (1). A [skin texture](../Assets/shaders/Humanoid/Skin.png)
supplies fine furrows, color variation and surface normals. The elbows, wrists
and knees have additional creases. Fine detail fades with distance.

In **Character > Edit > Skin**, set **Sweat** from 0 to 100. Dry skin keeps
a soft sheen from the pore texture. Higher values spread a reflective film
and form larger beads, especially on the forehead, nose and upper back.
\`HumanoidAppearance.Sweat\` defaults to 40, including on older profiles.
\`DetailSeed\` fixes the bead positions as the character moves or the amount
changes. Set \`actor.Appearance\` to the edited profile to update the material.

The body mesh subdivides locally around the chest and navel. New vertices
follow the curves of the posed skin and keep the original attachment indices
intact. Adult bodies have a recessed navel and a rounded chest. Fine folds,
pigment and surface roughness add detail to the navel and nipples under
direct and indirect light. Some women have faint stretch
marks along the outer thighs. \`DetailSeed\` determines which characters have
them and varies the pattern on each leg. The details follow the skin through
pose and proportion changes and stay beneath fitted clothing.

In **Character > Edit > Face**, select **Head & neck** under **Region**.
Use **Wrinkles** to adjust forehead lines and crow's
feet for the selected character. \`FacialWrinkles\` ranges from 0 to 100.
At 0 the original skin is unchanged. Higher values deepen the main creases.
In close-ups, each crease has a narrow shadow, a raised edge and short
branching lines. The fine lines fade with distance. The same folds follow
the skin through a blink or a change of face. Older profiles default to 0.
The Baby stage hides the control and preserves the adult setting.

The [body layer](../Assets/shaders/Humanoid/BodyLayer.png) follows the skin
through morphs and poses. The top three rows of 512 px tiles hold tangent
slopes around 128 in green and blue. Alpha preserves the skin tone outside
the soft shadows under the arms, along the ribs and around the spine and
shoulder blades. Red holds vein density except on the back (tile 9), where
it controls how strongly damp skin reflects the light.
For a surface hit, pass the interpolated skin UV
to \`HumanoidBody.BodyLayerUV(uv)\`. Paint masks can reuse those coordinates in
a separate texture.

For an adult, choose **Character → Edit → Arm hair** and press **View arm**.
Density, length and thickness affect both arms in 5% steps. Density runs from
0% to 150%. Length and thickness run from 25% to 150%. Set density to 0% for
smooth arms. **Reset arm hair** restores only the three original settings.

Set \`ArmHairDensity\`, \`ArmHairLength\` and \`ArmHairThickness\` on
\`HumanoidAppearance\` and assign the result to \`actor.Appearance\`. Each defaults to 1.
Changing density keeps the existing roots in place. The skin material supplies
the fine down. Short strands lie close to the arm and longer ones curve away
from it. Both follow the posed skin and pick up light separately in raster and
ray-traced views. \`HumanoidSystem.ViewArm\` frames the posed left forearm.

The actor owns the fitted \`ArmHair\` and its \`ArmStrands\` entity. For a custom
rig, call \`HumanoidArmHair.Fit(model, look)\` on the baked body and place
\`fibres.Surface(look)\` at the skin transform. A bare arm or baby model returns
\`null\`. Reuse the fit for changes to hair or skin color.

The bake traces nearby skin up to 13 cm away to capture contact shadows under
a raised arm, between the fingers and along the gluteal fold. It follows the UVs
through body edits and leaves highlights intact. It does not recalculate contact when proportions change.

\`HumanoidBody.BodyOcclusionUV(uv)\` addresses the bottom quarter of the atlas.
Each side has twelve 256 px tiles. Red and green hold the masculine and feminine
rest poses, blue and alpha their T-poses. \`WithMaterials\` retains the channel
chosen by the body. Regenerate both layers with \`python3 eng/generate-body-layer.py\`
using NumPy and the .NET SDK.

The lips meet along a curved line in the resting pose. The upper and lower
lip follow separate contours on the face texture. Both inherit the character's
skin tone. \`DetailSeed\` varies the fine lip creases without changing the pose.

\`\`\`csharp
appearance.SkinColor = HumanoidAppearance.SkinTone(0.72f);
appearance.Sweat = 65;
appearance.FacialWrinkles = 55;
appearance.EyeColor = new HumanoidColor(0.38f, 0.21f, 0.10f);
appearance.EyeTexture = HumanoidAppearance.IrisTexture.Ringed;
appearance.PupilSize = 1.15f;
appearance.LimbalWidth = 0.7f;
appearance.DetailSeed = 37;
model = model.WithMaterials(appearance);
person.Apply(model);
\`\`\`

\`WithMaterials\` reuses the baked geometry. The iris patterns are \`Natural\`,
\`Starburst\` and \`Ringed\`. The saved \`DetailSeed\` controls the pore distribution,
iris orientation and resting pupil size. Each eye has its own capillary pattern.
The curved cornea refracts the view of the [iris](../Assets/shaders/Humanoid/Iris.png)
below it. The iris fibers compress as the pupil opens. \`PupilSize\` multiplies the
resting radius by 0.5 to 1.6. \`LimbalWidth\` controls the feathered dark outer
ring from 0 to 2. Both default to 1. The wet surface continues across the
white of the eye and along both lid margins. A rounded pad and a thin fold
sit in the recess where the lids meet the globe.
The Player includes both [texture maps](../Assets/shaders/Humanoid/Prompts.md)
through \`Assets/Content.mgcb\`.

In **Character**, choose **Eyes** and adjust **Redness**. At 0 the whites
have faint capillaries. Try 0.5 for a flushed look after crying and 1 for
bloodshot eyes. The same vessels widen as the value rises and turn with the
gaze. The iris color and pupil size stay independent.

\`\`\`csharp
var look = actor.Appearance;
look.EyeRedness = 0.5f;
actor.Appearance = look;
\`\`\`

Profiles store \`eyeRedness\` from 0 to 1. Older profiles and randomized
characters start at 0.

The inner corner has a narrow opening and a soft,
recessed fold. A round highlight follows the curved cornea as the camera and
light move. Select a character and press **View eyes** for a close-up of the eyes and brows.

### Subsurface scattering

In **Lighting**, toggle **Skin scattering** to compare the shadow across a face.
Red light spreads farther than green or blue. The eyes, brows and lashes stay sharp.
See [subsurface scattering](TreeLighting.md#humanoid-skin) for the skin profile,
renderer controls and limits of screen-space diffusion.

### Eyelashes

In **Character**, select **Eyelashes** under **Edit** and choose a style.
Adjustments stay with that person until you reset the lashes or reload the scene.
**Reset lashes** restores the initial style and fitting, including lower lashes.

Both body poses fit the lash roots to the eyelids after morphing and blinking.
The upper and lower lids have separate contact shadows. The lower rim and tear
duct catch more light than the surrounding skin.

\`\`\`csharp
appearance.Eyelashes = HumanoidAppearance.EyelashStyle.Wispy;
appearance.EyelashLength = 1.15f;
appearance.EyelashDensity = 0.85f;
appearance.EyelashCurl = 1.2f;
appearance.LowerLashes = true;
model = model.WithEyelashes(appearance);
person.Apply(model);
\`\`\`

Use \`Natural\`, \`Fine\`, \`Full\`, \`Curled\`, \`Wispy\`, \`Flared\` or \`None\`. Each style
starts at 1 for length (0.5 to 1.5), density (0.25 to 1.75) and curl (0 to 1.5).
Set curl to 0 for straight strands. Older profiles default to \`Natural\` with
both rows. The roster saves all five settings.

\`WithEyelashes\` reuses the skin and eyes. It uses \`DetailSeed\` for strand variation.
\`WithMaterials\` updates the lash tint from \`HairColor\` and keeps the current shape.
With \`None\`, the lash entity remains available and its mesh has no geometry.

### Blinking

For custom animation without \`HumanoidSystem\`, bake the same body at rest and at \`blink: 1\`. Create
one \`HumanoidBlink(rest, closed, appearance)\` per person. Assign \`Lashes\`
to the person's eyelash entity and add \`Lids\` at the body's transform.
Call \`Advance(DeltaTime)\` on each update.

Both eyes close together and reopen more slowly. Each actor has a repeatable
rhythm, even when several people share a profile and \`DetailSeed\`. The timing
includes [short and long pauses](https://pmc.ncbi.nlm.nih.gov/articles/PMC3156585/)
and occasional double blinks. The Baby stage follows the
[lower blink rate of infants](https://pmc.ncbi.nlm.nih.gov/articles/PMC2891244/).
After changing the lash style, call
\`RefitLashes(appearance)\` and reassign \`Lashes\` to keep the current phase.

### Gaze

Set one world point for both eyes. Update it when the target moves.

\`\`\`csharp
person.Gaze = HumanoidGaze.At(new Vector3(0.3f, 1.6f, 2f));
\`\`\`

Use \`HumanoidGaze.Camera\` to follow the active camera or
\`HumanoidGaze.Forward\` to return to the default pose. Each person keeps
their own target across blinks, material changes and body replacements.

In Play, point near a person or group as a character walks or runs past.
With **Body motion** on, a relaxed rig can glance at someone ahead within
five metres and in direct view. The eyes lead, then the head turns.
The character looks ahead again when you move the pointer away or
the character stops or passes the group.
Turn off **Character > Animation > Glance at people** or set
\`actor.GlanceAtPeople = false\` to disable this for one character.
An explicit gaze point or **Look at camera** takes priority.

Both eyes share one point of focus. For a close portrait, camera tracking keeps
the same bearing and places the focus at least 26 eye spacings ahead. This caps
inward rotation at about 1.1 degrees per eye when facing the lens. Explicit targets
can come closer, down to ten eye spacings. If the point passes behind the eyes
or becomes invalid, both eyes face forward.

## Hair, brows and beards

### Eyebrows

Use **View eyes** in the **Character** panel to compare brow styles.

Set \`Eyebrows\` to \`Natural\`, \`Straight\`, \`Arched\`, \`SoftArch\`, \`Thick\`, \`Tapered\`,
\`Feathered\`, \`Rounded\` or \`Angled\`. Each style supports \`Low\` and \`High\`. Individual
hairs grow upward near the nose, then sweep outward and taper along the temples.

\`\`\`csharp
appearance.Eyebrows = HumanoidAppearance.EyebrowStyle.Feathered;
appearance.EyebrowHeightValue = HumanoidAppearance.EyebrowHeight.Low;
var head = new HumanoidHead(model, appearance);
var browEntity = scene.ECS.CreateEntity(Vector3.Zero);
scene.ECS.AddComponent<Mesh3D>(browEntity) = head.BrowSurface(appearance);
\`\`\`

Update the component with \`BrowSurface\` when the style, height, hair color or
skin tone changes. It reuses fitted geometry for each style and height on that
head. For a custom material, use \`head.Brows\` for the initial mesh or
\`head.FitBrows(style, height)\` to select another pair. Rebuild the head after
changing face or body proportions.

### Hair

In **Character**, choose **Hair** under **Edit**. The **Style** menu groups
the clipped cuts next to **Bald**, which leaves the scalp completely bare.

| Style | Profile ID | Hair coverage |
| --- | --- | --- |
| Shaved | \`hair_25\` | Fine stubble across the head |
| Receding | \`hair_26\` | Deep temples with a central peak |
| Thinning | \`hair_27\` | Sparse on top, thicker at the sides and back |
| Bald crown | \`hair_28\` | Bare patch around the whorl |
| Front tuft | \`hair_29\` | A separate tuft above the forehead |
| Horseshoe | \`hair_30\` | Low band around the sides and nape |
| Mullet | \`hair_31\` | Textured fringe, faded sides and a layered nape |
| Faux hawk | \`hair_32\` | Short crest tapering toward the back with faded sides |

The available IDs are \`hair_01\` to \`hair_07\` and \`hair_09\` to \`hair_32\`.
New profiles and profiles with a missing or retired cut default to short
\`hair_23\` for men and side-swept \`hair_01\` for women.

The crossed locs in \`hair_24\` sweep back from the forehead.
Two locks wrap around the gathered lengths and hang beside the knot. Three curved
strips form each round lock and a fourth carries the loose fibres. The lightened
tips and two cuffs follow their guides as the hair moves.

Both Inspector menus include **Bald**. Feminine characters can wear every
cut. Masculine characters can wear \`hair_02\`, \`hair_10\`, \`hair_19\` and
\`hair_22\` to \`hair_32\`. \`HumanoidAppearance.Randomize\` selects from the 25
full hairstyles for women. For men it favors short cuts and simple beards.
It never selects **Bald**.

Use \`rig.RandomAppearance(42UL)\` to give a new actor the rig's fitted body
and face with a repeatable skin, hair and eye palette. The rig selects from
the eligible cuts loaded by the project. Supply at least one such cut before
calling this method. The same rig can serve the whole group.

\`HumanoidRig.Styles\` lists only the choices supported by the body and supplied
content. When a saved profile or an edit specifies an excluded cut, the actor
uses \`hair_23\`, then the first available cut or **Bald** if needed. The source
profile keeps its original ID.

Include the [cut files](../Assets/Humanoid/Hair) in the \`Hair\` subdirectory next to the two
GLBs. The Player already ships these files. Old profile names map to the numbered cuts on
import. Saving writes the new IDs.

Create one \`HumanoidHead\` per baked shape. It samples the crown, temples and nape, then
records the front and back of the torso on a 5 mm grid. Fit the cut again after changing
the body shape. Characters can share the cut data. Each needs its own fitted guides and
motion state.

Clipped styles grow directly on the skin. **Shaved** adds a faint scalp shadow.
For the other five, \`head.Scalp\` returns \`null\`. In all six styles, \`head.Fit\`
supplies both layers of short, rigid fibres. They follow
the head without a wind simulation. A longer beard can still move independently.
In these presets, length measures growth along the skin and volume measures
lift, both in millimetres.

The two fades use short scalp fibres under moving locks. In these cuts,
\`length\` controls the sweep along the crown and \`volume\` controls lift in
millimetres. On the mullet, \`layers\` sets the longest nape drop below the eyes.
Use \`cut with { StrandTint = new(3.4f, 1.28f, 0.62f) }\` to give dark hair a
copper crest. The RGB factors multiply the hair color on both lock meshes
while the scalp, eyebrows and beard keep their original pigment.

For longer cuts the eye line is the vertical reference for length in millimetres.
The braid in \`hair_03\` reaches about 67 cm below the eyes. Its strands interlace
around a shared path that spans the hollow of the lower back.

At rest, shorter layers can land on the shoulder. Longer locks pass over the chest
or back and hang vertically below the last point of contact. Curls and rolled ends
keep their shape. The fit applies before animation starts, including in a paused
scene and after \`Reset()\`.

The fit builds the lining first, then the main locks, the outer layer and any
sections swept over the top. Each outer guide can rest on a segment of a shorter
guide beneath it. The solver follows that contact as the lower lock moves in the
wind. Braids, rolls and crossed ties keep their intentional crossings.

\`\`\`csharp
var roots = HumanoidScalp.ForStyle(appearance.Hair);
var scalp = head.Scalp(appearance.Hair, roots);
var cut = HumanoidHead.LoadCut(humanoidDirectory, appearance.Hair);
var hair = cut == null ? null : head.Fit(cut, roots);
\`\`\`

Place the brows, scalp and both hair meshes at the body's transform. Use the same
root settings for the scalp and the fitted guides. The scalp material takes the
wearer's skin colour for the gaps between short hairs and the dithered hairline.
The material builds the grain along each lock from its rest UVs. The darker roots,
individual fibres and gaps at the tips follow the hair as it moves. A narrow highlight
follows the light across the fibres, with a softer reflection tinted by the hair colour.
The moving ribbons taper to a point. Their edges use the same dither pattern in
the colour, depth and skin passes so the visible gaps agree. The opaque lining
keeps the grain of its parent lock.
All cuts share this material.

\`\`\`csharp
if (hair != null)
{
    var tint = new Vector3(appearance.HairColor.R, appearance.HairColor.G, appearance.HairColor.B);
    foreach (var layer in new[] { scalp, hair.Underlayer, hair.Strands })
    {
        if (layer == null) continue;
        var entity = scene.ECS.CreateEntity(Vector3.Zero);
        scene.ECS.AddComponent<Mesh3D>(entity) = new()
        {
            Geometry = layer, DoubleSided = layer != scalp,
            AlbedoRegion = layer == scalp ? roots.Material(appearance.SkinColor) : HumanoidHair.Material,
            Color = new Color(layer == scalp ? tint * 0.72f : tint * hair.StrandTint)
        };
    }
}
\`\`\`

Use \`roots = roots with { FadeMm = 0 }\` for a sharp cut. The shader keeps
at least 1.25 mm of dither to soften the last few fibres. Larger values widen
the fade. The dither follows the head as it moves. The common
base grows outwards from a whorl, 03 and 04 sweep towards the tie, and 02
follows the plaits around the ears. To inspect just the base, draw only the scalp.

| Control | Range | Effect |
| --- | --- | --- |
| \`LengthMm\` | 0.25 to 32 | Length of the visible fibres in the shader |
| \`Density\` | 0 to 1 | Fibre spacing and coverage over the skin |
| \`Roughness\` | 0 to 1 | Variation in growth direction and softness of the sheen |
| \`HeightMm\` | 0.5 to 4 | Thickness of the fitted base above the skull |
| \`FadeMm\` | 0 to 32 | Approximate transition width inside the hairline |

Changing height requires fitting the scalp and guides again. For the other four
controls, update the scalp's \`AlbedoRegion\` with \`roots.Material(appearance.SkinColor)\`.

The default hairline fade is 6 mm. Set \`FadeMm\` to 0 for a sharp edge.

Keep the entity IDs for transform updates and disposal. Call
\`hair?.Advance(deltaSeconds, localWind, localHeadAcceleration)\` from the scene update.
Supply air velocity in metres per second and head acceleration in metres per second squared,
both relative to the head axes. Call \`hair?.Reset()\` after teleporting.

Each lock has four strands with 32 nodes apiece. The strands and the underlayer share
a root on a scalp triangle or at a fixed tie. In a braid, bun or ponytail the gathered
section stays taut while the free lengths move. The guide spacing follows the curve
around the crown and gives rolled ends extra nodes.
Gravity pulls the free ends down even in still air. The solver preserves link lengths,
damps the motion and limits how far the hair can move into the scalp or torso.
Inspect \`Guide(i)\` for current positions and
\`RestGuide(i)\` for the original curve. \`PosedVertices\` exposes the deformed mesh.
At the default perspective field of view the fine layer fades out between six and
eight metres from the camera. Optical zoom extends that range with magnification.
In isometric and orthographic views it follows the visible height, matching that
range at the default field of view. Wide views, shadows and indirect rays use
the permanent underlayer.

### Beards

Select an adult character and choose **Character → Edit → Beard**. Pick a
style, adjust **Length** and **Density**, then press **View face** to frame
the whole beard. Choose **None** for a clean shave.

| Style | Shape |
| --- | --- |
| Stubble | Short bristles across the cheeks, chin and upper lip |
| Chin curtain | Hair along the jaw and chin, with a bare upper lip |
| Full beard | Cheeks, chin and moustache joined at the mouth |
| Goatee | Rounded chin tuft without a moustache |
| Circle beard | Moustache joined to the chin around the mouth |
| Van Dyke | Swept moustache separate from a pointed goatee |
| Anchor | Narrow moustache and a central strip that flares along the jaw |
| Mutton chops | Broad sideburns with a bare chin and upper lip |
| Short boxed | Low cheek line and a closely trimmed jaw |
| Ducktail | Shorter sides tapering to one long central point |
| Long forked | Full cheeks and two long points below the chin |

The beard shares the color in **Hair** and works with any cut, including
**Bald**. **Reset beard** restores the original style, length and density
for the selected character.

\`\`\`csharp
var look = actor.Appearance;
look.FacialHair = HumanoidAppearance.FacialHairStyle.Ducktail;
look.BeardLength = 0.8f;
look.BeardDensity = 1.1f;
actor.Appearance = look;
\`\`\`

\`BeardLength\` ranges from 0.5 to 1.5 and \`BeardDensity\` from 0.25 to 1.5.
Both default to 1 for older saves. Each root follows a triangle on the baked
face. Changing the length keeps the roots in place. Stubble stays rigid.
Longer locks use six nodes and respond to the same wind and animation settings
as the hair. The moustache stays close to the upper lip.

The actor owns \`actor.Beard\` and both mesh entities. For a custom rig,
call \`body.FitBeard(model, appearance)\` after baking the matching body.
It returns null for \`None\`. Otherwise, place its \`Underlayer\` and \`Strands\`
at the head transform with \`HumanoidHair.Material\` and advance it like the hair.
Refit after changing the face, proportions, beard settings or \`DetailSeed\`.

## Import a roster

\`\`\`csharp
var roster = HumanoidRoster.FromJson(File.ReadAllText(sourcePath));
if (roster.ActiveCharacter is { } active)
{
    var edited = active.Appearance;
    edited.Height = 1.05f;
    roster.SaveAppearance(active.Id, edited);
    File.WriteAllText(destinationPath, roster.ToJson());
}
\`\`\`

The caller chooses storage paths. Use a separate destination to preserve the original save.
The reader accepts unversioned rosters and versions 1 to 10. The writer emits version 10 and
preserves inventory objects without interpreting game-specific items. Import saved appearances
to retain the exact character. Radiant uses the .NET random generator, so Godot seeds produce
different characters here.

## Verify

Run \`RADIANT_HEADLESS=1 dotnet run --project tests/Radiant.Humanoid.Tests -p:RadiantVulkanRT=true\`
from the SDK checkout to exercise both runtime models, lash styles and lid contact
during blinks, brow contours at both heights, all 46 hair fittings, crown and side
contours, scalp and torso contact, gravity, link lengths, profile compatibility and ECS ownership.
After a gust, the tests check every lock and all four strand roots against the scalp or a tie.
`,wf=`# Input

Read keyboard, mouse and text input through \`Controls\`. Scenes and systems share one snapshot per update, so they observe the same state without consuming each other’s events.

## Read keys and buttons

Use a press for a single action, a held button for continuous movement and a release to finish a drag.

\`\`\`csharp
using Radiant.Core.Input;

public override void Update()
{
    if (Controls.WasPressed(Key.Space)) Jump();            // Only on the frame it goes down
    if (Controls.WasReleased(MouseButton.Left)) Drop();    // Only on the frame it comes up
    if (Controls.IsDown(Key.LeftShift)) Sprint();          // Every frame while held
}
\`\`\`

Read presses, releases and text in \`Update\`. Read held keys in \`FixedUpdate\`, where movement and physics run.
A press query does not consume the press: querying it again during the same frame returns the same result.
If you press and release a key between desktop updates, both \`WasPressed\` and \`WasReleased\` report the tap in the next update. \`IsDown\` reports the final key state.

## Use the mouse

Keep placement in world space. Use the mouse movement to pan and the wheel to zoom.

\`\`\`csharp
Vector2 world = Renderer.ScreenToWorld(Controls.Mouse.Position); // Window pixels → world
if (Controls.IsDown(MouseButton.Right)) camera.Position -= Controls.MouseDelta / camera.Zoom;
camera.Zoom *= 1f + Controls.ScrollDelta / 1200f;                // 120 units per wheel notch
\`\`\`

When the inspector is open, check \`Scene.Services.Inspector.IsMouseOverUI()\` before reacting to world clicks.

## Read typed text

\`Controls.Text\` holds the characters typed since the last frame, already respecting the keyboard layout and
modifiers.

A chat box needs both typed characters and editing keys. Handle them separately.

\`\`\`csharp
foreach (char character in Controls.Text)
{
    if (character == '\\b' && message.Length > 0) message = message[..^1];
    else if (!char.IsControl(character)) message += character;
}
\`\`\`

## Handle focus changes

When the window loses focus, held keys and buttons read as released and typed text is dropped, so characters
don't keep walking off-screen. A key still held when focus returns counts as a fresh press.

## Replay input

Pass your own \`IInputSource\` to \`GameClient\` to feed recorded or generated input, which is ideal for tests and
replays.

Script the input for 120 updates to replay the same interaction in a test.

\`\`\`csharp
new GameClient(new HeadlessBackend(120, TimeSpan.FromSeconds(1.0 / 60)), myInput)
    .Run(new SimulationScene());
\`\`\`

Your source returns an \`InputSnapshot\` (keyboard, mouse, text and focus) from \`Capture()\` once per frame. Return
each typed character only once.

Gamepads, touch and IME composition are not available.

## Continue

- See [Cameras](CameraControls.md) to navigate 2D and 3D views.
- See [Inspector](Inspector.md) to keep UI interactions separate from gameplay input.
- See [Systems](Systems.md) to choose update and fixed-update callbacks.
`,Tf=`# Inspector

Press **F1** to compare the game with and without the tools around it. You can inspect a single entity, watch frame times and build controls for settings you change often.

Add the [\`Inspector\`](../src/Radiant.Core/Debugging/Inspector/Inspector.cs) system to your scene.
Access \`Scene.Services.Inspector\` to build panels, then retain the returned handles for updates and teardown.
The service belongs to this scene; check \`IsSupported\` before creating tools in a headless session.

Use \`ECS.AddSystemCollection(SystemCollections.Debugging)\` in \`SetupECS\` to include Inspector, Profiling,
Gizmos and the shared 2D/3D camera tools in any scene. Existing systems are reused. All registered tool
windows open at startup, including ones created by other systems. Closing a panel keeps it closed until
you reopen it; Show All is applied only at startup or when selected from View.

## Open the workspace

The Inspector starts in **Panels** mode with **Show All** enabled. **F1** hides or restores the workspace.
Entity Inspector appears on the left, the game preview occupies the center without a title bar, and Debugger opens below it.
Click a panel heading to expand or collapse it. Several panels can stay open together. The Inspector and Camera panels start folded. Reconstruction, Antialiasing, Denoising and the active renderer each have their own panel. Your settings stay in effect while folded.

Scroll over the controls to reach additional panels. Scroll inside a list to browse its rows. Hover over a setting such as Upscaler, Tracing backend or Denoiser for details. Click anywhere on a slider track to set its value or drag to adjust it.

**F1** hides the tools and gives the game the full window. Press it again or click the **Inspector** button to return to your workspace.
The Inspector uses a fixed UI scale of 1.0 at all resolutions, including 4K.
Open **View → Inspector** to change the workspace colors with the **Theme** dropdown.

Use **General → Anisotropic filtering** to keep textures sharp when looking
along a surface. The default is **16x**. Choose **8x**, **4x**, **2x** or
**Off** to reduce texture sampling. The setting applies to all views and
renderers in the scene, including while paused.

## Tune a traced view

Choose **ReSTIRPTGI** in **Lighting → Renderer**. The following settings belong to the current view. They also work while paused.

| Panel | What to adjust |
| --- | --- |
| Lighting | Set **Samples per pixel** from 1 to 8 when the tracer supports multiple paths. **Reflection quality** sets each axis from 25% to 100% independently of diffuse lighting. Both respect the minimum lighting height. |
| ReSTIRPTGI | Set **Max bounces** from 1 to 16. The first hit counts as 1. Use 2 for direct light and 3 or more for indirect light. The managed 3D view starts at 3. |
| Denoising | Choose one filter for the view and its reflections. RELAX and REBLUR expose history duration, prepass radius and firefly suppression. RayDenoiser has separate history limits for still and moving views. |
| Reconstruction | Choose UDR5 or FSR 3.1 on a supported view. Choose **Custom** under **Quality** for a per-axis render scale from 20% to 100%. At 100% the view skips upscaling. |

For adaptive sampling, select **Temporal + Spatial**, set one sample per pixel, enable **ReSTIR GI** and choose at least 4 bounces. The **Still frame interval** controls how often a settled view traces a fresh lighting sample during Play.

With FSR 3.1, lower **Sharpness** if edges look harsh. **FSR jitter** controls the subpixel sampling pattern. Reducing it can calm bright edges at the cost of fine detail. **Reset reconstruction** restores the view's original settings.

## Control the running game

The desktop Player opens paused, including after Restart or Recompile. Use the floating controls at the top of the preview. Shortcuts work while the Inspector is visible and text input is inactive.

| Control | Shortcut | Effect |
| --- | --- | --- |
| Pause / Play | F5 | Freeze or resume simulation updates, including the TV. Camera navigation, FPS measurements and Inspector controls stay active. |
| Restart | F6 | Start the active scene again using the loaded code and assets. |
| Recompile | F7 | Build saved project files and start the updated scene. If the build fails, the current scene stays open. Check Project Files for the diagnostic. |

## Edit a 3D selection

Click geometry in the preview or select an entity in the list. Camera drags, terrain painting
and clicks on panels leave the selection alone. Set \`Inspector.PickingEnabled\` to false when
another tool owns the pointer. A custom preview can pass normalized view coordinates to
\`Picking3D.TryPick\` and the resulting \`EntityRef\` to \`Inspector.SelectEntity\`.

The weather and calendar panels edit the scene. Rendering controls edit one view. The
properties panel works with the current entity. Selecting a character or one of its parts
opens **Character**. Use **Edit** to choose hair, face, animation or another section.
To reopen the panel, choose **HumanoidCharacter** on the root entity and click
**Edit Character**. A tree opens controls for that specimen, even inside a distant batch.
Use the list for entities without visible geometry, including local air sources.

Implement \`IEntityInspector\` on a registered system to add a contextual panel. Return a short
\`Title\`, check the live reference and required components in \`Supports\`, and create controls
in \`Bind(inspector, window, entity)\`. Return an optional callback to refresh displayed values
from the same component or public API. Recheck the reference before writing. Do not retain
component references across structural changes. The Inspector owns the window and removes
it when the selection changes or the capability becomes unavailable.
For components without editable fields, implement \`EditsComponent(Type)\` to link the
component selector directly to that panel.

Use \`SelectionOwner3D.Owner\` on a mesh part to redirect a click to its logical entity. For
batched foliage, \`FoliageDraw.ResolveHit\` maps a triangle index to its owner. A recycled
entity slot cannot receive edits intended for the previous generation. Water picking uses
the surface mesh before the shader displaces waves.

## Arrange panels

Use the **…** button beside a panel's X when you want to move it without dragging.

| Menu action | Result |
| --- | --- |
| **Move left** | Open the panel in the left dock. |
| **Move right** | Open the panel in the right dock. |
| **Move below preview** | Put the panel in the bottom dock, alongside Debugger. |
| **Reset panel sizes** | Restore the default left, right and bottom proportions. Panels keep their assigned docks. |
| **Close panel** | Hide the panel. Its entry in **View** opens it again. |

The menu marks the panel's current dock. Use **↑** or **↓** to choose an action and **Enter** to apply it.
**Escape** or a click outside the menu dismisses it.

To move a panel with the mouse, drag its heading. Drop on the top or bottom half of another heading to place it before or after that panel,
on a panel body to join that dock, or on an empty workspace edge to open a dock there.
The title follows the pointer and the destination is outlined before you release. **Escape** cancels the move.

Drag the outer dividers to resize the docks. When a stack fills its dock, hover between two expanded panels to adjust their heights. The horizontal grip above Debugger changes its height.

The **X** closes only its own panel. Choose its name from **View** to reopen it.

## Read diagnostics

Debugger retains the latest 2,000 log lines across scene changes. Graphics startup messages, including Vulkan
diagnostics, appear here. Each line shows its time, severity, source and message.

| Control | How to use it |
| --- | --- |
| **Clear** | Empty the entire retained log. Search and severity settings stay selected. |
| **Follow latest** | Scroll to the latest lines when new messages arrive. Idle frames and filter changes preserve your scroll position. |
| **Search logs…** | Match part of a message, source, severity or displayed time. Search ignores letter case. Use the small X in the field to clear the search. |
| **All levels** | Include every severity. Select **Info**, **Warnings** or **Errors** to show only that level. |
| List scrollbar | Browse older matching messages. Turn Follow latest off to keep your place when new messages arrive. |

For example, choose **Warnings** and type \`Graphics\` to read warnings from graphics initialization.
Choose **All levels** and clear the search field to show the whole retained log again.
The severity menu opens upward when there is not enough room beneath it.

Write messages from game code with \`EngineLog\`:

\`\`\`csharp
using Radiant.Core;
using Radiant.Core.ECS;
using Radiant.Core.Rendering;
using Radiant.Core.Diagnostics;

EngineLog.Write("Level loaded", source: "Scene");
EngineLog.Write("No spawn point found", LogLevel.Warning, "World");
EngineLog.Write("Save failed", LogLevel.Error, "Save");
\`\`\`

## Profile the scene

Add \`PerformanceMonitor\` to expose **View → Profiling**. Performance and memory measurements sit beside geometry
measurements when the panel is wide enough, and stack when it is narrow. Values align to the right with their units.
The frame-time chart below them shows the latest 64 frames in milliseconds and a dashed target-frame-time line;
uncapped rendering has no target line. Scroll the panel to reach the chart in a short dock.

**GPU time** shows the average frame time and up to six stages, starting with the most expensive.
A stage appears when its measured average reaches 0.09 ms. The total includes all stages.
GPU timing requires the Radiant Vulkan runtime. Other runtimes show **Unavailable**.

The following example shows how to time a pass inside a system:

\`\`\`csharp
using (Renderer.Profiler.Begin("Blur"))
    Renderer.Reset().SetShader("Blur").SetTarget(output).Draw().Commit();
\`\`\`

Entity Inspector's compact **Delete** button removes selected entities and is disabled when nothing is selected.

## Use floating windows

Choose **View → Workspace Mode → Windows** to restore the floating arrangement.
Drag a title bar to move a window and the **bottom-right grip** to resize it in both directions.
Contents stay inside the window; scroll over its controls to reach anything below the visible area.

Close a window with **X** and reopen it from **View**. **View → Reorder Windows** arranges the windows again.
Switch back to **Panels** when you want tools docked around Game.

## Windows and widgets

Create windows and widgets once (in \`Initialize\` or \`SetupScene\`), then update their values every frame.

Create a lighting panel with controls bound to your game state:

\`\`\`csharp
using Radiant.Core.Debugging;

private Inspector Tools;
private WindowHandle LightingWindow;
private LabelHandle FpsLabel;

public override void Initialize()
{
    Tools = Scene.Services.Inspector;
    if (!Tools.IsSupported) return;
    LightingWindow = Tools.CreateWindow("Lighting");
    FpsLabel = Tools.AddLabel(LightingWindow, "FPS: --");
    Tools.AddSlider(LightingWindow, "Radius", 10f, 400f, 100f, value => Radius = value);
    Tools.AddToggle(LightingWindow, "Shadows", true, enabled => Shadows = enabled);
    Tools.AddDropdown(LightingWindow, "Quality", ["Low", "Medium", "High"], 1, index => Quality = index);
    Tools.AddButton(LightingWindow, "Reset", Reset);
}

public override void Update()
{
    if (Tools.IsSupported) Tools.SetLabel(FpsLabel, $"FPS: {1f / Time.DeltaSeconds:0}");
}

public override void Dispose()
{
    Tools?.TryDestroyWindow(LightingWindow);
}
\`\`\`

Each creation returns a typed handle. Setters take that handle: \`SetSliderValue\`, \`SetToggleValue\`,
\`SetDropdownValue\`, \`SetDropdownOptions\` and \`SetTextInputValue\`. Common \`SetWidgetEnabled\` and
\`RemoveWidget\` accept a \`WidgetHandle\`; typed widget handles convert to it. Windows have their own
\`WindowHandle\` type. Titles and labels may repeat and can change without changing identity.

Normal operations reject default, stale, wrong-owner or wrong-kind handles with an
\`InspectorHandleException\` carrying a structured \`Status\`. \`TryDestroyWindow\`, \`TryRemoveWidget\` and
\`TrySetLabel\` return a status for expected teardown races. Hiding preserves widgets; destroying a window
invalidates its descendants and releases pending callbacks. A copied handle does not keep the scene alive.
All mutations run on the scene's engine thread. Input callbacks run after traversal, so they can safely
remove themselves or their parent. Programmatic setters do not notify callbacks.

### Colour picker

Click the swatch to open the hue strip and saturation and brightness square.
The text field accepts a hex colour such as \`#34728F\` or three byte values
such as \`52, 114, 143\`. Picking a colour preserves opacity. Use
\`SetColorValue\` to follow changes made by the scene.

\`\`\`csharp
var light = Tools.AddColorPicker(LightingWindow, "Direct light", clock.LightColor,
    color => clock.LightColor = color);
Tools.SetColorValue(light, clock.LightColor);
\`\`\`

### Inline rows

Widgets with an inline ratio share a row. Pair a text field with a button. Leave the button label empty for a search icon.

\`\`\`csharp
var search = Tools.AddTextInput(LightingWindow, "Search…", text => Filter = text, 0.8f);
Tools.AddButton(LightingWindow, "", Search, 0.2f);
\`\`\`

### List boxes

\`AddListBox\` shows a scrollable list. \`SetListBoxHeader\` adds a fixed header row (columns are separated
by \`"  |  "\`). Selectable rows have stable data keys; entity rows use \`EntityRef\`, so deleting and reusing
an ECS slot cannot retarget selection or delayed edits.

\`\`\`csharp
var list = Tools.AddListBox(LightingWindow, 240);
Tools.SetListBoxItems(list, new[]
{
    new ListBoxRow<EntityRef>(ECS.GetEntityRef(player), "Player"),
    new ListBoxRow<EntityRef>(ECS.GetEntityRef(lamp), "Lamp")
});
Tools.SetListBoxToggleCallback<EntityRef>(list, entity => Inspect(entity));
var selected = Tools.GetListBoxSelectedKeys<EntityRef>(list);
\`\`\`

Selection survives row reordering by key. Duplicate keys are rejected; selected-key results do not expose
the mutable internal selection. String-only rows are useful for logs and presentation, and get fresh row
identities when replaced. \`ClearListBoxSelection\` clears selection without changing the widgets.

## Visibility and layout

\`ShowWindow\`, \`HideWindow\`, \`ToggleWindow\` and \`IsWindowVisible\` control windows by handle. Windows are
repositioned only when the game window is resized or **View → Reorder Windows** runs,
which also raises \`Tools.WindowsRestored\`.

Clicking an Inspector control should never fire a shot in the game. Check who owns the input first.

\`\`\`csharp
if (Controls.WasPressed(MouseButton.Left) && !Scene.Services.Inspector.IsMouseOverUI()) Select(cursor);
if (!Scene.Services.Inspector.IsEditingText && Controls.WasPressed(Key.R)) Restart();
\`\`\`

## Menu bar

- **File** lets you close the application.
- **ECS** opens the entity, component and system inspectors, plus the shared camera controls.
- **View** lists every registered window, with Show All, Hide All and Reorder Windows.
- **Help** opens About Radiant.

\`Scene.Services.Inspector.OpenCameraControls()\` opens the [camera controller](CameraControls.md) directly.

## Themes

Built-in themes: Carbon (default), Solaris, Midnight, Sentinel (light), Greenfields, Neon and Nord. Register
your own with \`RegisterTheme(name, theme)\` and switch with \`ApplyTheme(name)\`.

## Draw gizmos

[\`GizmosRenderer\`](../src/Radiant.Core/Debugging/Gizmos/GizmosRenderer.cs) draws diagnostic
shapes and labels over the scene. Queue gizmos in your system’s \`Render\` callback.

\`\`\`csharp
var gizmos = ECS.GetSystem<GizmosRenderer>();
gizmos.AddGizmoLine(start, end, Color.Gold, thickness: 2f);
gizmos.AddGizmoCircle(center, radius, Color.Lime);
gizmos.AddGizmoRect(bounds, Color.Red, filled: false);
gizmos.AddGizmoText(position, "spawn", Color.White);
gizmos.ToggleGizmos();
\`\`\`

\`PerformanceMonitor\` adds the Profiling panel with frame-time history, memory, CPU and GPU metrics; Windows uses 3D engine counters. Linux reports device-wide utilization when the active DRM render node exposes \`gpu_busy_percent\`.

## Continue

- See [Input](Input.md) to read controls and respect UI focus.
- See [Cameras](CameraControls.md) to navigate the scene while inspecting it.
- See [Image quality](RenderingPipeline.md) to inspect lighting and reconstruction buffers.
`,Ef=`# Math

Radiant uses the standard .NET math types for vectors and matrices, plus a few small types of its own for
colors and pixel rectangles.

## Vectors and matrices

Positions, sizes, velocities and shader parameters are \`System.Numerics\` types: \`Vector2\`, \`Vector3\`,
\`Vector4\` and \`Matrix4x4\`.

Change one transform to position, resize and rotate the mesh.

\`\`\`csharp
using System.Numerics;

int statue = ECS.CreateEntity(new Vector3(2, 0, -5));
ref var transform = ref ECS.GetComponent<Transform3D>(statue);
transform.Scale = new Vector3(2);
transform.Rotation = new Vector3(0, MathF.PI / 2, 0); // Quarter turn around Y
Matrix4x4 world = transform.Matrix;
\`\`\`

Keep these conventions in mind:

- The world is right-handed with Y up; forward is negative Z.
- Angles are radians.
- Matrices compose left to right: \`scale * rotation * translation\`, then \`view * projection\`.

For inverse matrices you pass to the renderer, such as an inverse view-projection, use
\`MatrixMath.Invert(matrix)\`. It gives the same result on every machine, which keeps ray-traced edges stable.

## Colors

\`Color\` stores red, green, blue and alpha as bytes.

Start with a base color, then adjust its channels or opacity.

\`\`\`csharp
using Radiant.Core.Math;

var warm = new Color(255, 180, 100);            // Bytes, opaque
var glass = new Color(255, 60, 60, 160);       // Bytes with alpha
var sky = new Color(0.4f, 0.6f, 1f);           // 0 to 1 floats
var dim = warm * 0.5f;                         // Scales every channel, alpha included
Vector4 forShader = warm.ToVector4();          // 0 to 1 values for SetParameter
\`\`\`

Named colors include \`White\`, \`Black\`, \`Transparent\`, \`Red\`, \`Orange\`, \`OrangeRed\`, \`Gold\`, \`Lime\`, \`Coral\`,
\`CornflowerBlue\` and \`Gray\`. \`default(Color)\` is transparent black.

## Rectangles and points

\`Rectangle\` and \`Point\` hold integer pixel geometry for UI, sprites and texture regions.

Test the mouse position against the button bounds before drawing its hover state.

\`\`\`csharp
var button = new Rectangle(10, 20, 320, 48);
bool hovered = button.Contains(Controls.Mouse.Position);
\`\`\`

A rectangle contains its left and top edges but not its right and bottom edges, so neighboring rectangles never
overlap.

## Meshes

A \`Mesh\` is built from \`MeshVertex\` values (position, normal, texture coordinate) and triangle indices. Many
entities can share one mesh through \`Mesh3D\`.

The order of the vertices determines which side of a triangle faces the camera.

\`\`\`csharp
var triangle = new Mesh(
[
    new MeshVertex(new(-1, 0, 0), Vector3.UnitZ, new(0, 1)),
    new MeshVertex(new(1, 0, 0), Vector3.UnitZ, new(1, 1)),
    new MeshVertex(new(0, 1, 0), Vector3.UnitZ, new(0.5f, 0))
], [0, 1, 2]);
\`\`\`

For colored triangles drawn directly, use \`ColorVertex\` with \`Renderer.DrawTriangles\`.

For a rounded model with visible straight segments, call \`mesh.RefineCurves(tolerance)\`
once at import and share the result. The SDK uses the authored unit normals to estimate
how far each curve rises above its edge. It splits a shared edge once when that distance
exceeds the tolerance in mesh units and the adjacent faces have room. Open borders stay
in place. UV seams and hard ridges retain separate attributes on each side.
`,Df=`# Procedural generation

Use \`Radiant.Core.Generation\` to build and validate a plan before creating entities.
The same API works for 2D regions and 3D floor plans. Project code chooses the axes,
height, vocabulary, units and rendering.

## Create a plan

\`\`\`csharp
using Radiant.Core.Generation;
using System.Numerics;

var field = new GenerationArea(0, 0, 16, 8);
var root = new GenerationNode("garden", "Garden", field, new GenerationSeed(42));
root.Tag("Outdoor").Set("Moisture", 0.6f);

var (west, east) = field.SplitX(8);
var path = root.Add("path", "Trail", west);
var grove = root.Add("grove", "Trees", east).Set("Moisture", 0.8f);
int count = grove.Seed.Fork("canopy").Range(4, 12);

var gate = new GenerationPort("Foot", new Vector3(8, 0, 4), Vector3.UnitX, new Vector2(1, 2));
path.Connect(gate, grove, gate with { Normal = -Vector3.UnitX });
bool connected = path.Reachable(link => link.Exit.Clearance.X >= 0.9f).Contains(grove);
\`\`\`

Child IDs must be unique within their parent. A node inherits tags through \`HasTag\`
and resolves the nearest attribute through \`Get\`. The \`Tags\` and \`Attributes\`
collections expose local values. Give each independent choice a stable key so
adding a new draw leaves existing choices unchanged.

## Partition and validate

* \`GenerationArea\` takes the minimum and maximum coordinates on each axis.
  \`SplitX\` and \`SplitY\` take absolute positions. \`Except\` produces disjoint pieces
  around a cutout. Touching edges do not count as overlap.
* \`Query\` returns overlapping descendants. For stacked spaces, query one floor
  at a time or filter by level.
* \`Choose\` picks from an ordered list by integer weight. Return zero to skip
  candidates that conflict with inherited tags.
* \`Solve\` tries independent seeds and validates the fallback too. Generate
  candidates as data and add the accepted one to the hierarchy only once.
* \`Connect\` creates a two-way link between matching ports. Both ends must have
  the same kind, anchor and positive clearance, with opposing unit normals.
  Project rules still need to check that the geometry leaves the passage open.
  Parentage alone never makes a node reachable.

## Generate a skyline

For a row of offices, place a tall building every fourth lot. Give the
adjacent buildings enough height to form a group around each peak.

Use one [SkylineProfile](../src/Radiant.Core/Generation/Skyline.cs) per district. Pass the same frontage seed to every
address along one side of a street. The profile spaces the peaks and gives
their neighbours intermediate heights. Each address can be rebuilt on its own.

\`\`\`csharp
using Radiant.Core.Generation;
using Radiant.Core.Rendering;

var frontage = new GenerationSeed(8316);
var profile = new SkylineProfile(Low: 8, Shoulder: 20, Peak: 40, Spacing: 4);
int address = 2;
int floors = profile.Floors(frontage, address);
var footprint = new GenerationArea(0, 0, 16, 14);
var tower = new TowerTier(footprint, Base: 0, Floors: floors, Rise: 3.5f);
var tiers = tower.Subdivide(frontage.Fork((uint)address), tiers: 3, setback: .12f);
\`\`\`

With this profile one address in every four reaches 30 to 40 floors. Its
immediate neighbours get 14 to 20 floors. The others get 8 to 14. The
frontage seed sets the position of the first peak. Keep that seed fixed
and change \`Peak\` to reshape the tallest towers without moving them.

\`TowerTier.Subdivide\` keeps the total floor count and takes a fraction of
each preceding footprint off its width and depth. For a building with a
walkable base, pass the roof elevation and the number of floors above it.

## Build the rooms behind the windows

Use [CurtainWall](../src/Radiant.Core/Generation/CurtainWall.cs) to build a
tower in local coordinates. Choose one of two ways to fill a tier.

* \`Append\` builds one facade. Supply endpoints in XZ order from left to right
  as seen from outside, plus batches for the frame, dark glazing and two lit
  materials. Adjacent panes with the same material share a face.
* \`AppendRooms\` builds all four sides, floors, ceilings and partitions.
  As the camera moves along the street, you can see the furniture change
  position relative to the window frames.

Continue the skyline example with four [static mesh batches](Systems.md#projected-detail)
for the building and a fifth for ceiling panels. A callback places one panel
per room. All tiers of this building share the same batches.

\`\`\`csharp
var frame = new StaticMeshBatch();
var glazing = new StaticMeshBatch();
var lining = new StaticMeshBatch();
var flooring = new StaticMeshBatch();
var panels = new StaticMeshBatch();
var wall = new CurtainWall(BayWidth: 1.8f, GlassHeight: 2.2f, MullionWidth: .1f);

for (int i = 0; i < tiers.Count; i++)
{
    var tier = tiers[i];
    wall.AppendRooms(tier, frontage.Fork((uint)address).Fork((uint)i),
        depth: 3.5f, slab: .32f, baysPerRoom: 3,
        frame, glazing, lining, flooring, room =>
        {
            var centre = room.At(0, room.Height - .04f, room.Depth / 2);
            panels.AppendTransformed(Mesh.Cube, centre, new(.9f, .08f, .4f));
        });
}
\`\`\`

The origin of each \`TowerRoom\` is on the floor at the centre of its window.
\`At(across, height, inside)\` follows the wall, so the same placement works
on all four sides. Use \`room.Seed\` to vary the furniture independently.
Keep room depth below half the tier’s shorter side. Leave enough space for
both the slab and a sill above the floor.

Call \`BuildCentered(out var pivot)\` on each populated batch. Place its mesh
at that pivot relative to the building and assign its material. Give the
ceiling panels [SurfaceEmission](../src/Radiant.Core/Components/GPU/SurfaceEmission.cs)
to make them glow. Add the roof and terrace finishes separately. See the
[3D mesh guide](3D.md#build-a-3d-entity) to place each batch in a scene.
`,Of=`# Queries

To heal every character, find entities by component. To damage everyone near an explosion, search by position. Radiant adds positioned entities to the spatial index as soon as you create them.

## Query by component

\`Query\` runs your code on every entity that has all the requested components (one, two or three), spread
across worker threads.

Use the [Health component](ECS.md#make-your-own-component) to heal every injured character. Multiply the rate by elapsed seconds so healing stays consistent across frame rates.

\`\`\`csharp
float step = Time.DeltaSeconds;
ECS.Query<Health>((int thread, int entity, ref Health health) =>
    health.Current += health.RegenPerSecond * step);
\`\`\`

> The callback runs on several threads at once. Change the components you receive, and collect anything else in
> per-thread lists indexed by \`thread\`.

## Query by position

Choose the shape that matches the action. An explosion covers a radius, a drag selection covers a box, and a grid lookup needs a single cell.

\`\`\`csharp
ReadOnlySpan<int> hit = ECS.InRadius(new Vector3(blastCenter, 0), 120f);                  // Everything in a blast
ReadOnlySpan<int> picked = ECS.InBox(new Vector3(dragStart, 0), new Vector3(dragEnd, 0)); // A selection box
ReadOnlySpan<int> closest = ECS.Nearest(new Vector3(playerPosition, 0), count: 3);        // Three nearest, closest first
int? cell = ECS.AtExact(32, 64, 0);                                                       // Exact grid cell
\`\`\`

\`Nearest\` accepts an optional \`maxRadius\` to stop searching past a distance. \`AtExact\` matches within 0.01 units.

## Work in 2D

For 2D entities the third coordinate is the draw layer, so query on the layer your entities live on.

Center the search on layer 1, then filter the nearby IDs by tag.

\`\`\`csharp
ReadOnlySpan<int> nearby = ECS.InRadius(new Vector3(playerPosition, 1), 200f);
foreach (int entity in nearby)
    if (ECS.HasTag(entity, "enemy")) Alert(entity);
\`\`\`

## Keep positions current

Spatial queries read the position the index knows about. When you move an entity by editing its transform, call
\`ECS.SetPosition\` so the index follows; the movement systems do this for you.

For a teleport, update the transform and the index in one call.

\`\`\`csharp
ECS.SetPosition(player, new Vector3(spawnPoint, 0)); // Updates Transform and the spatial index together
\`\`\`

## Use results safely

A returned span is valid until the next call that changes the index (creating, moving or destroying entities).
Copy the IDs you need into a list before acting on them if your action moves entities.

## Continue

- [ECS architecture](ECS.md): create entities and components.
- [Systems](Systems.md): where to run queries every frame.
`,kf=`# Render states

Render states control how drawing blends with what's already there, how textures are filtered, and how
triangles are culled and depth-tested. Pick a preset, or describe your own in one line.

## Use the presets

Start with these settings for UI and sprites.

\`\`\`csharp
using Radiant.Core.Graphics;

Renderer.Configure(BlendState.AlphaBlend)
    .Configure(SamplerState.LinearClamp)
    .Configure(DepthStencilState.None)
    .Configure(RasterizerState.CullNone);
\`\`\`

| Want | Use |
| --- | --- |
| Normal transparency | \`BlendState.AlphaBlend\` (expects premultiplied color) |
| Transparency with straight alpha | \`BlendState.NonPremultiplied\` |
| Glows and light | \`BlendState.Additive\` |
| Replace pixels | \`BlendState.Opaque\` |
| Crisp pixel art | \`SamplerState.PointClamp\` |
| Smooth scaling | \`SamplerState.LinearClamp\` |

## Make your own state

States are immutable descriptions, so you can create, keep and share them freely. Nothing needs disposing.

To erase pixels or write just the red channel, change only the blend state.

\`\`\`csharp
var erase = new BlendState
{
    ColorSourceBlend = Blend.Zero,
    ColorDestinationBlend = Blend.InverseSourceAlpha,
    AlphaSourceBlend = Blend.Zero,
    AlphaDestinationBlend = Blend.InverseSourceAlpha
};

var redOnly = BlendState.Opaque with { ColorWriteChannels = ColorWriteChannels.Red };
\`\`\`

The renderer reuses GPU resources for equal descriptions, so define states once (for example as \`static
readonly\` fields) instead of building new variations every frame.

## Premultiplied alpha

\`AlphaBlend\` expects color that is already multiplied by alpha. Textures loaded from content are prepared this
way. When you generate pixels yourself with straight alpha, draw them with \`NonPremultiplied\`.

## Sprite options

\`SpriteSortMode\` controls sprite ordering inside \`BeginDraw\`, and \`SpriteEffects\` flips sprites horizontally or
vertically.
`,Af=`# Renderer

Everything you see goes through \`Renderer\`: batched shapes, sprites and text, full-screen shader passes and
render targets. It's available in every scene and system.

## Draw shapes

Shapes are collected into a batch and drawn together in a single call, so thousands of them stay cheap.

Draw the background at full width and scale the fill to the health remaining.

\`\`\`csharp
Renderer.DrawRect(new Vector2(20, 20), new Vector2(200, 16), Color.Black);
Renderer.DrawRect(new Vector2(22, 22), new Vector2(196 * health, 12), Color.Lime);
Renderer.DrawCircle(new Vector2(240, 28), 8f, Color.Gold);
Renderer.FlushShapes(); // Draws everything batched so far
\`\`\`

\`FlushShapes\` takes an optional target, clear color and technique: \`"Default"\` (smooth edges), \`"Sharp"\` or
\`"Emissive"\`. For entities, you rarely need this: \`Geometry\` draws every shape component automatically.

## Draw sprites and text

Draw the icon first, then center the title using its measured width.

\`\`\`csharp
var title = "Level complete";
var size = Renderer.MeasureString("Inter-Bold", 32f, title);

Renderer.BeginDraw();
Renderer.DrawSprite(Renderer.GetTexture("presets/icons/Checkmark"), new Rectangle(40, 40, 32, 32), Color.White);
Renderer.DrawString("Inter-Bold", 32f, title, new Vector2((Renderer.ScreenWidth - size.X) / 2, 120), Color.White);
Renderer.EndDraw();
\`\`\`

Text renders crisp at any size. \`Inter\` and \`Inter-Bold\` are ready to use; load your own TTF with
\`Renderer.LoadFont("Display", "fonts/Display.ttf")\`. To draw sprites in world coordinates, pass
\`Renderer.WorldTransform\` to \`BeginDraw\`.

## Run a shader pass

Shaders live in \`Assets/shaders\` and are loaded once by name.

Write the blur into a separate target so the shader can keep reading the original.

\`\`\`csharp
Renderer
    .Reset()
    .SetShader("Effects/Blur")
    .Configure(SamplerState.LinearClamp)
    .SetTarget(blurred).Clear(Color.Black)
    .SetParameter("InputTexture", source)
    .SetParameter("BlurRadius", 4f)
    .Draw()
    .Commit();
\`\`\`

Start each pass with \`Reset\` so earlier state can't leak in, and finish it with \`Commit\`.

## Render to a texture

Restore the screen target before drawing the rest of the frame.

\`\`\`csharp
var minimap = Renderer.CreateRenderTarget(256, 256);

Renderer.PushTargets();
Renderer.SetTarget(minimap).Clear(Color.Black);
// ... draw the minimap ...
Renderer.PopTargets();
\`\`\`

Bind up to four targets at once with \`SetTargets\`. For iterative effects, \`PingPong\` alternates two targets and
returns the final one. See [textures and render targets](GraphicsResources.md) for formats and ownership.

To show a texture, \`Blit(texture)\` stretches it over the current target, and
\`Blit(texture, target)\` copies it at its native size into another target.

## Fit the world to the window

World coordinates live in a fixed 3840 × 2160 space (\`Renderer.VirtualSize\`). \`FitWorld\` centers any area in the
window and keeps its proportions when the window is resized.

Once you move the camera, convert the cursor to world coordinates before picking an object.

\`\`\`csharp
Renderer.FitWorld(levelCenter, new Vector2(1600, 900));

Vector2 cursor = Renderer.ScreenToWorld(Controls.Mouse.Position);
\`\`\`

Use \`WorldToScreen\` to place UI over an entity.

## Trade resolution for speed

\`Renderer.RenderScale\` (0.20 to 1) lowers the internal resolution of lighting and effects. Pair it with an
upscaler to keep the image sharp; see [image quality](RenderingPipeline.md).

## Use built-in textures

\`GetSolidTexture(color)\`, \`GetCircleTexture(diameter)\` and \`GetRoundedRectTexture(radius)\` create textures once
and cache them. Register your own procedural shapes with \`RegisterShapeTexture\` and fetch them with
\`GetShapeTexture(name, size)\`.

## Learn more

- [Renderer and window](RendererContracts.md): window control and optional GPU features.
- [Blending and sampling](RenderStates.md): blend, sampler, depth and rasterizer states.
- [Rendering pipelines](Rendering.md): flat, lit and path-traced images, AA and tone mapping.
`,jf=`# Drawing and window controls

Draw through \`IRenderer\` and change the window through \`IWindow\`. These interfaces let the same scene use different runtime backends.

## The renderer

\`Renderer\` (an \`IRenderer\`) draws shapes, sprites, text and shader passes. Most calls return the renderer, so a
pass reads as one chain.

Tint the badge when you draw it so the original texture stays reusable.

\`\`\`csharp
Renderer.Reset()
    .Configure(BlendState.AlphaBlend)
    .DrawTexture(Renderer.GetSolidTexture(Color.White), new Rectangle(16, 16, 120, 32), Color.Coral)
    .Commit();
\`\`\`

Call renderer methods from render callbacks on the main thread. The only exception is
\`DrawShapeParallel\`, made for parallel queries. See the [renderer guide](Renderer.md) for everything it can do.

## The window

\`Renderer.Window\` lets you read and change the window.

Use the window title for a running score and let Escape close the game.

\`\`\`csharp
Renderer.Window.Title = $"My game | {score} points";

if (Controls.WasPressed(Key.Escape)) Renderer.Window.RequestClose();
\`\`\`

\`IsActive\` tells you whether the window has focus, and \`ClientBounds\` gives its position and size in pixels.
\`RequestClose\` shuts the game down cleanly, disposing your scene first.

## Optional features

Some features depend on the GPU and on the optional Vulkan runtime. Ask before using them; each check also tells
you why a feature is missing.

Check compute support before choosing the effect. Keep a fallback for devices without it.

\`\`\`csharp
var support = Renderer.Graphics.Compute.Check(new(256, 256));
if (support.IsSupported && Renderer.Graphics.Availability == Radiant.Core.Capabilities.Availability.Ready)
    kernel = Renderer.CreateComputeShader(spirv, 256, 256);
else
    Console.WriteLine($"Compute unavailable: {support.Reason}; {Renderer.Graphics.Availability}");
\`\`\`

| Check | Feature |
| --- | --- |
| \`Graphics.Compute\` | [Compute shaders](ComputeShaders.md) |
| \`Graphics.PathTracing\` | Hardware ray-traced path tracing |
| \`Graphics.NativeDenoising\` | NRD denoisers |

\`Scene.Graphics\` is available before the renderer: undiscovered features report \`Unknown\`, while initialized
headless scenes report graphics as unsupported. Support remains separate from availability such as
\`Suspended\` or \`DeviceLost\`. Creation checks the current generation and descriptor again before allocating.
`,Mf=`# Rendering pipelines

Rendering pipelines connect the systems that draw geometry, light the scene, process the image and present it on screen. Start with one shape or mesh and inspect each stage as you add it.

A producer can render unlit content, evaluate lighting at runtime or use lighting baked into your assets.
Later stages consume its color image. Effects that use depth, normals or motion also need matching buffers
from the same view.

## Building blocks

| System | What it gives you |
| --- | --- |
| \`ShapeGeometry2D\` | Rectangles, circles and triangles as an image (with rotation, scale and layers) |
| \`MeshGeometry3D\` + \`Geometry3D\` | 3D meshes as an image, plus optional normals and depth |
| \`FlatRenderer\` | The unlit image, as is |
| \`RasterRenderer\` | Directional lighting with an adjustable light color and ambient term |
| \`HRCGI\` | Holographic Radiance Cascades Global Illumination for 2D emissive shapes |
| \`ReSTIRPTGI\` | Path-traced global illumination with diffuse and specular bounces |
| \`Accumulator\` | Averages successive frames of a noisy image, following camera motion when given depth and normals |
| \`Denoiser\` | Cleans up path-traced noise |
| \`LightingReconstructor\` | Combines filtered lighting with full-resolution surface detail and reflections |
| \`ToneMapper\` | Exposure and filmic tone curves |
| \`RasterSampler\` + \`AntiAliaser\` | MSAA, SSAA, FXAA, SMAA and TAA |
| \`Upscaler\` | Image reconstruction with UDR or FSR |
| \`RenderPresenter\` | Draws a result to the screen or into a rectangle |
| \`RenderInspector\` | Lets you browse every buffer with Tab |

Stages connect through \`Input = previous.GetOutput\` and run in order through \`After = [previous]\`. A disabled stage
passes its input straight through, and nothing allocates GPU memory until it's needed.

## Start simple

Start with flat shapes to check placement and draw order.

\`\`\`csharp
var geometry = ECS.AddSystem<ShapeGeometry2D>();
ECS.AddSystem(new RenderPresenter { Input = geometry.GetOutput, After = [geometry] });
\`\`\`

For 3D, draw the meshes before adding lighting.

\`\`\`csharp
var meshes = ECS.AddSystem<MeshGeometry3D>();
var geometry = ECS.AddSystem(new Geometry3D { Source = meshes, After = [meshes] });
var flat = ECS.AddSystem(new FlatRenderer { Input = geometry.GetOutput, After = [geometry] });
ECS.AddSystem(new RenderPresenter { Input = flat.GetOutput, After = [flat] });
\`\`\`

## Add lighting

\`RasterRenderer\` lights each surface sample before antialiasing resolves it, which keeps edges clean.

Replace the flat renderer and presenter from the 3D example with these two stages.

\`\`\`csharp
var raster = ECS.AddSystem(new RasterRenderer { Geometry = geometry, Input = geometry.GetOutput, After = [geometry] });
ECS.AddSystem(new RenderPresenter { Input = raster.GetOutput, After = [raster] });
\`\`\`

For emissive 2D shapes, shadows and colored transmission, see the HRC technique in [Global illumination](HRC.md#holographic-radiance-cascades).

For a complete 3D view, [register \`RenderPipeline3D\`](HRC.md#path-tracing) once during \`SetupECS\`. It creates the mesh and lighting systems and keeps their resources synchronized when the renderer changes.

## Path trace

For a custom chain, supply an \`ITraceGeometry\` adapter to \`ReSTIRPTGI\`. The same tracer works with \`ShapeGeometry2D\` for 2D triangles or \`MeshGeometry3D\` for 3D meshes. This example starts with an existing mesh system and sends the resulting image to a tone mapper.

\`\`\`csharp
var tracer = ECS.AddSystem(new ReSTIRPTGI { Geometry = meshes, After = [meshes] });
var color = ECS.AddSystem(new ToneMapper { Input = tracer.GetOutput, After = [tracer] });
ECS.AddSystem(new RenderPresenter { Input = color.GetOutput, After = [color] });
\`\`\`

- \`ReSTIRPTGI.ResolutionScale\` defaults to 0.5 on each axis of the internal render size. In the ReSTIRPTGI panel,
  **Lighting quality (%)** changes this value for the current view when separate lighting is active.
  Release the slider to resize the tracing buffers once. **Min. lighting height (px)** sets
  \`MinimumLightingHeight\` for lighting and reflections. The SDK's \`RenderPipeline3D\` sets it to 540 pixels. Zero disables
  the minimum and remains the default for a standalone tracer with its own resolution policy.
  Both axes grow together up to the available surface resolution. UDR5 can use the output
  guides even when the internal view is smaller. An explicit view size still limits tracing.
- **Max bounces** sets the path depth. \`RenderPipeline3D\` starts at 3, allowing one indirect diffuse bounce.
  A standalone \`ReSTIRPTGI\` starts at 6. In code, \`tracer.MultiBounce = false\` caps the active depth at 2 while preserving \`MaxBounces\`.
- \`Accumulate\` averages samples while the view is still. It defaults to true on a standalone tracer.
  The managed pipeline sets it to false and uses an \`Accumulator\` that follows camera motion.
- \`LightSampling\` is on by default. The tracer samples [emissive surfaces](3D.md#light-a-room-with-a-textured-screen) directly to reduce noise from small lights.
- Set \`tracer.Channels = TraceChannels.All\` to expose albedo, normals, depth, emission and an individual sample for [denoising](Denoising.md#connect-the-guide-buffers).
- \`LightingReconstructor\` combines denoised lighting with the original surface geometry, color and emission.
  In the Lighting panel, **Reflection quality** defaults to 100% of the internal render size.
  Selecting 50% sets \`HalfResolutionReflections\` to true.
  Lighting and reflection quality scale \`ReSTIRPTGI.RenderSize\` independently.
  Each pass then applies the same minimum height.
  Read \`ReflectionSize\` for the actual target size on the current frame.

With a 3840 × 2160 view and the upscaler off, the defaults trace lighting at 1920 × 1080
and visible reflections at 3840 × 2160. With UDR5 Balanced, lighting runs at 960 × 540
and reflections at the internal resolution of 1920 × 1080. Display interleaving leaves
these dimensions unchanged. With a 960 × 540 output
and UDR5 Balanced, the 480 × 270 internal view uses 960 × 540 for both passes.
At that lighting size the compositor reuses the primary surface guides directly.

### Hardware ray tracing

The path tracer can use Vulkan ray queries on supported GPUs. For a game built from source, build the optional runtime once and enable it when running the project.

\`\`\`sh
python3 eng/build-vulkan-rt.py
dotnet run --project MyGame -c Release -p:RadiantVulkanRT=true
\`\`\`

Set \`tracer.Backend\` to a \`ReSTIRPTGIBackend\` value. **Auto** chooses Vulkan ray queries when available and otherwise traverses the acceleration structure in a GPU shader. **Software** always uses that shader. **Hardware** in the Inspector corresponds to \`ReSTIRPTGIBackend.Vulkan\` and requires ray-query support. Read \`tracer.ActiveBackend\` and \`tracer.BackendStatus\` after initialization to see which path is in use.

## Denoise

\`Denoiser\` cleans path-traced noise before tone mapping, with À-trous, SVGF and NRD backends.
See [Denoising](Denoising.md).

## Tone map and color grade

\`ToneMapper\` turns linear light into a display-ready image with Reinhard, ACES, AgX, Filmic and other operators.
See [Tone mapping](ToneMapping.md).

## Antialias

\`RasterSampler\` (MSAA, SSAA) and \`AntiAliaser\` (FXAA, SMAA, TAA) combine geometry and post anti-aliasing.
See [Anti-aliasing](AntiAliasing.md).

## Show several views

Each \`RenderPresenter\` has its own input, target and destination rectangle, so you can show a 2D map next to a
3D view, or two cameras side by side. Keep the references \`AddSystem\` returns and connect each view's stages to
each other with \`After\`. Floating-point images are dithered by half a step when presented to an 8-bit target, so
smooth, noise-free gradients do not show contour bands; exactly representable colors are unchanged.

## Inspect buffers

Add a \`RenderInspector\` to a view, then press **Tab** or use **F1** to step through every available buffer:
color, normals, depth, path-tracing guides, denoiser history and more. Raw buffers are shown without tone
mapping, exactly as the next stage sees them.
`,Nf=`# Image quality

Look at the picture before changing a quality setting. Grain in a shadow, a stair-stepped roofline and a blown-out window each call for a different fix.

## Choose the stage for the problem

| Image problem | Stage | What to adjust |
| --- | --- | --- |
| Path-traced noise | \`Denoiser\` | Backend, guide buffers and temporal settings |
| Exposure or highlights | \`ToneMapper\` or HRC's \`HRCToneMapper\` | Exposure and tone curve |
| Jagged geometry edges | \`RasterSampler\` and \`AntiAliaser\` | Geometry samples or image-space method |
| Blurry textures at shallow angles | \`Scene.Services.TextureFiltering\` | **General → Anisotropic filtering** |
| Rendering cost at high resolution | \`Upscaler\` | Upscaling algorithm and resolution preset |
| Need to inspect intermediate images | \`RenderInspector\` | Select a registered buffer |

Keep the camera fixed while changing one setting, then move it to check for shimmer or trails.

### Material filtering

Each scene starts at 16x. Set \`Services.TextureFiltering.MaxAnisotropy\` to
1 (off), 2, 4, 8 or 16 to change all views together. The Inspector edits
the same value. Changes last for the scene session. The selected number
is the maximum ratio for an oblique pixel. A front-facing surface needs
only a single sample along that axis.

For custom material passes use \`Services.TextureFiltering.Wrap\` for tiled maps
or \`Services.TextureFiltering.Clamp\` for bounded maps. Supply texture gradients
to the sampler. Packed terrain and mesh atlases filter within each tile.
Depth, coverage, object IDs and other data buffers keep their exact reads.

## Order the pipeline

For a path-traced image, denoise before tone mapping. For raster rendering, shade geometry before resolving its samples. A typical pipeline follows this order.

\`lighting → denoising (if needed) → tone mapping → antialiasing → upscaling → presentation\`

UI and gizmos are drawn afterwards at display resolution. Wire \`Input\` to the preceding stage's \`GetOutput\`, and use \`After\` to express execution order. See [Rendering pipelines](Rendering.md) for complete producer and stage examples.

## Balance resolution and detail

Choose which part of the image needs more detail.

- **Lighting quality (%)** scales each dimension of the path-traced lighting buffer. In 2D, HRC's **Quality** controls probe spacing.
- **Antialiasing** changes how edges are sampled or filtered.
- **Upscaler quality** changes input resolution before reconstruction.

For example, UDR5 Balanced renders a 3840 × 2160 view internally at 1920 × 1080. With the managed ReSTIRPTGI lighting scale of 50%, the tracer samples diffuse lighting at 960 × 540. Raising **Lighting quality** to 100% gives 1920 × 1080 lighting while retaining the same upscaling preset.

For closer control of silhouettes, try **Native** and compare [anti-aliasing](AntiAliasing.md) modes. For noisy shadows, compare [denoising](Denoising.md) modes or increase the samples per pixel. See [Upscaling](UDR4.md) for UDR and FSR requirements.

## Inspect the result

Add \`Inspector\` and the relevant settings systems to expose controls under **F1 → View**. \`AntiAliaserSettings.Upscaler\` connects the selected \`Upscaler\` stage to the **Image quality** window.

Compare the same camera view at native resolution and at the intended render scale. Check silhouettes, fine detail, moving objects and changes in light. Use \`RenderInspector\` to distinguish a problem in lighting from one introduced by a later image stage.

## Continue

- [Global illumination](HRC.md) covers 2D radiance cascades, raster lighting and path tracing.
- [Subsurface scattering](TreeLighting.md) explains how light spreads in skin and passes through thin materials.
- [Denoising](Denoising.md) covers denoiser setup and guide buffers.
- [Inspector](Inspector.md) covers controls and diagnostic overlays.
`,Pf=`# Runtime

\`GameClient\` opens the window, runs the game loop and cleans up when the player quits. The same scenes also run
without a window for tests, tools and servers.

## Open a window

If you host the game yourself, put the window settings in \`Program.cs\` and replace \`MyScene\` with your scene class.

\`\`\`csharp
using Radiant.Core.Runtime;

new GameClient().Run(new MyScene(), new WindowOptions
{
    Title = "My game",
    Width = 1280,
    Height = 720,
    Maximized = false
});
\`\`\`

The world keeps the same coordinates whatever size the window has, so resizing never moves your content.

## Play a sound

Use \`Services.Audio\` in a scene or \`Scene.Services.Audio\` in a system. Create
a sound once, then call \`Play()\` each time it should start from the beginning.
For example, given signed 16-bit mono PCM samples recorded at 24 kHz, start
a loop in \`SetupScene\`.

\`\`\`csharp
var loop = Services.Audio.CreateSound(samples, 24000);
if (loop != null)
{
    loop.Volume = 0.4f;
    loop.Play(loop: true);
}
\`\`\`

The desktop backend accepts sample rates from 8,000 to 48,000 Hz. Check
\`Services.Audio.IsSupported\` before generating samples. Headless sessions
skip playback and \`CreateSound\` returns null when no output is available.

Use \`Services.Audio.CreateStereoSound(samples, 24000)\` for stereo. Supply
signed 16-bit PCM in left/right pairs. The sample rate applies to each
channel. Hosts that only support mono average the two channels.

Use \`Stop()\` for one sound or \`Services.Audio.StopAll()\` for all sounds.
Playback pauses with the simulation, gameplay pause or loss of focus.
Set \`Services.Audio.Paused\` to hold playback independently. Restart stops
sounds and unloading the scene releases them.

## Run without a window

\`HeadlessBackend\` runs a fixed number of updates with an exact time step and no graphics device. It's perfect
for deterministic tests and simulations.

Run 64 updates at 1/64 second each to simulate exactly one second.

\`\`\`csharp
new GameClient(new HeadlessBackend(64, TimeSpan.FromSeconds(1.0 / 64)))
    .Run(new MySimulationScene());
\`\`\`

In headless runs \`Renderer\` is null and render callbacks never run, so keep simulation logic in systems that
don't draw.

## Use time correctly

Every scene and system has \`Time\`:

| Property | Meaning |
| --- | --- |
| \`Time.DeltaSeconds\` | Seconds to advance in this callback |
| \`Time.Total\` | Time since the game started |
| \`Time.IsFixedStep\` | True inside \`FixedUpdate\` |

\`FixedUpdate\` always receives exactly 1/64 of a second, which keeps physics stable. \`Update\` receives the real
frame time. After a long stall the loop catches up at most eight fixed steps per frame, so the game slows down
briefly instead of freezing.

Multiply speed by elapsed seconds to get the distance for this update.

\`\`\`csharp
public override void FixedUpdate()
{
    position += velocity * Time.DeltaSeconds;
}
\`\`\`

## Control the frame rate

Rendering targets 144 frames per second by default. Set the cap to 60 frames per second, or pass 0 to remove it.

\`\`\`csharp
Renderer.GameLoop.SetTargetFps(60);
\`\`\`

Lit 2D scenes also offer an **FPS Limit** dropdown in their pipeline window.

## Write your own host

To run Radiant on another platform, implement \`IRuntimeBackend.CreateHost(gameLoop, options)\` and return an
\`IRuntimeHost\`. Your host:

1. Initializes the platform and calls \`gameLoop.Initialize(host)\` once.
2. Calls \`gameLoop.Update()\` every tick, and \`gameLoop.Render()\` while a frame is active on the same thread.
3. Provides a renderer in \`PrepareScene\`, presents in \`BeginFrame\` / \`EndFrame\`, and releases scene resources in
   \`ReleaseScene\`, which must tolerate a scene that only partly started.

\`GameClient\` creates a fresh loop and host for each run and disposes both, even if the game throws.
`,Ff=`# Scenes

Think of a [\`Scene\`](../src/Radiant.Core/Scene.cs) as one screen of your game. A menu might handle clicks and draw text. A level might also need movement, collision and lighting.

## Build a scene in code

Use \`SetupECS\` to register systems. Radiant initializes them before it calls \`SetupScene\`, where you can create entities. Override either hook on its own if that’s all you need.

This scene moves a player to the right at 80 units per second. Press P to pause movement and again to resume.

\`\`\`csharp
using System.Numerics;
using Radiant.Core;
using Radiant.Core.Components;
using Radiant.Core.Input;
using Radiant.Core.Math;
using Radiant.Core.Systems;

public class Arena : Scene
{
    public override void SetupECS()
    {
        ECS.AddSystem<Movement2DSystem>();
        var shapes = ECS.AddSystem<ShapeGeometry2D>();
        ECS.AddSystem(new RenderPresenter
        {
            Input = shapes.GetOutput, After = [shapes]
        });
    }

    public override void SetupScene()
    {
        int player = ECS.CreateEntity(new Vector2(100, 300));
        ECS.AddComponent<Movement2D>(player).Speed = new Vector2(80, 0);
        ECS.AddComponent<Circle2D>(player) = new Circle2D(24f);
        ECS.AddComponent<Material>(player).Albedo = Color.White;
    }

    public override void Update()
    {
        if (Controls.WasPressed(Key.P)) ECS.GameplayPaused = !ECS.GameplayPaused;
    }
}
\`\`\`

If the circle moves off screen, try a negative X speed and a starting position farther to the right. The movement system updates position every fixed step. The shape and presenter systems draw the result.

A scene's own \`Update\`, \`FixedUpdate\`, \`Render\` and \`LateRender\` run just before the systems' callbacks of the
same name, which makes them the place for scene-wide logic.

## Design a scene statically

Content that does not change at runtime can be declared up front and spawned in one call. Factories such as
[\`LightFactory\`](../src/Radiant.Core/Extensions/LightFactory.cs) and the tileset and world
generators build whole layouts from data.

Keep the lamp positions and colors together so you can rearrange the room without changing how you spawn each light.

\`\`\`csharp
static readonly (Vector2 Position, Color Color)[] Lamps =
[
    (new Vector2(300, 200), new Color(255, 180, 100)),
    (new Vector2(900, 200), new Color(100, 180, 255)),
    (new Vector2(600, 600), new Color(180, 255, 120)),
];

public override void SetupScene()
{
    foreach (var (position, color) in Lamps)
        LightFactory.CreateLight(ECS, position, 60f, color, color);
}
\`\`\`

## Restart without rebuilding the scene

If the same entities stay in the scene throughout play, call \`CaptureRestartState\` once at
the end of setup. List the component types that should return to their starting values.
For the arena above, add this line after creating the player.

\`\`\`csharp
CaptureRestartState(null, typeof(Transform2D), typeof(Movement2D));
\`\`\`

In the Player, **F6** restores those values, spatial positions, camera tracking and
simulation clocks while keeping the scene, Inspector and uploaded assets alive. The
Player pauses at the starting pose. A custom host can call \`GameLoop.TryRestartScene()\`
between frames on the owner thread. It preserves the host's pause mode.

Components are copied by value. Objects referenced by a component remain shared.
Override \`System.CaptureRestartState()\` to return a repeatable action that resets a
system's private state. The actions run in system order after components are restored.
Pass an action as the first argument to the scene's \`CaptureRestartState\` to reset
scene fields last. Settings outside this reset, such as the current renderer, stay in effect.

When the entity layout changes or the scene has no saved state, \`TryRestartScene()\`
returns false. The Player then recreates the scene with the loaded code and assets,
using staged setup for \`IProgressiveScene\`. Use **F7** to build saved changes instead.

## Run a scene

In a standalone C# host, pass an instance of the scene to \`Run\`.

\`\`\`csharp
new GameClient().Run(new Arena(), new WindowOptions { Title = "Arena", Width = 1280, Height = 720 });
\`\`\`

\`Run\` returns when the player closes the window, after disposing the scene. See [Runtime](RuntimeBackends.md)
for headless execution and scene transitions.

## 2D and 3D

The same scene type hosts both. Create entities with a \`Vector2\` for 2D (a \`Transform2D\` with a draw layer)
or a \`Vector3\` for 3D (a \`Transform3D\`). Register \`Geometry\` and \`HRCGI\` for
[2D lighting](HRC.md#holographic-radiance-cascades). For [3D scenes](3D.md),
\`RenderPipeline3D.Register(ECS)\` supplies the mesh view and the choice of Wireframe, Raster or ReSTIRPTGI.

## Continue

- [ECS architecture](ECS.md): entities, components and queries.
- [Systems](Systems.md): behavior that runs every frame.
- [Rendering pipelines](Rendering.md): compose the image a scene shows.
`,If=`# Game startup

When you call \`GameClient.Run\` on desktop, a splash screen appears while Radiant prepares the renderer, initializes the scene and sets up its systems and content. Press Escape to cancel startup.

The progress bar advances when a stage finishes. A long pause at one point can mean a single stage is doing expensive GPU work on the window thread. The bar measures completed stages, so halfway across doesn’t predict how much time remains.

## Report scene progress

Scene loading displays **Loading scene…** or **Cargando escena…** and a progress bar.
The desktop Player follows the launcher language. The system setting uses the current UI
culture, with English as the fallback. Use \`LoadingProgress.ForScene(fraction)\` to present the
same status in a custom host.

During a project launch, \`IProgressiveScene.SetupSceneSteps()\` can yield a
\`LoadingProgress\` after each block of work. Supply a short diagnostic message and a fraction
from 0 to 1, or omit the fraction for an indeterminate bar. The session sends only the
localized label and fraction to progress observers. Look in **Debugger** under **Scene** for
step descriptions and **Project** for build and asset preparation details. Consecutive
fractions with the same step description produce one log entry.

With a progress observer, \`SceneSessionManager.LoadAsync\` advances one step per owner update.
The new scene stays private until the iterator finishes and the request is still current.
Cancellation, replacement or failure releases the unfinished scene. Without an observer
the session calls \`SetupScene()\`, so both paths should construct the same content.

## Set the game window size

The splash uses a borderless 768 × 512 window. When the scene is ready, the same window takes on the size, decorations and resize settings you requested.

\`\`\`csharp
new GameClient().Run(new MyScene(), new WindowOptions
{
    Title = "My game",
    Width = 1280,
    Height = 720
});
\`\`\`

## Prepare files before the scene loads

Supply \`PrepareApplication\` to do asynchronous application preparation before any scene
resources are created. The loader stays responsive while that callback runs on a worker.
Use the supplied token to cancel I/O when the window closes. Progress reports are thread-safe
and do not require a UI synchronization context. A null completion produces an animated
indeterminate bar; a finite value between 0 and 1 shows actual completion for that operation.

\`\`\`csharp
new GameClient().Run(new MyScene(), new WindowOptions
{
    PrepareApplication = async (progress, cancellationToken) =>
    {
        progress.Report(new LoadingProgress("Checking for updates..."));
        // Application-owned service, not a built-in Radiant API:
        await updateService.CheckAsync(cancellationToken);
        progress.Report(new LoadingProgress("Update check complete", 1));
    }
});
\`\`\`

Your callback owns the update check. Its explicit application status appears during preparation.
Reporting progress alone won’t download or install anything. Keep graphics, scene and ECS work on the game thread.

Uncaught callback or scene-loading exceptions stop startup, are written to the engine log, and leave
a localized failure message with the Escape action on screen. Inspect \`MonoGameWindow.StartupError\` for the
exception. A hidden loader throws instead. Closing or Escape requests cancellation; callbacks
must honor it. Late progress reports after preparation ends are ignored.

## Custom windows and tests

\`MonoGameWindow.IsLoading\` stays true until startup completes (including a failed startup), and
\`MonoGameWindow.LoadingProgress\` exposes the current message and fraction. When overriding \`Update\`
or \`Draw\`, call the base implementation and return while \`IsLoading\` before accessing scene
resources. Timing is reset at handoff, so loading time does not become a simulation delta.

Set \`ShowLoader = false\` for frame-sensitive fixtures or hosts that supply their own UI. This
skips the visual stages and loads the scene synchronously once preparation finishes; it does
not skip the preparation callback. \`HeadlessBackend\` does not use the desktop loader or callback.

\`\`\`sh
dotnet run --project tests/Radiant.Tests -c Release
dotnet run --project tests/Radiant.Scenes -c Release -- --startup-regression
\`\`\`

The Vulkan regression covers live progress pixels, resizing, scene handoff, async preparation
failure, cancellation on close, and the hidden-loader path. It saves a real renderer capture
to \`artifacts/startup/loader.png\`.

## Artwork source

The approved design is \`Assets/branding/radiant-splash.png\` (1536×1024), created with the
built-in image generator. Its exact generation prompt and reference names are preserved in
\`Assets/branding/radiant-splash.prompt.txt\`. The rendering source region ends at y=870;
keep the logo and tagline above that line when revising the artwork. Status text starts at
(60, 900), and the progress track occupies (60, 944, 1416, 14) in design coordinates.

## About Radiant

**Help → About Radiant** (or \`Scene.Services.Inspector.ShowAbout()\`) opens the same artwork as a centered
modal panel over the running engine. It has no title bar; a small X floats inside the upper
right corner and takes its normal, hover and text colors from the active inspector theme.
The footer displays the engine assembly version instead of fictitious loading progress.
Click X or press Escape to dismiss it. Scene updates pause while the panel is open, and
closing resets frame timing so the pause is not fed into simulation. Escape closes only the
panel; release and press it again to exit the application. The panel follows window resizing.
`,Lf=`# System control

Pause gameplay without stopping the UI, hide infrastructure from the inspector, and switch between alternative
systems at runtime.

## Pause gameplay or animation

Two independent pause flags let menus and cutscenes stop exactly what they should.

A pause menu can freeze gameplay and animation independently. Set both flags to freeze both groups.

\`\`\`csharp
ECS.GameplayPaused = true;   // Stops systems marked [Pausable]
ECS.AnimationPaused = true;  // Stops systems marked [Pausable(PauseGroup.Animation)]
\`\`\`

Mark the systems that should obey each flag:

\`\`\`csharp
[Pausable]                            // Follows ECS.GameplayPaused
public class EnemyAI : System { }

[Pausable(PauseGroup.Animation)]      // Follows ECS.AnimationPaused
public class SpriteAnimator : System { }
\`\`\`

Systems without the attribute always run.

## Enable and disable

\`Enabled = false\` skips a system's callbacks until you turn it back on.

Press G once to hide the overlay and again to restore it.

\`\`\`csharp
var gizmos = ECS.GetSystem<GizmosRenderer>();
if (Controls.WasPressed(Key.G)) gizmos.Enabled = !gizmos.Enabled;
\`\`\`

## Tag and protect

- \`[SystemTag("AI", "Gameplay")]\` adds categories the System Inspector shows and filters by.
- \`[CoreSystem]\` hides infrastructure from the System Inspector so nobody switches it off by accident.

## Switch between alternatives

A [\`SystemGroup\`](../src/Radiant.Core/SystemGroup.cs) runs at most one of its systems at a time and
handles setup and cleanup when you switch.

Register the alternatives during setup. Handle F11 during the update so each press advances one step.

\`\`\`csharp
var upscaling = new SystemGroup("Upscaling",
    ("Bilinear", ECS.AddSystem<BilinearUpscaler>()),
    ("UDR5", ECS.AddSystem<UDR5>(enabled: false)));
ECS.RegisterSystemGroup(upscaling);

if (Controls.WasPressed(Key.F11)) upscaling.Toggle(); // Bilinear → UDR5 → off → Bilinear
\`\`\`

\`ActiveName\` and \`Active\` report the current choice, \`DisableActive()\` turns everything in the group off, and
\`ForEach\` visits every member. The group name appears next to its systems in the System Inspector.

## Continue

- [Dependency resolution](DependencyResolution.md): how switched systems are ordered.
- [Inspector](Inspector.md): the System Inspector window.
`,Rf=`# Systems

A [system](../src/Radiant.Core/System.cs) runs shared behavior for the entities in a scene. It can query components, update a simulation or draw the result. Register systems in \`SetupECS\` and create the entities they use in \`SetupScene\`.

## Write a system

For example, a single system can rotate every rectangle at the same speed. Use a fixed update for a steady rotation and mark the system as pausable so the rectangles stop when the game pauses.

\`\`\`csharp
[Pausable]
public class Spinner : System
{
    public float Speed = 2f;

    public override void FixedUpdate()
    {
        float step = Speed * Time.DeltaSeconds;
        Scene.ECS.Query<Transform2D, Rectangle2D>((int thread, int entity, ref Transform2D transform, ref Rectangle2D rectangle) =>
            transform.Rotation += step);
    }
}
\`\`\`

Register it in your scene with \`ECS.AddSystem<Spinner>()\`.

## Reuse a system collection

Register the common debugging tools once in \`SetupECS\`:

\`\`\`csharp
ECS.AddSystemCollection(SystemCollections.Debugging);
\`\`\`

Import \`Radiant.Core.Extensions\` for the built-in collection and \`Radiant.Core.ECS\` for collection contracts. It adds \`Inspector\`, \`PerformanceMonitor\`
and \`GizmosRenderer\`, reusing any instances already registered. Inspector includes entity, component and
system editing, logs and shared camera controls. It opens in Panels mode with Show All enabled.
The Camera panel discovers entity cameras in 2D/3D, fitted 2D views and renderer-owned tile viewports.
Navigation starts enabled. Use WASD and drag in the preview to [navigate the selected camera](CameraControls.md).
The wheel zooms the view. Scrolling over a panel stays in the panel.

Collections contain registration recipes, never shared system instances. Calling the same collection twice
on one ECS applies it once; each scene receives its own systems. Define your own recipe with:

\`\`\`csharp
public static readonly SystemCollection Movement = new("Movement", ecs =>
{
    ecs.AddSystem<Spinner>();
});
\`\`\`

Register collections before ECS initialization. To customize the debug workspace, configure its Inspector
in \`SetupECS\` after registering the collection:

\`\`\`csharp
var inspector = ECS.GetSystem<Inspector>();
inspector.StartupWorkspaceMode = WorkspaceMode.Windows; // Default: Panels
inspector.ShowAllOnStartup = false;                     // Default: true
inspector.Visible = false;                             // Default: true; F1 toggles it
\`\`\`

## Compose an outdoor scene

Register only the systems a scene uses. This example combines a managed 3D view, a calendar,
weather and a spatial wind field in \`SetupECS\`. The Inspector is optional.

\`\`\`csharp
var view = RenderPipeline3D.Register(ECS);
view.SelectRenderer(1); // Raster
ECS.AddSystemCollection(SystemCollections.Outdoors);
ECS.GetSystem<FlowSystem>().Ambient = new(1, 0, 0);
ECS.GetSystem<DaylightSystem>().Clock.MinuteOfDay = 9 * 60;
\`\`\`

### Rendering and view size

\`RenderPipeline3D.Register\` creates one view before ECS initialization. It reuses a registered
\`RasterSampler\` and \`VolumeWorld3D\`. Call it before adding a mesh view. Repeated calls return
the same pipeline. Use \`RendererNames\` and \`SelectRenderer\` to request a switch. The last
request wins at a frame boundary. Use \`view.SelectRenderer(RenderPipeline3D.Wireframe)\`
to inspect mesh edges without lighting or post-processing. For progressive loading call \`Start(index)\` after ECS
initialization and yield between calls to \`PrepareRenderer(out progress)\` until it returns true.
Each view can set \`Upscaler.Quality\` independently. See [Upscaling](UDR4.md).

With a docked Inspector, the managed view uses the game viewport's pixel dimensions
before applying the chosen render scale. Hiding the Inspector or using floating
windows restores the full view. An explicit \`MeshGeometry3D.Resolution\` keeps its
configured dimensions. A scene overlay drawn before the Inspector still sees the
composited world, including the presenter's background.

The pipeline tracks texture uploads and render writes separately. A repeated GI
sample can reuse prepared lighting while the sun moves. Full composition also
requires unchanged lighting, guides, reflections and camera. Water checks wave
phase, active wakes and sampled flow. Volumes finish their temporal sequence before reusing a
stationary result. A stationary camera alone does not pause the scene.

In managed UDR5 views with vegetation, hair or distant terrain, the lighting
pass can select a regular subset of the display pixels. Each sample keeps
the colour, normal, depth and emission of a single hit. The lighting rays,
history lookup and reconstruction filter follow the same pixel centres,
including the offset of each interleaved phase. Explicit view sizes and
incompatible scales keep separate passes.

### Geometry and ray tracing

ReSTIRPTGI uses one trace scene per mesh view. Returning to Wireframe or Raster
releases the trace scene. In static worlds with
\`MeshRefreshInterval\` above one, the hierarchy can reference the original
indexed meshes and their transforms directly. The scene texture and the
progressive Vulkan upload use reusable batches. Additional baked emission
maps still require triangle extraction.

With Vulkan ray queries, a repeated rigid mesh can share one bottom-level
acceleration structure (BLAS) per compatible material and resident detail level.
The top-level structure (TLAS) holds transforms and references to those levels.
Each placement has its own tint. Moving a placement or changing levels updates
the TLAS while the triangle records and light tables stay resident. Emissive
surfaces keep world-space areas and sampling weights. The packed path remains
available for software, older runtimes, skinned scenes, incompatible emission
maps and layouts that exceed the allocation limits or save no triangles.

\`MeshGeometry3D\` reads the transforms of entities with \`CharacterController3D\`
and their \`SelectionOwner3D\` parts every frame, even between mesh scans. The
indexed trace scene groups their non-emissive surfaces and the skinned surfaces
of [relaxed humanoids](Humanoid.md#walking-and-running). Walking, turning and
settling back to rest refit that subtree and reuse the static geometry, materials
and light tables. Raster, picking and shadows follow the same joint pose.

After editing an entity, call \`MeshGeometry3D.RefreshMesh(entity)\` for an
immediate update or let the scheduled mesh scan discover the change. A rigid
placement that starts moving joins the per-frame transform updates. Tint and
untextured \`HitOnly\` radiance edits update the placement material directly.
On Vulkan devices with visibility masks, adding or removing compatible copies
reuses resident models and available placement slots across ECS row changes.
New geometry, exhausted slots, changes to baked surfaces or the sampled light
distribution can still require a new layout.

## Weather, wind and local currents

\`SystemCollections.Outdoors\` registers \`DaylightSystem\`, \`WeatherSystem\`, \`FlowSystem\` and their
settings panels. It uses the scene's existing daylight clock when present. Keep the calendar
and the flow clock separate. A shorter day changes the sun and cloud travel without speeding
up character animation or particle physics.

For local currents alone, register \`FlowSystem\` directly. In \`SetupScene\` create a source
with a centre, rotation and full dimensions in metres.

\`\`\`csharp
int fan = ECS.CreateEntity(new Vector3(0, 1, 0));
ECS.GetComponent<Transform3D>(fan).Scale = new(4, 2, 2);
ECS.AddComponent<FlowSource3D>(fan) = new()
{
    Shape = VolumeShape.Box, Velocity = new(0, 0, 2), Feather = 0.5f
};
var flow = ECS.GetSystem<FlowSystem>();
flow.RefreshSources(); // Only needed to sample immediately during setup.
Vector3 velocity = flow.Sample(new Vector3(0, 1, 0));
\`\`\`

\`Sample(position, seconds)\` evaluates the current source layout at an explicit simulation time.
The result is world velocity in metres per second. Weather varies only the ambient term.
Sources add their velocities in entity order. The field refreshes before fixed and frame
consumers. Declare \`[RunAfter(typeof(FlowSystem))]\` on a custom consumer.

For moving particles, register \`FlowDragSystem\` and \`Movement3DSystem\` and add \`FlowDrag3D\`
to an entity with \`Transform3D\` and \`Movement3D\`. Response is in inverse seconds. Zero leaves
velocity unchanged. [Characters](Humanoid.md) and \`VegetationSystem\` have their own response.

## Vegetation

Supply a \`GroundCover\` and an atlas to \`PlantGrass\`, or use \`PlantForest\` with seeded sites and
canopies. Keep the returned entity references to edit individual trees across detail changes.
The scene owns the atlas. The system retires its batches and controls on disposal.

### Editable trees

Use [species traits](TreeSpecies.md) to define the branching pattern and leaf
shape. Supply the resulting canopies to \`VegetationSystem.PlantForest\`.
The Inspector's **Tree** panel uses that planting's canopy list. The same
operations work in scenes without the Inspector.

\`\`\`csharp
var forest = ECS.GetSystem<VegetationSystem>();
var tree = forest.PlantForest(sites, canopies)[0];
forest.SetTree(tree, heightScale: 1.1f, rotation: 15, flexibility: 0.8f);
forest.SetTreeWidth(tree, 1.15f);
var appearance = ECS.GetComponent<Tree3D>(tree).Appearance;
forest.SetTreeAppearance(tree, appearance with { Leaves = new Color(85,105,34), Transmission = 0.5f });
\`\`\`

\`SetTreeSpecies(tree, index)\` selects another canopy from that planting and
restores its base colours and light transmission. \`ResetTree(tree)\` also
restores the original species, size, orientation and wind response.
The width multiplier scales both horizontal axes and the projected shadow.
Read \`Tree3D.CrownRadius\` in \`ActiveForestChanged\` for the canopy footprint.
For individually fitted roots, pass all mesh entities and the subset of leaf
entities to \`RegisterSpecimen\`. These trees retain their footprint and permit
height and material edits.

For [leaf scattering](TreeLighting.md#backlit-leaves) and bark relief, use
\`TextureStream.UploadTintable\` to load a linear RGBA8 material into the mesh
atlas. Reserve the region specified in its API and pass the returned vector
unchanged as the albedo region. Raster and traced surfaces blend filtered
levels as the projected texel footprint changes.

## Projected detail

\`MeshGeometry3D.PixelError\` controls geometric detail at the output resolution.
The default is one pixel. Perspective views account for depth, zoom and instance
scale. Orthographic views follow the projection scale. The Inspector exposes the
same value under **Geometry error (px)** when the view has a geometry source.

Attach the same \`Mesh\` to multiple entities. The SDK handles projection, culling,
cut reuse and batching by compatible material. \`ViewDetail.Feature\` expresses a
world feature in units of the pixel budget. Tree and grass generators use
\`ViewDetail.Refinement\` for continuous transitions. A custom system can use
the same projection or implement \`IMeshLevels\` and supply it via \`Mesh3D.Levels\`.
Return the same immutable mesh for every instance that selects the same cut.

For dense or heavily instanced static meshes the view prepares shared levels once per source. It
groups connected vertices inside progressively larger cells, locks coincident
seams and measures each level against the original positions. Wireframe and Raster
draw the view selection through \`Geometry3D\`. Shared Vulkan instances select
levels with the same projected tolerance. Off-camera casters use radial
distance so they remain available for shadows and reflections. Managed
ReSTIRPTGI can trace primary rays directly. When the expanded scene requires
reduced meshes, it uses Raster's adaptive selection for primary visibility
and traces lighting from those hits.
\`MeshGeometry3D.VisibleTriangleCount(entity)\` reports the active path's selection
after frustum culling. \`StaticMeshBatch\` and \`StaticMeshBatches\`
let procedural generators combine compatible parts before placing them.

For other indexed static geometry, \`AdaptiveMesh\` recursively bisects regions along
their longest axis. Interior edge contractions preserve shared borders, UV seams
and sharp folds. Each region refines until its projected displacement fits the
tolerance or it reaches the original triangles. As the camera moves, vertices
slide along the contracted edges in 16 steps per round. Normals and texture
coordinates follow the same interpolation. Reversing the camera retraces the
same steps.

The renderer prepares patches incrementally, shares identical cuts across
instances and retires unused uploads. When the build or residency budget runs
out, it can reuse a nearby step for the same regions within the pixel tolerance.
Otherwise it uses the source. Meshes that are still preparing, posed, emissive,
procedural, irreducible or marked \`Mesh3D.PreserveDetail\` keep their original
geometry. Raster picking follows the visible cut. Collision and terrain edits use the source.

Secondary rays use the original geometry while it fits the trace budget. For
larger scenes the SDK chooses shared levels at static scene preparation,
prioritizing surfaces near the eye and initial target. The budget is a soft
target because posed, emissive and explicitly preserved surfaces retain their
geometry. The acceleration structure keeps these cuts during camera motion,
so reflections away from the initial focus can show less detail. When the
camera and acceleration structure use different prepared cuts, the renderer
uses their recorded displacement to offset outgoing rays. This prevents
a receiver inside the finer surface from shadowing itself.

Raster preparation, drawing and picking share one selection for the view.
The view groups extracted world bounds by ECS spatial cell. A mesh that extends
into the camera view stays eligible even when its pivot lies outside it.
Reflection receivers use the same visibility selection. Offscreen geometry
remains available to shadow rays and reflections.
An upload stays resident while any visible instance needs it. Moving the
camera or changing \`PreserveDetail\` leaves the static trace hierarchy intact.

The terrain window follows the camera's visible range with a guard band for
travel. Before a finer grid recedes, its vertices move onto the coarser surface.
Normals and ground cover follow the same transition. Painted materials and
surface finishes blend between texture levels. Removing the camera retires
the window and visible uploads.

Custom renderers can keep an \`AdaptiveMesh\` per source and call
\`Select(world, camera, outputSize, pixelError)\` on the owning thread. Zero
tolerance requests the source. The first standalone selection builds the
hierarchy synchronously.

### Grass and ground cover

\`PlantGrass\` uses \`GrassField.Adaptive\`. In perspective views, distance from the
eye to each root controls how many shoots unfold. Turning in place preserves
the density rings. In orthographic views, zoom controls density uniformly.
At the balanced setting, the renderer starts preparing roots 104 metres from
the eye. Grass tapers out at 96 metres. Backends with instancing prepare a
shared fan of leaves in every direction and submit only visible patches.
Distant shoots that project to a few pixels share a crown rooted at an
actual grass site. Lawns, wild grass and vertically separated beds stay
distinct. As the footprint grows, the renderer restores individual fans
and then curved leaves at the same seeded roots. Each upgrade begins
while the previous level still has spare roots to unfold. The two cuts
use complementary coverage, staggered by root across the patch. Nearby
plants arrive faster than distant ones. The GPU skips batches that are
still fully folded. Each plant grows from its base. All parts
share the same radial weight, including flowers and seed heads.
Low outer leaves spread across the gaps between crowns. Once those leaves
occupy less than a pixel, the ground material carries their relief and shade.
Blade curvature controls how many segments follow the arch. Only blades
wide enough to show a fold need a central vein. Static grass clumps supplied
to \`SetPlants\` share mesh levels and replace the upright grass at their roots
as they grow.

Use \`VegetationSettings.Density\` to change the number of roots and
\`VegetationSettings.Detail\` to set the streaming radius. The Inspector edits
the same settings. \`GroundCover.ScatterAdaptive\` and \`BuildAdaptive\` accept a
continuous value from zero to one for offline use. For painted terrain, use
\`new GroundCover(seed) { Paint = meshes.Terrain.Paint }\`. One sample per root
supplies both coverage and sand content. An optional \`coverage\` callback can
further thin the painted surface. On grassy hillsides, the steeper faces limit the density
allowed by the material mix. Shoots thin out on soil and sandy margins and
stop on exposed rock, open sand, cliffs and snow. Without a coverage map
or streamed biome, the supporting triangle alone determines slope suitability.
Mown gardens blend into the surrounding meadow.
Paved exclusions and tree boundaries remain exact.
The base grass material combines the scanned normals with slopes from its
filtered height map. Green blades share the grass layer's tint, average
texture brightness and local colour variation. As the blades shrink on
screen, their colour approaches that of the grass texture. Both shift towards
\`TerrainPaint.DryGrassTint\` as the sand weight rises. Without a terrain atlas,
\`VegetationSettings.GrassTint\` sets the blade colour. Set \`PetalTint\` to choose
one flower colour or leave it null for a stable mix of wildflowers.

### Streamed vegetation and terrain objects

Use \`FoliageLayer.FromView\` with
\`VegetationSystem.GatherView\` to refine forest stands with the same projection,
while retaining tree selection and [directional shadows](3D.md#shadows-from-streamed-objects).
Offscreen stands outside shadow range release their generated batches. Nearby collision geometry
keeps the shared tree available until the camera leaves its range. On backends
with immutable mesh uploads, adaptive grass drops its CPU vertex and index
arrays after upload and regenerates patches from their world coordinates.

Assign a scene's stationary surface details to \`FoliageLayer.Scatter\`. A
\`TerrainScatter\` calls the placement function for nearby world tiles. Generate
sites from world coordinates in each half-open tile so that returning to a
place restores the same objects. \`TerrainScatter.TryFit\` aligns a mesh whose
origin is at the centre of its base with the ground under its footprint.
Return \`float.NaN\` for unsuitable ground. \`TerrainClipmap.GroundAt\` supplies
the rendered height and biome beyond the authored terrain. Pass the clipmap
and paint to the scatter to refresh sites when these surfaces change. Call
\`Clear()\` after changing placement rules.

When a grass tile or canopy changes detail, the outgoing and incoming meshes
use complementary pixel masks. Colour, depth, normals and picking use the same
coverage rule. Newly streamed detail fades in once it is ready.

### Volume resolution

In scenes with local volumes, automatic volume resolution
stays at the local detail setting as the camera moves, even when the volumes
leave the view. Set \`VolumeRenderer3D.ResolutionScale\` to override it.

## Choose the right callback

| Callback | Use it for |
| --- | --- |
| \`Initialize\` | Creating render targets, windows and other resources, once |
| \`Update\` | Key presses, typed text and anything tied to the frame rate |
| \`FixedUpdate\` | Movement, physics and simulation, 64 times per second |
| \`Render\` | Producing images other systems read, such as lighting |
| \`LateRender\` | Overlays and UI drawn on top of the scene |
| \`OnResize\` | Recreating targets that depend on the window size |
| \`Dispose\` | Releasing what \`Initialize\` created |

Every system can use \`Time.DeltaSeconds\`, \`Controls\` (input), \`Renderer\` and \`Scene\`.

## Order systems

Declare \`[RunAfter(...)]\` and \`[RunBefore(...)]\` on a system, or set \`After\` between instances, and the engine
sorts the frame for you. \`LateRender\` output is additionally stacked by \`RenderLayer\`. See
[Dependency resolution](DependencyResolution.md).

## Pause, group and switch

\`[Pausable]\`, \`Enabled\`, \`[SystemTag]\`, \`[CoreSystem]\` and \`SystemGroup\` control which systems run and how the
inspector shows them. See [System control](SystemControl.md).

## Build a scene

A scene registers systems in \`SetupECS\` and creates content in \`SetupScene\`; the engine initializes the systems
between the two. See [Scenes](Scenes.md).

Use \`ECS.GetSystem<T>()\` to reach a registered system, for example \`ECS.GetSystem<GizmosRenderer>()\`.

## API names

Systems that perform a job use a concrete role: \`RasterRenderer\`, \`Denoiser\`, \`Upscaler\`, \`ToneMapper\`,
\`RasterSampler\`, \`AntiAliaser\`, \`LightingReconstructor\` and \`RenderPresenter\`. Geometry sources keep their
descriptive nouns, such as \`ShapeGeometry2D\` and \`MeshGeometry3D\`. Tools keep names such as \`Inspector\`
and \`PerformanceMonitor\`. A component like \`Movement2D\` describes data; \`Movement2DSystem\` remains
distinct from that component.

For [global illumination](HRC.md), \`HRCGI\` uses holographic radiance cascades in 2D and
\`ReSTIRPTGI\` traces light paths. \`UDR4\` and \`UDR5\` are Universal Detail Reconstruction algorithms
for [upscaling](UDR4.md).

Options such as \`DenoiserMode\`, \`UpscalerMode\`, \`ReSTIRPTGIBackend\` and \`ToneMapOperator\`
describe what they select. Inspector controls use their system's name plus \`Settings\`,
such as \`ReSTIRPTGISettings\` and \`ToneMapperSettings\`.

\`HRCToneMapper\` processes HRC/UDR images during Update. Render-phase pipelines compose
\`ToneMapper\` and \`ToneMapperSettings\`.
`,zf=`# Tone mapping

Turn bright linear light into a display-ready image. \`ToneMapper\` is one stage in the image pipeline, so the
same operators serve 2D global illumination, raster 3D and path tracing.

## Choose an operator

- **Operators**: None, Reinhard, ACES, ACES Fitted, AgX, Filmic, Uchimura and PBR Neutral.
- **Exposure**: a brightness multiplier, applied even with operator None.
- **Transfer**: Linear (default), sRGB or Gamma 2.2 output.

Select AgX and open the color controls to adjust the image while the game runs.

\`\`\`csharp
var color = ECS.AddSystem(new ToneMapper { Input = renderer.GetOutput, Operator = ToneMapOperator.AgX, After = [renderer] });
ECS.AddSystem(new ToneMapperSettings { Id = "mainColor", Source = color });
\`\`\`

The **Color Management** window appears under F1 → View, with the operator, exposure and transfer controls.

## Place it in the pipeline

Tone map after lighting and denoising, and before anti-aliasing and upscaling, so edge filters and
reconstruction work on display-range colors:

\`lighting → denoising → tone mapping → anti-aliasing → upscaling → presentation\`

For 2D global illumination, \`HRCToneMapper\` gives you the same operators in the place UDR upscalers expect.

## Continue

- [Image quality](RenderingPipeline.md): choose the stage for each visual problem.
- [Rendering pipelines](Rendering.md): full producer and stage examples.
`,Bf=`# Subsurface scattering

Subsurface scattering (SSS) occurs when light enters a material, changes direction inside it and emerges at another point. Radiant uses screen-space diffusion to soften shadows on skin. For leaf lighting, thin-sheet transmission lets sunlight pass through the blade according to its thickness.

## Scattering model

| What you want to see | Model | Where to configure it |
| --- | --- | --- |
| A soft transition from sunlight to shadow on a face | Screen-space diffusion | **Lighting → Skin scattering** |
| Different scattering distances for each color on a custom surface | Screen-space diffusion | \`SubsurfaceScattering\` in an image pipeline |
| Veins that stay dark when the sun shines through a leaf | Thin-sheet transmission | \`Mesh3D.Transmission\` or **Tree → Leaf transmission** |

Both models work in Raster and ReSTIRPTGI. Choose the effect by how light should travel. Diffusion needs visible neighboring pixels. Transmission needs a light on the far side of the surface. Neither model traces the interior of a solid.

## Screen-space diffusion

The filter spreads diffuse light across nearby pixels on the same surface. Depth, normals and a surface mask keep light from leaking onto a neighboring object. A larger diffusion distance softens a wider area. Each horizontal and vertical pass samples up to 12 pixels on either side of the center.

### Humanoid skin

Open **Lighting → Skin scattering** and compare the shadow along a character's cheek. The default [humanoid skin](Humanoid.md#subsurface-scattering) profile spreads red, green and blue light with Gaussian widths of 2.5, 1.1 and 0.6 mm. It mixes 65% filtered light with 35% of the original diffuse light. Eyes, brows and lashes keep their sharp edges.

The Inspector changes both renderers together. In a [3D pipeline](Rendering.md), you can set them independently. Both start enabled.

\`\`\`csharp
view.Raster.SkinScattering = true;
view.Lighting.SkinScattering = true;
\`\`\`

A hidden back face contributes no pixels to this filter. For example, it cannot carry sunlight from behind an ear to the visible side.

### Custom surfaces

Add [\`SubsurfaceScattering\`](../src/Radiant.Core/Systems/Rendering/SubsurfaceScattering.cs) after the stage that supplies linear diffuse lighting. Add reflections and emission after diffusion to keep them sharp.

| Input | Supply |
| --- | --- |
| \`Input\` and \`Camera\` | The diffuse image and the camera that produced it |
| \`Depth\` | Linear view depth divided by the camera's far distance |
| \`Normals\` | World normals encoded as \`normal * 0.5 + 0.5\` |
| \`SurfaceIds\` | A distinct positive red-channel value per surface. Zero excludes a pixel |

The three guide textures must match the input resolution. Missing or mismatched guides pass the image through unchanged. Set \`DiffusionDistance\` in world units for each RGB channel. For example, \`new Vector3(0.002f, 0.001f, 0)\` leaves blue sharp in a scene measured in meters. The default is zero for all three channels. Set \`Strength\` from 0 to 1 to blend in the filtered result.

## Thin-sheet transmission

A directional light or spotlight behind a thin mesh can illuminate the side facing the camera. The mesh pigment colors the transmitted light. The effect is strongest when you look toward the light. The surface still hides objects behind it.

### Materials

Set \`DoubleSided\` so both sides of an open mesh are visible. Set \`Transmission\` from 0 (opaque) to 1. A solid tint gives uniform transmission. A [tintable atlas tile](3D.md#tile-a-material-on-a-mesh) lets you vary it across the mesh.

\`\`\`csharp
ECS.AddComponent<Mesh3D>(entity) = new()
{
    Geometry = blade,
    Color = new Color(90, 150, 48),
    DoubleSided = true,
    Transmission = 0.6f,
    AlbedoRegion = bladeRegion
};
\`\`\`

A packed tile stores linear brightness in red, the tangent-space normal's X and Y in green and blue, and relative thickness in alpha. Higher thickness reduces transmission exponentially above 0.35. On traced hits, a positive \`SurfaceReflection.Strength\` selects a waxy finish with reflection strength 0.045 and roughness 0.47.

### Backlit leaves

In [Atrium](Examples.md#atrium), look toward a window through the leaves. Sunlight brightens the tissue between the veins more than the veins themselves. In \`Code/Planting.cs\`, \`LeafTile\` assigns greater thickness to the central rib and side veins.

For a [procedural tree](TreeSpecies.md), select the tree and adjust **Tree → Leaf transmission**. The default is 0.6. The [tree appearance API](Systems.md#editable-trees) changes this value and the leaf pigment independently of the bark.

For streamed foliage, set \`FoliageDraw.Transmission\` on leaf meshes and the panels generated by \`TreeCanopy\`. Leave it null on wood and ordinary RGBA cutouts. The panels use a foliage bit in blue to distinguish \`LeafTint\` from \`BarkTint\`. Their alpha controls coverage for drawing, depth and picking. Each distant cutout uses one representative foliage thickness.

Nearby branches and leaves cast [directional shadows](3D.md#shadows-from-streamed-objects). A leaf in shadow receives no direct sun through its blade. The model handles one layer at a time, so a second leaf behind it can block the light.

## References

- Wang et al., [Real-Time Rendering of Plant Leaves](https://graphics.cs.yale.edu/publications/real-time-rendering-plant-leaves), 2005. The [leaf model and thickness maps](https://graphics.cs.yale.edu/sites/default/files/leaf2005.pdf) distinguish reflection from transmission and describe spatial variation measured on real leaves.
- Tiago Sousa, [Vegetation Procedural Animation and Shading in Crysis](https://developer.nvidia.com/gpugems/gpugems3/part-iii-rendering/chapter-16-vegetation-procedural-animation-and-shading-crysis), GPU Gems 3, chapter 16. Section 16.2 illustrates a view-dependent approximation for backlit foliage.
`,Vf=`# Procedural trees

Define a tree species by its branching pattern, crown shape and leaves. A seed varies individual trees while keeping each specimen recognizable at different viewing distances.

## Shape a species

\`TreeGenerator\` builds a tree in local meters. Pass the same \`TreeSpecies\`
and \`GenerationSeed\` to \`TreeCanopy\` for the middle and distant views.
Store the presets with the scene. A species ID identifies a preset. Its
traits determine the geometry.

To give an existing species a weeping habit, lengthen its shoots and increase the droop.

\`\`\`csharp
var weeping = tree with
{
    Id = "Riverside",
    LeafShape = TreeLeafShape.Lanceolate,
    Arrangement = TreeLeafArrangement.Alternate,
    ShootLength = 2.2f,
    BranchDroop = 0.95f,
    TrunkLean = 0.75f
};
\`\`\`

* \`TrunkLean\` scales the seeded trunk curvature from 0 to 2. Zero gives
  a straight leader. The default is 1.
* \`LowerSpread\`, \`TopSpread\` and \`CrownPower\` shape the crown envelope.
  \`LowerLift\` raises its lower limbs by a fraction of the tree height.
  Set \`TierStagger\` to 0 for distinct tiers or 1 for limbs distributed
  along the trunk. Intermediate values blend the two arrangements.
* \`ShootLength\` sets the nominal length of a terminal shoot in metres.
  Zero follows the leaf size. \`BranchDroop\` ranges from 0 to 1 and bends
  the ends of lateral branches and shoots downwards.
* \`Arrangement\` places leaves in terminal rosettes, in a spiral, on
  alternating sides, or in opposite pairs. Paired shoots round their
  sampled leaf count up to the next even number.
* \`TreeLeafArrangement.Pinnate\` grows a ringed palm trunk to \`CrownBase\`.
  The crown carries \`Tiers * Limbs\` arched fronds, each with
  \`LeavesPerShoot\` staggered leaflets. \`BranchDroop\` bends older fronds.
  Set \`FruitRadius\` in metres to hang fruit below the crown in the
  \`Autumn\` colour. The radius cannot exceed \`TrunkRadius\`.
* \`LeafShape\` changes the outline of each blade. The mesh keeps the
  petiole at the low end of V and the centre vein at U = 0.5. \`Bark\`,
  \`Mature\`, \`Flush\` and \`Autumn\` supply the base colours.

## Plant and edit trees

Use [\`VegetationSystem.PlantForest\`](Systems.md#editable-trees) to place the canopies.
Select a tree to adjust its height, width and response to wind. For
[backlit leaves](TreeLighting.md#backlit-leaves), adjust **Leaf transmission**
and keep the bark opaque.

## Collision

Vehicles, characters and cameras collide with the trunk, exposed roots
and supporting branches. Flexible shoots, fronds, leaves and hanging fruit
allow passage. \`TreeGenerator.Surface.Solid\` carries this distinction into
both \`ToMesh()\` and streamed canopies. Twigs keep their bark colour even
when they hang down to the ground.

## Botanical references

Compare the crown and leaf shapes in the photographs when designing your
own species. To retain crown coverage with fewer shoots, enlarge each blade.
For a cedar, model a group of needles as one folded spray and count sprays
in \`LeavesPerShoot\`.

| Species | Visible traits | Reference |
| --- | --- | --- |
| Tropical almond | Layered limbs, broad leaves clustered at their tips | [Terminalia catappa, Singapore National Parks Board](https://biodiversitysg.nparks.gov.sg/our-biodiversity/flowering-plants/trees/ketapang-/) |
| Japanese zelkova | Vase-shaped crown and toothed alternate leaves | [Zelkova serrata, NC State Extension](https://plants.ces.ncsu.edu/plants/zelkova-serrata/) |
| Camphor tree | Rounded, spreading crown with dark, smooth-edged oval leaves | [Cinnamomum camphora, Oregon State University](https://landscapeplants.oregonstate.edu/plants/cinnamomum-camphora) |
| Japanese cedar | Tall conical crown, russet bark and pointed needle sprays | [Cryptomeria japonica, NC State Extension](https://plants.ces.ncsu.edu/plants/cryptomeria-japonica/) |
| Japanese maple | Low spreading crown and paired five-lobed leaves | [Acer palmatum, NC State Extension](https://plants.ces.ncsu.edu/plants/acer-palmatum/) |
| Ginkgo | Upright leader and clustered fans with a central cleft | [Ginkgo biloba, Oregon State University](https://landscapeplants.oregonstate.edu/plants/ginkgo-biloba) |
| Weeping willow | Long hanging shoots bearing narrow, tapered leaves | [Salix babylonica, NC State Extension](https://plants.ces.ncsu.edu/plants/salix-babylonica/) |
| Japanese white birch | Pale trunk, drooping branch tips and triangular leaves | [Betula platyphylla, Oregon State University](https://landscapeplants.oregonstate.edu/plants/betula-platyphylla) and [var. japonica, NC State Extension](https://plants.ces.ncsu.edu/plants/betula-platyphylla-var-japonica/) |
`,Hf=`# Upscaling

Upscaling reconstructs a display-sized image from a smaller render. At 3840 × 2160, the Balanced preset starts with a 1920 × 1080 image. Compare it with Native while moving the camera past thin edges.

Universal Detail Reconstruction (UDR) accepts a color image from a 2D or 3D pipeline. Geometry and motion data can improve the result when they describe the same view. AMD FidelityFX Super Resolution (FSR) uses temporal information from an opaque 3D view and requires a compatible Vulkan runtime.

## Choose an algorithm

In **Image quality → Reconstruction**, choose the upscaler and quality together. Sharpness appears when the selected path runs the sharpening pass. History frames applies to guided temporal reconstruction. Both values carry over when switching algorithms.

| Mode | Reconstruction | Required input |
| --- | --- | --- |
| **Scale only** | Render at the selected quality and let the presenter stretch the image with linear filtering | Color image |
| **UDR4** | Spatial reconstruction, with geometry- and motion-guided temporal reconstruction when available | Color image from a 2D or 3D pipeline |
| **UDR5** | UDR4 with guided silhouette and emission recovery in 2D, or display-resolution surface reconstruction with a linked 3D lighting stage | Color image from a 2D or 3D pipeline |
| **FSR 3.1** | AMD temporal upscaling with optional sharpening | Opaque 3D image, matching depth, camera and a compatible Vulkan runtime |
| **FSR 4** | Neural temporal upscaling with optional sharpening | Same 3D inputs, Linux x64, Vulkan 1.3 and the optional 4.1.2 provider |

To compare UDR against the same input resolution, switch to **Scale only** (\`UpscalerMode.ScaleOnly\`) and keep Quality unchanged. At 3840 × 2160, Balanced renders at 1920 × 1080. **None** restores the original render size.

With only an image connected, UDR4 and UDR5 use spatial reconstruction and preserve image alpha. Matching 2D guidance enables edge refinement and temporal history.

## Use FSR 3.1

In a 3D view, select **Reconstruction → Upscaler → FSR 3.1**. Under **Lighting**, one denoiser handles both the primary view and the indirect lighting in reflections. Choose **NRD RELAX** or **RayDenoiser** independently of FSR or UDR5. Changing filters resets the upscaler's temporal history.

FSR handles temporal antialiasing while active. Returning to UDR restores the previous TAA choice. Set **Sharpness** to zero to skip the sharpening pass.

\`\`\`csharp
var view = RenderPipeline3D.Register(ECS);
view.Upscaler.Select(UpscalerMode.FSR31);
view.Upscaler.Quality.Set(UDRQuality.Quality);
\`\`\`

The selector offers FSR 3.1 on guided views with Vulkan 1.2 compute support and the Radiant RT runtime. Check \`Upscaler.SupportsFsr31\` after initialization. If a project requests FSR on an unsupported device, the view stays at native resolution. The upscaler's hint explains the requirement.

\`RenderPipeline3D\` supplies the camera, linear depth, jitter and motion for this view. For a custom 3D chain, connect \`Camera\` and \`Depth\` to the same view as the opaque, tone-mapped color input. Divide linear view depth by the camera far plane. Call \`SetSampling(aa)\` with the anti-aliaser connected to the view's raster sampler. Supply moving objects' previous minus current positions through \`WorldMotion\`, or unjittered UV velocities through \`aa.Motion\`. With neither input, FSR derives camera motion from depth and discards history on a change to \`GeometryRevision\`.

Radiant runs AMD's [FSR 3.1 upscaling shaders](../Native/Radiant/upstream/fsr31/NOTICE.md). Frame generation is separate from upscaling.

## Use FSR 4 on Linux

In a 3D view, select **Reconstruction → Upscaler → FSR 4** and start with **Quality**. The selector checks the active Vulkan device and provider. The provider chooses an FP8 or INT8 network supported by the GPU. You can keep either denoiser and switch back to FSR 3.1 or UDR5 independently.

FSR 4 uses at least 34% input resolution per axis. Selecting a lower preset preserves that preset for other algorithms. **Native** at 100% bypasses reconstruction. If the provider fails, the Inspector shows the fallback to native resolution and the upscaler hint gives the reason.

In the SDK, call \`view.Upscaler.Select(UpscalerMode.FSR4)\`. Query \`view.Upscaler.SupportsFsr4\` after initialization. The standard 3D pipeline supplies the same guides as FSR 3.1 and the tone mapper's color transfer. Custom pipelines can set \`Upscaler.Transfer\` to describe the input encoding. It defaults to linear.

### Install the optional provider

From the checkout root on Linux x64, run \`python3 eng/build-fsr4.py\` once, then launch \`./radiant\`. The build uses Git, curl, Python 3, CMake, Ninja or Make, a C++20 compiler and Vulkan headers. It fetches a pinned revision of [fsr4up-vk](https://github.com/auz466/fsr4up-vk), a community implementation of the [AMD FSR SDK 2.4.0](https://github.com/GPUOpen-LibrariesAndSDKs/FidelityFX-SDK/releases/tag/v2.4.0) Vulkan API. The build verifies AMD's upscaler DLL by SHA-256 and extracts the shaders and network data locally. To build offline, pass \`--source\` with a local provider checkout and \`--dll\` with AMD's Vulkan DLL.

The launcher discovers the module in \`artifacts/fsr4/linux-x64/\` alongside its license and third-party notices. The module and AMD data stay out of Git. To use a separate build, set \`RADIANT_FSR4_LIBRARY\` to its absolute path before starting Radiant. An empty value disables loading.

## Set the resolution

Start with **Balanced**. To reduce GPU work, try **Performance** at 40%, then **High Performance** at 25%. **Ultra Performance** at 20% uses just 384 × 216 input pixels for a 1920 × 1080 display. Expect fine detail to soften.

If thin lines break up when you move the camera, try **Quality** or **Ultra Quality**. Compare the same view at **Native** to see how much detail you recover.

| Preset | ID | Scale per axis | Pixels relative to native |
| --- | --- | --- | --- |
| Ultra Performance | 0 | 20% | 4% |
| High Performance | 1 | 25% | 6.25% |
| Performance | 2 | 40% | 16% |
| Balanced (default) | 3 | 50% | 25% |
| Quality | 4 | 67% | 44.89% |
| Ultra Quality | 5 | 83% | 68.89% |
| Native | 6 | 100% | 100% |

\`\`\`csharp
upscaler.Quality.Set(UDRQuality.Performance); // 768 × 432 at 1080p
\`\`\`

\`upscaler.Quality.Cycle()\` follows the table from top to bottom and wraps to Ultra Performance. IDs match the selector order. Use \`UDRQuality.Balanced\` (3) and \`UDRQuality.Native\` (6) in place of the old IDs 1 and 2. Native keeps your algorithm selected and bypasses reconstruction. \`UpscalerMode.None\` disables the stage.

Each view keeps its own \`UDRResolution\` when switching algorithms. The Inspector's **Quality** selector edits that view. **Reset reconstruction** restores the initial mode, quality binding, sharpness and history length. A new \`Upscaler\` selects UDR5 by default.

For compatibility, \`UDRQuality.Set\` and \`UDRQuality.Cycle\` still change the default for views that follow it. Selecting a preset on the view overrides that default. Call \`upscaler.Quality.UseDefault()\` to follow it again. Share a \`UDRResolution\` explicitly between systems that must always change together.

## Connect an image pipeline

Place \`Upscaler\` after your color and antialiasing stages. It produces an output image; add \`RenderPresenter\` to display it.

Connect the upscaler to the image you want to enlarge, then present its output.

\`\`\`csharp
var upscaler = ECS.AddSystem(new Upscaler
{
    Input = aa.GetOutput,
    After = [aa]
});
upscaler.Select(UpscalerMode.UDR5);

ECS.AddSystem(new RenderPresenter
{
    Input = upscaler.GetOutput,
    After = [upscaler]
});
\`\`\`

Here \`aa\` is the preceding antialiasing stage. You can select UDR4 or UDR5 without changing the producer. By default, no guidance adapter is enabled, so reconstruction uses only the image.

Ask for the current view size each frame so resizing the window also resizes the input.

\`\`\`csharp
geometry.Resolution = upscaler.ResolveViewSize(geometry.Resolution);
\`\`\`

\`ResolveViewSize\` remembers an explicit view resolution and restores it when scaling is bypassed. Pass this stage to \`AntiAliaserSettings.Upscaler\` to expose algorithm and quality controls in **F1 → View → Image quality**. For independent views on the same renderer, set \`UseRendererScale = false\` on each view's upscaler and use the producer's own view size. \`RenderPipeline3D\` already configures this for its mesh view. HRC and other producers that read \`Renderer.ScaledSize\` use the default \`true\`.

## Reconstruct a 3D view

The managed 3D pipeline connects the mesh view, lighting stage and upscaler during \`SetupECS\`. Select the algorithm and resolution on the view.

\`\`\`csharp
var view = RenderPipeline3D.Register(ECS);
view.Upscaler.Select(UpscalerMode.UDR5);
view.Upscaler.Quality.Set(UDRQuality.Balanced);
\`\`\`

With ReSTIRPTGI, UDR5 can reconstruct lighting on display-resolution surfaces before tone mapping. This preserves the edges of nearby objects while allowing fewer lighting rays. \`view.Lighting.Reconstructed3D\` reports whether this happened in the current frame.

For a custom pipeline, assign the same \`Upscaler\` to \`LightingReconstructor.Upscaler\` and to \`MeshGeometry3D.Upscaler\`. Keep the lighting stage before the tone mapper. See [path tracing](Rendering.md#path-trace) for the independent lighting and reflection scales.

## Add optional guidance

Set \`UseGeometryGuidance = true\` before selecting an algorithm or initializing the stage to use this scene's \`Geometry\` buffers. This adapter expects matching 2D emission, absorption and, where used, distance and motion buffers. The source image can use any lighting technique, but the buffers must describe the same geometry and view.

Connect guidance only when the 2D geometry describes the same view as the color image.

\`\`\`csharp
var upscaler = ECS.AddSystem(new Upscaler
{
    UseGeometryGuidance = true,
    Input = color.GetOutput,
    After = [color]
});
upscaler.Select(UpscalerMode.UDR5);
\`\`\`

Leave guidance disabled when only a color image is available, including a custom producer using prebaked GI. A depth texture or motion texture from another renderer is not automatically compatible with the current 2D adapter. Image-only reconstruction remains available in both modes.

## Connect HRC lighting

\`HrcInput\` enables the existing HRC adapter: matching 2D geometry guidance plus HRC sampling jitter for UDR4 and UDR5. It is optional and does not control which algorithms can be selected.

For an HRC image, enable the adapter before selecting the algorithm.

\`\`\`csharp
var upscaler = ECS.AddSystem(new Upscaler
{
    HrcInput = true,
    Input = color.GetOutput,
    After = [color]
});
upscaler.Select(UpscalerMode.UDR5);
\`\`\`

Set this flag before selecting a mode or initializing the stage, when \`color\` processes the scene's HRC output. For an existing scene using standalone \`UDR4\`, keep using \`SetInputSource(color.GetOutput)\`. Do not add a standalone UDR system alongside an \`Upscaler\` stage that already owns one.

## Handle motion and scene cuts

Guided UDR4 and UDR5 reuse previous frames. Reset history after a level change, camera cut or teleport so an unrelated image is not carried into the new view.

After a camera cut, discard the old view before drawing the next frame.

\`\`\`csharp
upscaler.ResetHistory();
\`\`\`

Standalone UDR4 and UDR5 expose \`ResetHistory()\`. The shared \`Upscaler\` stage handles reset behavior for whichever algorithm is selected.

### UDR4 and UDR5 motion guidance

Add \`MotionTrackable\` to moving 2D rectangles, circles and triangles when using the 2D guidance adapter.

Track a moving circle so the upscaler can find its previous position.

\`\`\`csharp
int ball = ECS.CreateEntity(new Vector2(400, 300));
ECS.AddComponent<Circle2D>(ball) = new Circle2D(20f);
ECS.AddComponent<Material>(ball).Emissive = Color.White;
ECS.AddComponent<MotionTrackable>(ball);
\`\`\`

Guided UDR4 tracks camera motion and rejects history where geometry or lighting changes. The HRC adapter also jitters lighting samples; geometry-only guidance does not enable HRC jitter. Adding \`MotionTrackable\` alone does not connect guidance to an image-only pipeline.

## Tune and compare

**Sharpness** controls edge contrast. **History length**, on temporal modes, trades smoothing for responsiveness. In UDR4, final sharpening is excluded from history so it does not accumulate each frame.

Check static detail, moving objects and abrupt light changes separately. Rotating or resizing geometry may appear softer while reconstructed from the current frame. Overlapping translucent objects moving in different directions can leave trails; reduce history when that tradeoff is visible.

- See [Global illumination](HRC.md) to choose the image producer and its material model.
- See [Image quality](RenderingPipeline.md) to combine reconstruction with antialiasing and tone mapping.
- See [Rendering pipelines](Rendering.md) to connect stages and present their outputs.
`,Uf=`# World map

\`WorldMapSystem\` draws a minimap in the lower left of the scene and a north-up
overview in the same viewport. It follows the character attached to the active
3D camera or the camera itself when flying freely. The arrow shows the view
direction. The **N** marker tracks north as the minimap turns.

## Register a map

Add the system in \`SetupECS\` after registering the 3D view. Bind the shortcut in
the project. Leave \`ToggleKey\` unset to control the overview through \`IsOpen\`.

\`\`\`csharp
var overlay = ECS.AddSystem(new WorldMapSystem { View = meshes, ToggleKey = Key.M });
var plan = new WorldMap(new GenerationArea(-240, -160, 240, 160));
plan.Fill(new GenerationArea(16, 4, 29, 14), Color.Gray);
plan.AddRoad([new(-200, 0), new(0, 0), new(180, -90)], 6);
plan.AddLabel(new(22, 9), "Station", minimumZoom: 2);
overlay.Map = plan;
\`\`\`

Use metres in the world XZ plane. Positive X points east and negative Z points
north. Use \`SetRelief(field, summit)\` to shade an existing height field once.
For a bay or lake, set \`Water = (seaLevel, waterTint)\` in the map initializer.
The relief then shades all points at or below the water level with that tint.
Fill triangles, convex quads or rectangles in drawing order, then add street
centrelines with their widths. Roads render above fills. Earlier names have
priority when labels overlap. Replace \`Map\` when the district is rebuilt.

Call \`HandleInput()\` once in \`Scene.UpdatePreview\` before camera navigation,
including while paused. When it returns true, cancel any camera drag and skip
navigation for that frame. The full map blocks character controls, picking and
terrain tools without changing the playback state. Drag with the left mouse
button to pan and scroll to zoom at the pointer. \`Fit()\` restores the overview.

The Inspector's **Map** panel controls visibility, place names, minimap orientation
and range. Range measures the distance from the centre to the top edge in metres.
The minimap needs a live view. The overview also works without a camera.

For a procedural layout, feed the same road points and footprints to your
mesh generator and to \`WorldMap\`. Both map views then follow the geometry
when you change the seed.
`,Wf=`<h1 align="center">Radiant</h1>

<p align="center">
  <a href="https://github.com/lestercorderomurillo/radiant-ecs-sdk/releases/latest"><img src="https://img.shields.io/badge/SDK-v0.14.0-E73C00?style=flat-square" alt="SDK v0.14.0"></a>
  <img src="https://img.shields.io/badge/Linux-Vulkan-8B5CF6?style=flat-square" alt="Linux with Vulkan">
  <img src="https://img.shields.io/badge/.NET-8.0-512BD4?style=flat-square" alt=".NET 8.0">
</p>

Radiant is a C# game engine for 2D and 3D games on Linux. Build a scene from meshes and lights, play it, then change the lighting while it runs.

[Start a project](docs/GettingStarted.md) · [Explore the demos](docs/Examples.md) · [Write a scene](docs/Scenes.md) · [Choose a rendering pipeline](docs/Rendering.md)

![Sunlight falls over a curved sofa beneath a brass chandelier in Atrium, rendered in Radiant](docs/images/Atrium.webp)

Open [Atrium](docs/Examples.md#atrium) in the Player. Switch between **Wireframe** and
**ReSTIRPTGI** in the renderer selector to see how the curves catch the light.
Press **F5**, then **V** to turn toward the cinema wall. A short film lights the
room frame by frame. Video playback requires FFmpeg on your PATH.

## Desktop project manager

Run \`./radiant\` in the extracted Linux release or a built engine checkout. Choose **New project** to create a game or **Open project** to select a folder containing \`project.yaml\`. Click a recent project to launch it again.

Manage engine updates under **Engine** and change the default project folder under **Settings**. For packaging and verification, see [desktop development](tools/Radiant.Desktop/README.md) and [desktop architecture](docs/internals/DesktopWeb.md).

## Get Radiant

**[Download for Linux x64](https://github.com/lestercorderomurillo/radiant-ecs-sdk/releases/latest)** · [SDK source](https://github.com/lestercorderomurillo/radiant-ecs-sdk/archive/refs/heads/main.zip) · [Release notes](https://github.com/lestercorderomurillo/radiant-ecs-sdk/releases/latest)

The source and releases require access to the private GitHub repository.

The desktop release includes the compiler. On Linux you need a Vulkan-capable GPU, the Vulkan loader and SDL2. Install the .NET 8 SDK if you plan to build the engine or host a game yourself.

For a standalone C# host, reference the SDK from your project file.

\`\`\`xml
<Project Sdk="Microsoft.NET.Sdk">
  <Import Project="../radiant-ecs-sdk/eng/Radiant.Desktop.props" />
  <PropertyGroup>
    <OutputType>Exe</OutputType>
  </PropertyGroup>
  <ItemGroup>
    <ProjectReference Include="../radiant-ecs-sdk/radiant.csproj" />
  </ItemGroup>
</Project>
\`\`\`

Run the interactive radiance demo from this repository (also the default scene):

\`\`\`bash
python3 eng/prepare-examples.py
dotnet run --project tests/Radiant.Scenes -- radiance
\`\`\`

Twelve colored lights orbit close to a nonemissive central triangle, with 150 dots distributed across five staggered rings farther out. Paint or erase dots while
Holographic Radiance Cascades updates their lighting and shadows. Exposure is **2.7×**, with sRGB output.

| Control | Action |
| --- | --- |
| Left click / drag | Place dark dots that block light. |
| Right click / drag | Erase dots, including the initial field. |
| Space | Pause or resume moving lights. |
| R | Restore the initial field and lights. |
| F1 | Hide or show the Inspector. |
| F11 | Cycle reconstruction modes. |

Painting respects the game viewport and Inspector panels. The brush supports up to 4,096 dots.
Edit the example scenes in the local \`radiant-examples\` repository (\`Code/RadianceScene.cs\`
and \`Code/DemoRendering.cs\`).

The \`rendering2d\` example compares 2D rendering techniques and \`tiles\` shows procedural terrain.

## Study a scene

[Explore the documentation demos](docs/Examples.md) to see how to combine
a mesh with a surface finish, stream a film to a texture and cast shadows in 2D.

Register the same debugging tools in any scene:

\`\`\`csharp
ECS.AddSystemCollection(SystemCollections.Debugging);
\`\`\`

This adds the Inspector, profiling tools and gizmos. The Camera panel discovers
2D and 3D entity cameras, fitted 2D views and the tile viewport.

## Render without a display

Run a 2D or 3D project directly through the Player bundled with the launcher.

\`\`\`sh
./radiant --headless --project "/path/to/your/project" \\
  --frames 90 --width 1280 --height 720 --capture build/house.png
\`\`\`

The Player skips startup screens, advances the simulation at 60 Hz and exits after the requested
number of scene frames (default 60). Omit \`--capture\` for a smoke test. The PNG contains the final
scene render. Use \`--inspector\` to keep inspector overlays, \`--scene UUID\` to select another scene
or \`--profile NAME\` to override the default profile. Dimensions default to the profile window size.

Use \`--play\` or \`--paused\` to set the initial simulation state independently of the Inspector.
The Inspector starts paused unless you select Play or record timings. For performance tests use
\`--play --timings FILE.json\` and check that \`paused\` stays false and \`simulationSeconds\` advances.
For a visual comparison use \`--paused --capture build/house.png --capture-last 3\`.
With 90 frames this saves \`house.000088.png\`, \`house.000089.png\` and \`house.png\` in the same directory.
Capturing multiple images affects frame intervals, so run visual checks separately.

SDK hosts can set \`WindowOptions.Headless = new HeadlessRender(90, "build/house.png")\` in the
options initializer. For tests that manage their own timing and exit, set \`RADIANT_HEADLESS=1\`
before starting the process. SDL uses dummy video and audio for the entire process.

GPU captures require Vulkan with \`VK_EXT_headless_surface\` and the [Radiant native runtime](Native/Radiant/README.md).
Build the desktop payload with \`--vulkan-rt\` or SDK projects with \`-p:RadiantVulkanRT=true\`.
An unsupported runtime returns an error without opening a desktop window.

## Work with the Inspector

Panels with **Show All** is the default for every Inspector. Entity Inspector opens on the left,
the game stays in the center, and Debugger shows diagnostics below it. Side panels stack vertically
so you can use them together. When space runs out, only the panels that need it share tabs.


| Control | What it does |
| --- | --- |
| **…** beside a tab | Move the panel left, right or below Game; reset panel sizes; or close it. |
| **X** | Close that panel. Open it again from **View**. |
| Tab title | Select a panel. Hold and drag it to move it; the highlighted area marks the destination. |
| Divider grip | Resize the adjacent panels. |
| **Clear** | Remove every retained log message, including messages hidden by a filter. |
| **Follow latest** | Scroll when new messages arrive; idle frames preserve your position. Turn it off to keep reading older entries as messages arrive. |
| **Search logs…** | Find text in messages, sources or the displayed timestamp. |
| **All levels** | Show all messages, or only Info, Warnings or Errors. Works together with search. |

Choose **View → Workspace Mode → Windows** for floating tools. Drag a window's title to move it
or its bottom-right corner to resize it. **F1** hides the tools and returns the game to the full window.

[Inspector guide: arrange panels, inspect entities and read logs](docs/Inspector.md)

## Documentation

Explore the [interactive demos](docs/Examples.md) or [build the documentation locally](docs/site/DEPLOYMENT.md) for the complete C# API reference.

- [Quickstart](docs/GettingStarted.md)
- [ECS architecture](docs/ECS.md), [scenes](docs/Scenes.md) and [systems](docs/Systems.md)
- [Procedural generation](docs/ProceduralGeneration.md)
- [Humanoid](docs/Humanoid.md)
- [Input](docs/Input.md) and [inspector](docs/Inspector.md)
- [Renderer](docs/Renderer.md) and [lighting](docs/HRC.md)
- [Rendering pipelines](docs/Rendering.md) and [3D rendering](docs/3D.md)
`,Y=`/radiant-ecs/assets/Arches-SGPQ8a_I.webp`,Gf=`/radiant-ecs/assets/Atrium-DHLfwcLY.webp`,Kf=`/radiant-ecs/assets/Screen-CsGtu7yj.webp`;function qf(e){let t=/^\s*<h1\b[^>]*>[\s\S]*?<\/h1>\s*/i.exec(e);if(!t)return e;let n=e.slice(t[0].length),r=/^<p\b[^>]*>[\s\S]*?<\/p>\s*/i.exec(n);return r?.[0].includes(`img.shields.io`)?n.slice(r[0].length):n}var Jf=/[\0-\x1F!-,\.\/:-@\[-\^`\{-\xA9\xAB-\xB4\xB6-\xB9\xBB-\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482\u0530\u0557\u0558\u055A-\u055F\u0589-\u0590\u05BE\u05C0\u05C3\u05C6\u05C8-\u05CF\u05EB-\u05EE\u05F3-\u060F\u061B-\u061F\u066A-\u066D\u06D4\u06DD\u06DE\u06E9\u06FD\u06FE\u0700-\u070F\u074B\u074C\u07B2-\u07BF\u07F6-\u07F9\u07FB\u07FC\u07FE\u07FF\u082E-\u083F\u085C-\u085F\u086B-\u089F\u08B5\u08C8-\u08D2\u08E2\u0964\u0965\u0970\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA\u09BB\u09C5\u09C6\u09C9\u09CA\u09CF-\u09D6\u09D8-\u09DB\u09DE\u09E4\u09E5\u09F2-\u09FB\u09FD\u09FF\u0A00\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A\u0A3B\u0A3D\u0A43-\u0A46\u0A49\u0A4A\u0A4E-\u0A50\u0A52-\u0A58\u0A5D\u0A5F-\u0A65\u0A76-\u0A80\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA\u0ABB\u0AC6\u0ACA\u0ACE\u0ACF\u0AD1-\u0ADF\u0AE4\u0AE5\u0AF0-\u0AF8\u0B00\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A\u0B3B\u0B45\u0B46\u0B49\u0B4A\u0B4E-\u0B54\u0B58-\u0B5B\u0B5E\u0B64\u0B65\u0B70\u0B72-\u0B81\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BBD\u0BC3-\u0BC5\u0BC9\u0BCE\u0BCF\u0BD1-\u0BD6\u0BD8-\u0BE5\u0BF0-\u0BFF\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C45\u0C49\u0C4E-\u0C54\u0C57\u0C5B-\u0C5F\u0C64\u0C65\u0C70-\u0C7F\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA\u0CBB\u0CC5\u0CC9\u0CCE-\u0CD4\u0CD7-\u0CDD\u0CDF\u0CE4\u0CE5\u0CF0\u0CF3-\u0CFF\u0D0D\u0D11\u0D45\u0D49\u0D4F-\u0D53\u0D58-\u0D5E\u0D64\u0D65\u0D70-\u0D79\u0D80\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DC9\u0DCB-\u0DCE\u0DD5\u0DD7\u0DE0-\u0DE5\u0DF0\u0DF1\u0DF4-\u0E00\u0E3B-\u0E3F\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EBE\u0EBF\u0EC5\u0EC7\u0ECE\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F17\u0F1A-\u0F1F\u0F2A-\u0F34\u0F36\u0F38\u0F3A-\u0F3D\u0F48\u0F6D-\u0F70\u0F85\u0F98\u0FBD-\u0FC5\u0FC7-\u0FFF\u104A-\u104F\u109E\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B\u135C\u1360-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u170D\u1715-\u171F\u1735-\u173F\u1754-\u175F\u176D\u1771\u1774-\u177F\u17D4-\u17D6\u17D8-\u17DB\u17DE\u17DF\u17EA-\u180A\u180E\u180F\u181A-\u181F\u1879-\u187F\u18AB-\u18AF\u18F6-\u18FF\u191F\u192C-\u192F\u193C-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DA-\u19FF\u1A1C-\u1A1F\u1A5F\u1A7D\u1A7E\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1AAF\u1AC1-\u1AFF\u1B4C-\u1B4F\u1B5A-\u1B6A\u1B74-\u1B7F\u1BF4-\u1BFF\u1C38-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C89-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CCF\u1CD3\u1CFB-\u1CFF\u1DFA\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u203E\u2041-\u2053\u2055-\u2070\u2072-\u207E\u2080-\u208F\u209D-\u20CF\u20F1-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F-\u215F\u2189-\u24B5\u24EA-\u2BFF\u2C2F\u2C5F\u2CE5-\u2CEA\u2CF4-\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7E\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF\u2E00-\u2E2E\u2E30-\u3004\u3008-\u3020\u3030\u3036\u3037\u303D-\u3040\u3097\u3098\u309B\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u319F\u31C0-\u31EF\u3200-\u33FF\u4DC0-\u4DFF\u9FFD-\u9FFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA673\uA67E\uA6F2-\uA716\uA720\uA721\uA789\uA78A\uA7C0\uA7C1\uA7CB-\uA7F4\uA828-\uA82B\uA82D-\uA83F\uA874-\uA87F\uA8C6-\uA8CF\uA8DA-\uA8DF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA954-\uA95F\uA97D-\uA97F\uA9C1-\uA9CE\uA9DA-\uA9DF\uA9FF\uAA37-\uAA3F\uAA4E\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAAC3-\uAADA\uAADE\uAADF\uAAF0\uAAF1\uAAF7-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABEB\uABEE\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFDFF\uFE10-\uFE1F\uFE30-\uFE32\uFE35-\uFE4C\uFE50-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF3E\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD3F\uDD75-\uDDFC\uDDFE-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEDF\uDEE1-\uDEFF\uDF20-\uDF2C\uDF4B-\uDF4F\uDF7B-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56-\uDC5F\uDC77-\uDC7F\uDC9F-\uDCDF\uDCF3\uDCF6-\uDCFF\uDD16-\uDD1F\uDD3A-\uDD7F\uDDB8-\uDDBD\uDDC0-\uDDFF\uDE04\uDE07-\uDE0B\uDE14\uDE18\uDE36\uDE37\uDE3B-\uDE3E\uDE40-\uDE5F\uDE7D-\uDE7F\uDE9D-\uDEBF\uDEC8\uDEE7-\uDEFF\uDF36-\uDF3F\uDF56-\uDF5F\uDF73-\uDF7F\uDF92-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCFF\uDD28-\uDD2F\uDD3A-\uDE7F\uDEAA\uDEAD-\uDEAF\uDEB2-\uDEFF\uDF1D-\uDF26\uDF28-\uDF2F\uDF51-\uDFAF\uDFC5-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC47-\uDC65\uDC70-\uDC7E\uDCBB-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDCFF\uDD35\uDD40-\uDD43\uDD48-\uDD4F\uDD74\uDD75\uDD77-\uDD7F\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDFF\uDE12\uDE38-\uDE3D\uDE3F-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEEB-\uDEEF\uDEFA-\uDEFF\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A\uDF45\uDF46\uDF49\uDF4A\uDF4E\uDF4F\uDF51-\uDF56\uDF58-\uDF5C\uDF64\uDF65\uDF6D-\uDF6F\uDF75-\uDFFF]|\uD805[\uDC4B-\uDC4F\uDC5A-\uDC5D\uDC62-\uDC7F\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDB6\uDDB7\uDDC1-\uDDD7\uDDDE-\uDDFF\uDE41-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEB9-\uDEBF\uDECA-\uDEFF\uDF1B\uDF1C\uDF2C-\uDF2F\uDF3A-\uDFFF]|\uD806[\uDC3B-\uDC9F\uDCEA-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD36\uDD39\uDD3A\uDD44-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD8\uDDD9\uDDE2\uDDE5-\uDDFF\uDE3F-\uDE46\uDE48-\uDE4F\uDE9A-\uDE9C\uDE9E-\uDEBF\uDEF9-\uDFFF]|\uD807[\uDC09\uDC37\uDC41-\uDC4F\uDC5A-\uDC71\uDC90\uDC91\uDCA8\uDCB7-\uDCFF\uDD07\uDD0A\uDD37-\uDD39\uDD3B\uDD3E\uDD48-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8F\uDD92\uDD99-\uDD9F\uDDAA-\uDEDF\uDEF7-\uDFAF\uDFB1-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD80B\uD80E-\uD810\uD812-\uD819\uD824-\uD82B\uD82D\uD82E\uD830-\uD833\uD837\uD839\uD83D\uD83F\uD87B-\uD87D\uD87F\uD885-\uDB3F\uDB41-\uDBFF][\uDC00-\uDFFF]|\uD80D[\uDC2F-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDECF\uDEEE\uDEEF\uDEF5-\uDEFF\uDF37-\uDF3F\uDF44-\uDF4F\uDF5A-\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDE3F\uDE80-\uDEFF\uDF4B-\uDF4E\uDF88-\uDF8E\uDFA0-\uDFDF\uDFE2\uDFE5-\uDFEF\uDFF2-\uDFFF]|\uD821[\uDFF8-\uDFFF]|\uD823[\uDCD6-\uDCFF\uDD09-\uDFFF]|\uD82C[\uDD1F-\uDD4F\uDD53-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDC9C\uDC9F-\uDFFF]|\uD834[\uDC00-\uDD64\uDD6A-\uDD6C\uDD73-\uDD7A\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDE41\uDE45-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85-\uDE9A\uDEA0\uDEB0-\uDFFF]|\uD838[\uDC07\uDC19\uDC1A\uDC22\uDC25\uDC2B-\uDCFF\uDD2D-\uDD2F\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDEBF\uDEFA-\uDFFF]|\uD83A[\uDCC5-\uDCCF\uDCD7-\uDCFF\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDD2F\uDD4A-\uDD4F\uDD6A-\uDD6F\uDD8A-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEDE-\uDEFF]|\uD86D[\uDF35-\uDF3F]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEA2-\uDEAF]|\uD87A[\uDFE1-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDFFF]|\uDB40[\uDC00-\uDCFF\uDDF0-\uDFFF]/g,Yf=Object.hasOwnProperty,Xf=class{constructor(){this.occurrences,this.reset()}slug(e,t){let n=this,r=Zf(e,t===!0),i=r;for(;Yf.call(n.occurrences,r);)n.occurrences[i]++,r=i+`-`+n.occurrences[i];return n.occurrences[r]=0,r}reset(){this.occurrences=Object.create(null)}};function Zf(e,t){return typeof e==`string`?(t||(e=e.toLowerCase()),e.replace(Jf,``).replace(/ /g,`-`)):``}var Qf=Object.assign({"../../../../3D.md":df,"../../../../AntiAliasing.md":ff,"../../../../AssetStudio.md":pf,"../../../../CameraControls.md":mf,"../../../../ComputeShaders.md":hf,"../../../../Denoising.md":gf,"../../../../DependencyResolution.md":_f,"../../../../ECS.md":vf,"../../../../Examples.md":yf,"../../../../GettingStarted.md":bf,"../../../../GraphicsResources.md":xf,"../../../../HRC.md":Sf,"../../../../Humanoid.md":Cf,"../../../../Input.md":wf,"../../../../Inspector.md":Tf,"../../../../Math.md":Ef,"../../../../ProceduralGeneration.md":Df,"../../../../Queries.md":Of,"../../../../RenderStates.md":kf,"../../../../Renderer.md":Af,"../../../../RendererContracts.md":jf,"../../../../Rendering.md":Mf,"../../../../RenderingPipeline.md":Nf,"../../../../RuntimeBackends.md":Pf,"../../../../Scenes.md":Ff,"../../../../Startup.md":If,"../../../../SystemControl.md":Lf,"../../../../Systems.md":Rf,"../../../../ToneMapping.md":zf,"../../../../TreeLighting.md":Bf,"../../../../TreeSpecies.md":Vf,"../../../../UDR4.md":Hf,"../../../../WorldMap.md":Uf}),$f=Object.assign({"../../../../../README.md":Wf}),ep=Object.assign({"../../../../images/Arches.webp":Y,"../../../../images/Atrium.webp":Gf,"../../../../images/Screen.webp":Kf}),tp=[{title:`guides.sections.start`,entries:[{slug:`overview`,nav:`guides.nav.introduction`},`getting-started`,`examples`]},{title:`guides.sections.worlds`,entries:[`procedural-generation`,`tree-species`,`world-map`,`humanoid`]},{title:`guides.sections.ecs`,entries:[{slug:`ecs`,nav:`guides.nav.introduction`},`scenes`,`systems`,`queries`,`dependency-resolution`,`system-control`]},{title:`guides.sections.generalRendering`,entries:[{slug:`renderer`,nav:`guides.nav.introduction`},`rendering`,`graphics-resources`,`3d`,`render-states`,`rendering-pipeline`,`tone-mapping`,`anti-aliasing`]},{title:`guides.sections.advancedRendering`,entries:[`lighting`,`subsurface-scattering`,`denoising`,`upscaling`,`compute-shaders`]},{title:`guides.sections.tools`,entries:[`startup`,`asset-studio`,`inspector`,`camera-controls`]},{title:`guides.sections.runtime`,entries:[{slug:`runtime-backends`,nav:`guides.nav.introduction`},`math`,`input`,`renderer-contracts`]}],np=e=>e.replace(/!\[([^\]]*)\]\([^)]*\)/g,`$1`).replace(/\[([^\]]*)\]\([^)]*\)/g,`$1`).replace(/[`*_~]/g,``).trim();function rp(e,t,n,r){let i=t.replace(/\r\n/g,`
`).split(`
`),a=i.findIndex(e=>/^#\s+/.test(e)),o=r??(a>=0?np(i[a].replace(/^#\s+/,``)):n),s=a>=0?i.slice(a+1):i,c=s.findIndex(e=>e.trim().length>0),l=``;if(c>=0&&!/^\s*([#!|<>`-]|\d+\.)/.test(s[c])){let e=c;for(;e<s.length&&s[e].trim().length>0;)e++;l=s.slice(c,e).join(`
`),s=s.slice(e)}let u=new Xf,d=[],f=!1;for(let e of s){if(e.startsWith("```")&&(f=!f),f)continue;let t=/^(#{1,6})\s+(.+?)\s*#*$/.exec(e);if(t){let e=np(t[2]);d.push({id:u.slug(e),text:e,depth:t[1].length})}}return{slug:n,title:o,navTitle:o,description:np(l.replace(/\n/g,` `)),lead:l,path:e,body:s.join(`
`).trim(),headings:d}}var ip=[...Object.entries($f).map(([,e])=>rp(`README.md`,qf(e),`overview`,J(`guides.overviewTitle`))),...Object.entries(Qf).map(([e,t])=>{let n=e.split(`/`).pop();return rp(`docs/${n}`,t,uf(n))})],ap=new Map(ip.map(e=>[e.path.toLowerCase(),e])),op=(()=>{let e=e=>typeof e==`string`?e:e.slug,t=new Set(tp.flatMap(t=>t.entries.map(e))),n=tp.map(t=>({title:t.title,guides:t.entries.map(t=>{let n=ip.find(n=>n.slug===e(t));return n&&typeof t!=`string`?{...n,navTitle:J(t.nav)}:n}).filter(e=>!!e)})).filter(e=>e.guides.length>0),r=ip.filter(e=>!t.has(e.slug)).sort((e,t)=>e.title.localeCompare(t.title));return r.length>0?[...n,{title:`nav.more`,guides:r}]:n})(),sp=op.flatMap(e=>e.guides),cp=new Map(sp.map(e=>[e.slug,e])),lp=e=>cp.get(lf[e]??e),up=e=>op.find(t=>t.guides.includes(e));function dp(e){if(/^(https?:|data:)/.test(e))return e;let t=e.split(`/`).pop();return Object.entries(ep).find(([e])=>e.endsWith(`/${t}`))?.[1]??e}function fp(e,t,n,r){if(e.startsWith(`#`))return{type:`hash`,hash:e.slice(1)};if(/^[a-z][a-z0-9+.-]*:/i.test(e))return{type:`external`,href:e};let i=new URL(e,`https://repository.invalid/${t.path}`),a=decodeURIComponent(i.pathname.slice(1)),o=i.hash?i.hash.slice(1):void 0,s=/^docs\/demos\/(Atrium|NightPool|SunkenArches)$/.exec(a);if(s)return{type:`external`,href:`/radiant-ecs/downloads/`+s[1]+`.tar.gz`};let c=ap.get(a.toLowerCase());if(c)return{type:`guide`,slug:c.slug,hash:o};let l=r.get(a);if(l)return{type:`type`,typeId:l};let u=n?.meta.repository,d=u?.branch??`main`;return u?.url?{type:`external`,href:`${u.url}/blob/${d}/${a}${i.hash}`}:{type:`external`,href:e}}function pp(e,t){t?.meta.repository}var mp=e=>typeof e==`boolean`?`${e}`:e===0?`0`:e,hp=Iu,gp=(e,t)=>n=>{if(t?.variants==null)return hp(e,n?.class,n?.className);let{variants:r,defaultVariants:i}=t,a=Object.keys(r).map(e=>{let t=n?.[e],a=i?.[e];if(t===null)return null;let o=mp(t)||mp(a);return r[e][o]}),o=n&&Object.entries(n).reduce((e,t)=>{let[n,r]=t;return r===void 0||(e[n]=r),e},{});return hp(e,a,t?.compoundVariants?.reduce((e,t)=>{let{class:n,className:r,...a}=t;return Object.entries(a).every(e=>{let[t,n]=e;return Array.isArray(n)?n.includes({...i,...o}[t]):{...i,...o}[t]===n})?[...e,n,r]:e},[]),n?.class,n?.className)},_p=gp(`inline-flex w-fit shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-medium [&>svg]:pointer-events-none [&>svg]:size-3`,{variants:{variant:{default:`border-transparent bg-primary text-primary-foreground`,secondary:`border-transparent bg-secondary text-secondary-foreground`,outline:`text-foreground`,brand:`border-brand/30 bg-brand-soft text-foreground`,destructive:`border-transparent bg-destructive/15 text-destructive`}},defaultVariants:{variant:`default`}});function vp({className:e,variant:t,...n}){return(0,P.jsx)(`span`,{"data-slot":`badge`,className:q(_p({variant:t}),e),...n})}var yp={class:{letter:`C`,className:`bg-neutral-500/15 text-neutral-700 dark:text-neutral-300`},struct:{letter:`S`,className:`bg-neutral-500/15 text-neutral-700 dark:text-neutral-300`},interface:{letter:`I`,className:`bg-neutral-500/15 text-neutral-700 dark:text-neutral-300`},enum:{letter:`E`,className:`bg-neutral-500/15 text-neutral-700 dark:text-neutral-300`},delegate:{letter:`D`,className:`bg-neutral-500/15 text-neutral-700 dark:text-neutral-300`},constructor:{letter:`N`,className:`bg-neutral-500/15 text-neutral-700 dark:text-neutral-300`},method:{letter:`M`,className:`bg-neutral-500/15 text-neutral-700 dark:text-neutral-300`},property:{letter:`P`,className:`bg-neutral-500/15 text-neutral-700 dark:text-neutral-300`},indexer:{letter:`[]`,className:`bg-neutral-500/15 text-neutral-700 dark:text-neutral-300`},field:{letter:`F`,className:`bg-neutral-500/15 text-neutral-700 dark:text-neutral-300`},constant:{letter:`K`,className:`bg-neutral-500/15 text-neutral-700 dark:text-neutral-300`},event:{letter:`Ev`,className:`bg-neutral-500/15 text-neutral-700 dark:text-neutral-300`},operator:{letter:`Op`,className:`bg-neutral-500/15 text-neutral-700 dark:text-neutral-300`},value:{letter:`V`,className:`bg-neutral-500/15 text-neutral-700 dark:text-neutral-300`}};function bp({kind:e,className:t}){let n=yp[e]??yp.class;return(0,P.jsx)(`span`,{"aria-hidden":`true`,className:q(`inline-flex size-[18px] shrink-0 items-center justify-center rounded-[4px] font-mono text-[9.5px] font-semibold leading-none`,n.className,t),children:n.letter})}function xp({kind:e,className:t}){let n=yp[e]??yp.class;return(0,P.jsx)(vp,{variant:`outline`,className:q(`border-transparent font-mono`,n.className,t),children:J(`kind.${e}`)})}var Sp=qr(`__root__`);function Cp(){return Sp.useLoaderData()}function wp(e){return(0,v.useMemo)(()=>new Map((e?.types??[]).map(e=>[e.id,e])),[e])}function Tp(e){return(0,v.useMemo)(()=>{let t=new Map;for(let n of e?.types??[]){if(!n.source)continue;let e=n.source.split(`/`).pop()?.replace(/\.cs$/,``);t.has(n.source)&&e!==n.name||t.set(n.source,n.id)}return t},[e])}var Ep=e=>q(`flex h-8 items-center gap-2 rounded-md px-2 text-sm transition-colors`,e?`bg-accent font-medium text-accent-foreground`:`text-muted-foreground hover:bg-accent/50 hover:text-foreground`);function Dp(){let e=vi({select:e=>{let t=`/radiant-ecs/`.replace(/\/$/,``),n=e.location.pathname,r=(t&&n.startsWith(t+`/`)?n.slice(t.length):n).replace(/\/+$/,``)||`/`,i=r.startsWith(`/guides/`)?lf[r.slice(8)]:void 0;return i?`/guides/${i}`:r}}),[t,n]=(0,v.useState)(e.startsWith(`/api`)?`api`:`guides`),r=(0,v.useRef)(null);return(0,v.useEffect)(()=>n(e.startsWith(`/api`)?`api`:`guides`),[e]),(0,v.useEffect)(()=>{r.current?.querySelector(`[data-active=true]`)?.scrollIntoView({block:`center`})},[t]),(0,P.jsxs)(`div`,{className:`flex h-full flex-col`,children:[(0,P.jsx)(`div`,{className:`p-3 pb-2`,children:(0,P.jsx)(`div`,{className:`grid grid-cols-2 rounded-lg bg-muted p-0.5 text-sm`,role:`tablist`,children:[`guides`,`api`].map(e=>(0,P.jsx)(`button`,{role:`tab`,"aria-selected":t===e,onClick:()=>n(e),className:q(`rounded-md py-1 font-medium transition-colors`,t===e?`bg-background text-foreground shadow-sm`:`text-muted-foreground hover:text-foreground`),children:J(e===`guides`?`nav.guides`:`nav.api`)},e))})}),t===`guides`?(0,P.jsx)(of,{className:`min-h-0 flex-1`,viewportRef:r,children:(0,P.jsx)(Op,{pathname:e})}):(0,P.jsx)(kp,{pathname:e,viewportRef:r})]})}function Op({pathname:e}){return(0,P.jsx)(`nav`,{className:`flex flex-col gap-5 px-3 pt-2 pb-8`,children:op.map(t=>(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`p`,{className:`mb-1 px-2 text-xs font-medium text-muted-foreground/80`,children:J(t.title)}),t.guides.map(t=>{let n=e===`/guides/${t.slug}`;return(0,P.jsx)(F,{to:`/guides/$slug`,params:{slug:t.slug},className:Ep(n),"data-active":n,children:(0,P.jsx)(`span`,{className:`truncate`,children:t.navTitle})},t.slug)})]},t.title))})}function kp({pathname:e,viewportRef:t}){let n=Cp(),r=wp(n),[i,a]=(0,v.useState)(``),o=i.trim().toLowerCase(),s=e.startsWith(`/api/`)?decodeURIComponent(e.slice(5)):null,c=(0,v.useMemo)(()=>(n?.groups??[]).map(e=>({...e,areas:e.areas.map(e=>({...e,types:e.types.map(e=>r.get(e)).filter(e=>!!e&&(!o||e.name.toLowerCase().includes(o)))})).filter(e=>e.types.length>0)})).filter(e=>e.areas.length>0),[n,r,o]);return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`div`,{className:`relative px-3 pb-2`,children:[(0,P.jsx)(na,{className:`pointer-events-none absolute top-2 left-5.5 size-4 text-muted-foreground`}),(0,P.jsx)(af,{value:i,onChange:e=>a(e.target.value),placeholder:J(`nav.filterTypes`),className:`h-8 pl-8 text-sm`})]}),(0,P.jsx)(of,{className:`min-h-0 flex-1`,viewportRef:t,children:(0,P.jsxs)(`nav`,{className:`flex flex-col gap-1 px-3 pb-8`,children:[(0,P.jsx)(F,{to:`/api`,className:Ep(e===`/api`),"data-active":e===`/api`,children:J(`reference.title`)}),o&&c.length===0&&(0,P.jsx)(`p`,{className:`px-2 py-4 text-sm text-muted-foreground`,children:J(`nav.noTypes`,{query:i})}),c.map(e=>{let t=e.areas.some(e=>e.types.some(e=>e.id===s));return(0,P.jsxs)(Mu,{defaultOpen:!!o||t||e.id===`core`,children:[(0,P.jsxs)(Nu,{className:`group flex h-8 w-full items-center gap-1.5 rounded-md px-2 text-sm font-medium hover:bg-accent/50`,children:[(0,P.jsx)(Wi,{className:`size-3.5 text-muted-foreground transition-transform group-data-[state=open]:rotate-90`}),e.title,(0,P.jsx)(`span`,{className:`ml-auto text-xs font-normal text-muted-foreground`,children:e.areas.reduce((e,t)=>e+t.types.length,0)})]}),(0,P.jsx)(Pu,{className:`ml-3.5 border-l pl-2`,children:e.areas.map(e=>(0,P.jsxs)(`div`,{className:`py-1`,children:[e.title&&(0,P.jsx)(`p`,{className:`px-2 pt-1 pb-0.5 text-[11px] font-medium tracking-wide text-muted-foreground/80 uppercase`,children:e.title}),e.types.map(e=>{let t=e.id===s;return(0,P.jsxs)(F,{to:`/api/$typeId`,params:{typeId:e.id},className:q(Ep(t),`h-7`),"data-active":t,children:[(0,P.jsx)(bp,{kind:e.kind}),(0,P.jsx)(`span`,{className:`truncate font-mono text-[13px]`,children:e.name})]},e.id)})]},e.id))})]},`${e.id}:${o?`filtered`:`all`}`)})]})})]})}function Ap(){return(0,P.jsxs)(`div`,{className:`mx-auto flex w-full max-w-[96rem] px-4 md:px-6`,children:[(0,P.jsx)(`aside`,{className:`sticky top-14 hidden h-[calc(100svh-3.5rem)] w-64 shrink-0 border-r md:block`,children:(0,P.jsx)(Dp,{})}),(0,P.jsx)(`div`,{className:`min-w-0 flex-1`,children:(0,P.jsx)(ci,{})})]})}var jp=gp(`inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,{variants:{variant:{default:`bg-primary text-primary-foreground shadow-xs hover:bg-primary/90`,outline:`border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:hover:bg-input/50`,secondary:`bg-secondary text-secondary-foreground hover:bg-secondary/80`,ghost:`hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50`,link:`text-primary underline-offset-4 hover:underline`},size:{default:`h-9 px-4 py-2 has-[>svg]:px-3`,sm:`h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5`,lg:`h-10 rounded-md px-6 has-[>svg]:px-4`,icon:`size-9`,"icon-sm":`size-8`}},defaultVariants:{variant:`default`,size:`default`}});function Mp({className:e,variant:t,size:n,asChild:r=!1,...i}){let a=r?ka:`button`;return(0,P.jsx)(a,{"data-slot":`button`,className:q(jp({variant:t,size:n,className:e})),...i})}function Np(){return(0,P.jsxs)(`div`,{className:`mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-24 text-center`,children:[(0,P.jsx)(`p`,{className:`font-mono text-sm text-muted-foreground`,children:`404`}),(0,P.jsx)(`h1`,{className:`text-2xl font-semibold tracking-tight`,children:J(`error.notFound`)}),(0,P.jsx)(`p`,{className:`text-muted-foreground`,children:J(`error.notFoundBody`)}),(0,P.jsx)(Mp,{asChild:!0,variant:`outline`,children:(0,P.jsx)(F,{to:`/`,children:J(`error.home`)})})]})}var Pp=1,Fp=.9,Ip=.8,Lp=.17,Rp=.1,zp=.999,Bp=.9999,Vp=.99,Hp=/[\\\/_+.#"@\[\(\{&]/,Up=/[\\\/_+.#"@\[\(\{&]/g,Wp=/[\s-]/,Gp=/[\s-]/g;function Kp(e,t,n,r,i,a,o){if(a===t.length)return i===e.length?Pp:Vp;var s=`${i},${a}`;if(o[s]!==void 0)return o[s];for(var c=r.charAt(a),l=n.indexOf(c,i),u=0,d,f,p,m;l>=0;)d=Kp(e,t,n,r,l+1,a+1,o),d>u&&(l===i?d*=Pp:Hp.test(e.charAt(l-1))?(d*=Ip,p=e.slice(i,l-1).match(Up),p&&i>0&&(d*=zp**+p.length)):Wp.test(e.charAt(l-1))?(d*=Fp,m=e.slice(i,l-1).match(Gp),m&&i>0&&(d*=zp**+m.length)):(d*=Lp,i>0&&(d*=zp**+(l-i))),e.charAt(l)!==t.charAt(a)&&(d*=Bp)),(d<Rp&&n.charAt(l-1)===r.charAt(a+1)||r.charAt(a+1)===r.charAt(a)&&n.charAt(l-1)!==r.charAt(a))&&(f=Kp(e,t,n,r,l+1,a+2,o),f*Rp>d&&(d=f*Rp)),d>u&&(u=d),l=n.indexOf(c,l+1);return o[s]=u,u}function qp(e){return e.toLowerCase().replace(Gp,` `)}function Jp(e,t,n){return e=n&&n.length>0?`${e+` `+n.join(` `)}`:e,Kp(e,t,qp(e),qp(t),0,0,{})}var Yp=`[cmdk-group=""]`,Xp=`[cmdk-group-items=""]`,Zp=`[cmdk-group-heading=""]`,Qp=`[cmdk-item=""]`,$p=`${Qp}:not([aria-disabled="true"])`,em=`cmdk-item-select`,tm=`data-value`,nm=(e,t,n)=>Jp(e,t,n),rm=v.createContext(void 0),im=()=>v.useContext(rm),am=v.createContext(void 0),om=()=>v.useContext(am),sm=v.createContext(void 0),cm=v.forwardRef((e,t)=>{let n=Sm(()=>({search:``,value:e.value??e.defaultValue??``,selectedItemId:void 0,filtered:{count:0,items:new Map,groups:new Set}})),r=Sm(()=>new Set),i=Sm(()=>new Map),a=Sm(()=>new Map),o=Sm(()=>new Set),s=bm(e),{label:c,children:l,value:u,onValueChange:d,filter:f,shouldFilter:p,loop:m,disablePointerSelection:h=!1,vimBindings:g=!0,..._}=e,y=Fo(),b=Fo(),x=Fo(),S=v.useRef(null),C=Tm();xm(()=>{if(u!==void 0){let e=u.trim();n.current.value=e,w.emit()}},[u]),xm(()=>{C(6,te)},[]);let w=v.useMemo(()=>({subscribe:e=>(o.current.add(e),()=>o.current.delete(e)),snapshot:()=>n.current,setState:(e,t,r)=>{var i,a,o;if(!Object.is(n.current[e],t)){if(n.current[e]=t,e===`search`)ee(),D(),C(1,O);else if(e===`value`){if(document.activeElement.hasAttribute(`cmdk-input`)||document.activeElement.hasAttribute(`cmdk-root`)){let e=document.getElementById(x);e?e.focus():(i=document.getElementById(y))==null||i.focus()}if(C(7,()=>{n.current.selectedItemId=ne()?.id,w.emit()}),r||C(5,te),s.current?.value!==void 0){let e=t??``;(o=(a=s.current).onValueChange)==null||o.call(a,e);return}}w.emit()}},emit:()=>{o.current.forEach(e=>e())}}),[]),T=v.useMemo(()=>({value:(e,t,r)=>{t!==a.current.get(e)?.value&&(a.current.set(e,{value:t,keywords:r}),n.current.filtered.items.set(e,E(t,r)),C(2,()=>{D(),w.emit()}))},item:(e,t)=>(r.current.add(e),t&&(i.current.has(t)?i.current.get(t).add(e):i.current.set(t,new Set([e]))),C(3,()=>{ee(),D(),n.current.value||O(),w.emit()}),()=>{a.current.delete(e),r.current.delete(e),n.current.filtered.items.delete(e);let t=ne();C(4,()=>{ee(),t?.getAttribute(`id`)===e&&O(),w.emit()})}),group:e=>(i.current.has(e)||i.current.set(e,new Set),()=>{a.current.delete(e),i.current.delete(e)}),filter:()=>s.current.shouldFilter,label:c||e[`aria-label`],getDisablePointerSelection:()=>s.current.disablePointerSelection,listId:y,inputId:x,labelId:b,listInnerRef:S}),[]);function E(e,t){let r=s.current?.filter??nm;return e?r(e,n.current.search,t):0}function D(){if(!n.current.search||s.current.shouldFilter===!1)return;let e=n.current.filtered.items,t=[];n.current.filtered.groups.forEach(n=>{let r=i.current.get(n),a=0;r.forEach(t=>{let n=e.get(t);a=Math.max(n,a)}),t.push([n,a])});let r=S.current;k().sort((t,n)=>{let r=t.getAttribute(`id`),i=n.getAttribute(`id`);return(e.get(i)??0)-(e.get(r)??0)}).forEach(e=>{let t=e.closest(Xp);t?t.appendChild(e.parentElement===t?e:e.closest(`${Xp} > *`)):r.appendChild(e.parentElement===r?e:e.closest(`${Xp} > *`))}),t.sort((e,t)=>t[1]-e[1]).forEach(e=>{let t=S.current?.querySelector(`${Yp}[${tm}="${encodeURIComponent(e[0])}"]`);t?.parentElement.appendChild(t)})}function O(){let e=k().find(e=>e.getAttribute(`aria-disabled`)!==`true`)?.getAttribute(tm);w.setState(`value`,e||void 0)}function ee(){if(!n.current.search||s.current.shouldFilter===!1){n.current.filtered.count=r.current.size;return}n.current.filtered.groups=new Set;let e=0;for(let t of r.current){let r=E(a.current.get(t)?.value??``,a.current.get(t)?.keywords??[]);n.current.filtered.items.set(t,r),r>0&&e++}for(let[e,t]of i.current)for(let r of t)if(n.current.filtered.items.get(r)>0){n.current.filtered.groups.add(e);break}n.current.filtered.count=e}function te(){var e;let t=ne();t&&(t.parentElement?.firstChild===t&&((e=t.closest(Yp)?.querySelector(Zp))==null||e.scrollIntoView({block:`nearest`})),t.scrollIntoView({block:`nearest`}))}function ne(){return S.current?.querySelector(`${Qp}[aria-selected="true"]`)}function k(){return Array.from(S.current?.querySelectorAll($p)||[])}function re(e){let t=k()[e];t&&w.setState(`value`,t.getAttribute(tm))}function ie(e){var t;let n=ne(),r=k(),i=r.findIndex(e=>e===n),a=r[i+e];(t=s.current)!=null&&t.loop&&(a=i+e<0?r[r.length-1]:i+e===r.length?r[0]:r[i+e]),a&&w.setState(`value`,a.getAttribute(tm))}function ae(e){let t=ne()?.closest(Yp),n;for(;t&&!n;)t=e>0?vm(t,Yp):ym(t,Yp),n=t?.querySelector($p);n?w.setState(`value`,n.getAttribute(tm)):ie(e)}let A=()=>re(k().length-1),oe=e=>{e.preventDefault(),e.metaKey?A():e.altKey?ae(1):ie(1)},se=e=>{e.preventDefault(),e.metaKey?re(0):e.altKey?ae(-1):ie(-1)};return v.createElement(Ka.div,{ref:t,tabIndex:-1,..._,"cmdk-root":``,onKeyDown:e=>{var t;(t=_.onKeyDown)==null||t.call(_,e);let n=e.nativeEvent.isComposing||e.keyCode===229;if(!(e.defaultPrevented||n))switch(e.key){case`n`:case`j`:g&&e.ctrlKey&&oe(e);break;case`ArrowDown`:oe(e);break;case`p`:case`k`:g&&e.ctrlKey&&se(e);break;case`ArrowUp`:se(e);break;case`Home`:e.preventDefault(),re(0);break;case`End`:e.preventDefault(),A();break;case`Enter`:{e.preventDefault();let t=ne();if(t){let e=new Event(em);t.dispatchEvent(e)}}}}},v.createElement(`label`,{"cmdk-label":``,htmlFor:T.inputId,id:T.labelId,style:Om},c),Dm(e,e=>v.createElement(am.Provider,{value:w},v.createElement(rm.Provider,{value:T},e))))}),lm=v.forwardRef((e,t)=>{let n=Fo(),r=v.useRef(null),i=v.useContext(sm),a=im(),o=bm(e),s=o.current?.forceMount??i?.forceMount;xm(()=>{if(!s)return a.item(n,i?.id)},[s]);let c=wm(n,r,[e.value,e.children,r],e.keywords),l=om(),u=Cm(e=>e.value&&e.value===c.current),d=Cm(e=>s||a.filter()===!1?!0:!e.search||e.filtered.items.get(n)>0);v.useEffect(()=>{let t=r.current;if(t&&!e.disabled)return t.addEventListener(em,f),()=>t.removeEventListener(em,f)},[d,e.onSelect,e.disabled]);function f(){var e,t;p(),(t=(e=o.current).onSelect)==null||t.call(e,c.current)}function p(){l.setState(`value`,c.current,!0)}if(!d)return null;let{disabled:m,value:h,onSelect:g,forceMount:_,keywords:y,...b}=e;return v.createElement(Ka.div,{ref:Ca(r,t),...b,id:n,"cmdk-item":``,role:`option`,"aria-disabled":!!m,"aria-selected":!!u,"data-disabled":!!m,"data-selected":!!u,onPointerMove:m||a.getDisablePointerSelection()?void 0:p,onClick:m?void 0:f},e.children)}),um=v.forwardRef((e,t)=>{let{heading:n,children:r,forceMount:i,...a}=e,o=Fo(),s=v.useRef(null),c=v.useRef(null),l=Fo(),u=im(),d=Cm(e=>i||u.filter()===!1?!0:!e.search||e.filtered.groups.has(o));xm(()=>u.group(o),[]),wm(o,s,[e.value,e.heading,c]);let f=v.useMemo(()=>({id:o,forceMount:i}),[i]);return v.createElement(Ka.div,{ref:Ca(s,t),...a,"cmdk-group":``,role:`presentation`,hidden:!d||void 0},n&&v.createElement(`div`,{ref:c,"cmdk-group-heading":``,"aria-hidden":!0,id:l},n),Dm(e,e=>v.createElement(`div`,{"cmdk-group-items":``,role:`group`,"aria-labelledby":n?l:void 0},v.createElement(sm.Provider,{value:f},e))))}),dm=v.forwardRef((e,t)=>{let{alwaysRender:n,...r}=e,i=v.useRef(null),a=Cm(e=>!e.search);return!n&&!a?null:v.createElement(Ka.div,{ref:Ca(i,t),...r,"cmdk-separator":``,role:`separator`})}),fm=v.forwardRef((e,t)=>{let{onValueChange:n,...r}=e,i=e.value!=null,a=om(),o=Cm(e=>e.search),s=Cm(e=>e.selectedItemId),c=im();return v.useEffect(()=>{e.value!=null&&a.setState(`search`,e.value)},[e.value]),v.createElement(Ka.input,{ref:t,...r,"cmdk-input":``,autoComplete:`off`,autoCorrect:`off`,spellCheck:!1,"aria-autocomplete":`list`,role:`combobox`,"aria-expanded":!0,"aria-controls":c.listId,"aria-labelledby":c.labelId,"aria-activedescendant":s,id:c.inputId,type:`text`,value:i?e.value:o,onChange:e=>{i||a.setState(`search`,e.target.value),n?.(e.target.value)}})}),pm=v.forwardRef((e,t)=>{let{children:n,label:r=`Suggestions`,...i}=e,a=v.useRef(null),o=v.useRef(null),s=Cm(e=>e.selectedItemId),c=im();return v.useEffect(()=>{if(o.current&&a.current){let e=o.current,t=a.current,n,r=new ResizeObserver(()=>{n=requestAnimationFrame(()=>{let n=e.offsetHeight;t.style.setProperty(`--cmdk-list-height`,n.toFixed(1)+`px`)})});return r.observe(e),()=>{cancelAnimationFrame(n),r.unobserve(e)}}},[]),v.createElement(Ka.div,{ref:Ca(a,t),...i,"cmdk-list":``,role:`listbox`,tabIndex:-1,"aria-activedescendant":s,"aria-label":r,id:c.listId},Dm(e,e=>v.createElement(`div`,{ref:Ca(o,c.listInnerRef),"cmdk-list-sizer":``},e)))}),mm=v.forwardRef((e,t)=>{let{open:n,onOpenChange:r,overlayClassName:i,contentClassName:a,container:o,...s}=e;return v.createElement(vl,{open:n,onOpenChange:r},v.createElement(wl,{container:o},v.createElement(El,{"cmdk-overlay":``,className:i}),v.createElement(Al,{"aria-label":e.label,"cmdk-dialog":``,className:a},v.createElement(cm,{ref:t,...s}))))}),hm=v.forwardRef((e,t)=>Cm(e=>e.filtered.count===0)?v.createElement(Ka.div,{ref:t,...e,"cmdk-empty":``,role:`presentation`}):null),gm=v.forwardRef((e,t)=>{let{progress:n,children:r,label:i=`Loading...`,...a}=e;return v.createElement(Ka.div,{ref:t,...a,"cmdk-loading":``,role:`progressbar`,"aria-valuenow":n,"aria-valuemin":0,"aria-valuemax":100,"aria-label":i},Dm(e,e=>v.createElement(`div`,{"aria-hidden":!0},e)))}),_m=Object.assign(cm,{List:pm,Item:lm,Input:fm,Group:um,Separator:dm,Dialog:mm,Empty:hm,Loading:gm});function vm(e,t){let n=e.nextElementSibling;for(;n;){if(n.matches(t))return n;n=n.nextElementSibling}}function ym(e,t){let n=e.previousElementSibling;for(;n;){if(n.matches(t))return n;n=n.previousElementSibling}}function bm(e){let t=v.useRef(e);return xm(()=>{t.current=e}),t}var xm=typeof window>`u`?v.useEffect:v.useLayoutEffect;function Sm(e){let t=v.useRef();return t.current===void 0&&(t.current=e()),t}function Cm(e){let t=om(),n=()=>e(t.snapshot());return v.useSyncExternalStore(t.subscribe,n,n)}function wm(e,t,n,r=[]){let i=v.useRef(),a=im();return xm(()=>{var o;let s=(()=>{for(let e of n){if(typeof e==`string`)return e.trim();if(typeof e==`object`&&`current`in e)return e.current?e.current.textContent?.trim():i.current}})(),c=r.map(e=>e.trim());a.value(e,s,c),(o=t.current)==null||o.setAttribute(tm,s),i.current=s}),i}var Tm=()=>{let[e,t]=v.useState(),n=Sm(()=>new Map);return xm(()=>{n.current.forEach(e=>e()),n.current=new Map},[e]),(e,r)=>{n.current.set(e,r),t({})}};function Em(e){let t=e.type;return typeof t==`function`?t(e.props):`render`in t?t.render(e.props):e}function Dm({asChild:e,children:t},n){return e&&v.isValidElement(t)?v.cloneElement(Em(t),{ref:t.ref},n(t.props.children)):n(t)}var Om={position:`absolute`,width:`1px`,height:`1px`,padding:`0`,margin:`-1px`,overflow:`hidden`,clip:`rect(0, 0, 0, 0)`,whiteSpace:`nowrap`,borderWidth:`0`};function km({className:e,...t}){return(0,P.jsx)(_m,{"data-slot":`command`,className:q(`flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground`,e),...t})}function Am({className:e,...t}){return(0,P.jsxs)(`div`,{"data-slot":`command-input-wrapper`,className:`flex h-12 items-center gap-2 border-b px-3`,children:[(0,P.jsx)(pa,{className:`size-4 shrink-0 opacity-50`}),(0,P.jsx)(_m.Input,{"data-slot":`command-input`,className:q(`flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50`,e),...t})]})}function jm({className:e,...t}){return(0,P.jsx)(_m.List,{"data-slot":`command-list`,className:q(`max-h-[min(60vh,28rem)] scroll-py-1 overflow-x-hidden overflow-y-auto scrollbar-thin`,e),...t})}function Mm(e){return(0,P.jsx)(_m.Empty,{"data-slot":`command-empty`,className:`py-8 text-center text-sm text-muted-foreground`,...e})}function Nm({className:e,...t}){return(0,P.jsx)(_m.Group,{"data-slot":`command-group`,className:q(`overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground`,e),...t})}function Pm({className:e,...t}){return(0,P.jsx)(_m.Item,{"data-slot":`command-item`,className:q(`relative flex cursor-default select-none items-center gap-2.5 rounded-sm px-2 py-1.5 text-sm outline-hidden data-[disabled=true]:pointer-events-none data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,e),...t})}function Fm(e){return(0,P.jsx)(vl,{"data-slot":`dialog`,...e})}function Im({className:e,...t}){return(0,P.jsx)(El,{"data-slot":`dialog-overlay`,className:q(`fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0`,e),...t})}function Lm({className:e,children:t,showCloseButton:n=!0,closeLabel:r,...i}){return(0,P.jsxs)(wl,{children:[(0,P.jsx)(Im,{}),(0,P.jsxs)(Al,{"data-slot":`dialog-content`,className:q(`fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background p-6 shadow-lg duration-200 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:max-w-lg`,e),...i,children:[t,n&&(0,P.jsxs)(Ll,{className:`absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring [&_svg]:size-4`,children:[(0,P.jsx)(va,{}),r&&(0,P.jsx)(`span`,{className:`sr-only`,children:r})]})]})]})}function Rm({className:e,...t}){return(0,P.jsx)(Pl,{"data-slot":`dialog-title`,className:q(`text-lg font-semibold leading-none`,e),...t})}function zm({className:e,...t}){return(0,P.jsx)(Fl,{"data-slot":`dialog-description`,className:q(`text-sm text-muted-foreground`,e),...t})}function Bm({className:e,...t}){return(0,P.jsx)(`kbd`,{"data-slot":`kbd`,className:q(`pointer-events-none inline-flex h-5 min-w-5 select-none items-center justify-center gap-1 rounded-sm border bg-muted px-1 font-sans text-[0.7rem] font-medium text-muted-foreground`,e),...t})}var Vm=`/radiant-ecs/generated/`,Hm=null,Um=null,Wm=new Map;async function Gm(e){let t=await fetch(Vm+e,{cache:`no-cache`});return!t.ok||!t.headers.get(`content-type`)?.includes(`json`)?null:await t.json()}function Km(){return Hm??=Gm(`index.json`).catch(()=>null),Hm}function qm(e){let t=Wm.get(e);return t||(t=Gm(`types/${encodeURIComponent(e)}.json`).catch(()=>null),Wm.set(e,t)),t}function Jm(){return Um??=Gm(`search.json`).then(e=>e??[]),Um}function Ym(e,t){e?.repository}var Xm=(0,v.createContext)(null),Zm=e=>e instanceof HTMLElement&&(e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName));function Qm({children:e}){let[t,n]=(0,v.useState)(!1);(0,v.useEffect)(()=>{let e=e=>{(e.key===`k`&&(e.metaKey||e.ctrlKey)||e.key===`/`&&!Zm(e.target))&&(e.preventDefault(),n(e=>!e))};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]);let r=(0,v.useMemo)(()=>({open:t,setOpen:n}),[t]);return(0,P.jsx)(Xm.Provider,{value:r,children:e})}function $m(){let e=(0,v.useContext)(Xm);if(!e)throw Error(`useSearch must be used inside SearchProvider`);return e}function eh(e,t,n){let r=e.toLowerCase(),i=t?.toLowerCase()??``,a=0;for(let e of n)if(r===e)a+=100;else if(r.startsWith(e))a+=70-Math.min(r.length-e.length,30);else if(r.includes(e))a+=40-Math.min(r.indexOf(e),20);else if(i.includes(e))a+=10;else return 0;return a}var th=e=>e.toLowerCase().split(/\s+/).filter(Boolean),nh=(e,t)=>e.filter(e=>e.score>0).sort((e,t)=>t.score-e.score).slice(0,t);function rh(e,t,n=6){let r=th(t),i=[];for(let t of e){i.push({guide:t,text:t.title,score:eh(t.title,t.description,r)*1.2});for(let e of t.headings)i.push({guide:t,headingId:e.id,text:e.text,score:eh(e.text,t.title,r)*.8})}return nh(i,n)}function ih(e,t,n=8){let r=th(t);return nh(e.map(e=>({type:e,score:eh(e.name,e.summary,r)})),n)}function ah(e,t,n,r=20){let i=n.lastIndexOf(`.`),a=i>0?n.slice(0,i).toLowerCase():null,o=th(i>0?n.slice(i+1):n);return o.length===0&&!a?[]:nh(e.map(e=>{let n=t.get(e.t)?.name??e.t;return a&&!n.toLowerCase().includes(a)?{entry:e,typeName:n,score:0}:{entry:e,typeName:n,score:o.length===0?1:eh(e.n,e.s,o)}}),r)}var oh=[`ECS`,`System`,`Scene`,`Renderer`,`Inspector`,`Material`];function sh(){let{open:e,setOpen:t}=$m(),n=jr(),r=Cp(),i=wp(r),[a,o]=(0,v.useState)(``),[s,c]=(0,v.useState)(null);(0,v.useEffect)(()=>{e&&!s&&Jm().then(c,()=>c([])),e||o(``)},[e,s]),(0,v.useEffect)(()=>c(null),[r]);let l=a.trim(),u=(0,v.useMemo)(()=>l?{guides:rh(sp,l),types:ih(r?.types??[],l),members:s?ah(s,i,l):[]}:null,[l,r,i,s]),d=e=>{t(!1),e()},f=(e,t)=>d(()=>n({to:`/api/$typeId`,params:{typeId:e},hash:t})),p=(e,t)=>d(()=>n({to:`/guides/$slug`,params:{slug:e},hash:t}));return(0,P.jsx)(Fm,{open:e,onOpenChange:t,children:(0,P.jsxs)(Lm,{showCloseButton:!1,className:`top-[15%] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-xl`,children:[(0,P.jsx)(Rm,{className:`sr-only`,children:J(`search.title`)}),(0,P.jsx)(zm,{className:`sr-only`,children:J(`search.placeholder`)}),(0,P.jsxs)(km,{shouldFilter:!1,loop:!0,children:[(0,P.jsx)(Am,{value:a,onValueChange:o,placeholder:J(`search.placeholder`)}),(0,P.jsx)(jm,{children:u?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Mm,{children:s?J(`search.empty`,{query:l}):J(`search.loading`)}),u.types.length>0&&(0,P.jsx)(Nm,{heading:J(`search.types`),children:u.types.map(({type:e})=>(0,P.jsxs)(Pm,{value:`type:${e.id}`,onSelect:()=>f(e.id),children:[(0,P.jsx)(bp,{kind:e.kind}),(0,P.jsx)(`span`,{className:`font-mono`,children:e.name}),e.summary&&(0,P.jsx)(`span`,{className:`truncate text-xs text-muted-foreground`,children:e.summary})]},e.id))}),u.members.length>0&&(0,P.jsx)(Nm,{heading:J(`search.members`),children:u.members.map(({entry:e,typeName:t})=>(0,P.jsxs)(Pm,{value:`member:${e.t}#${e.a}`,onSelect:()=>f(e.t,e.a),children:[(0,P.jsx)(bp,{kind:e.k}),(0,P.jsxs)(`span`,{className:`shrink-0 font-mono`,children:[(0,P.jsxs)(`span`,{className:`text-muted-foreground`,children:[t,`.`]}),e.n]}),e.s&&(0,P.jsx)(`span`,{className:`truncate text-xs text-muted-foreground`,children:e.s})]},`${e.t}#${e.a}`))}),u.guides.length>0&&(0,P.jsx)(Nm,{heading:J(`search.guides`),children:u.guides.map(e=>(0,P.jsxs)(Pm,{value:`guide:${e.guide.slug}#${e.headingId??``}`,onSelect:()=>p(e.guide.slug,e.headingId),children:[e.headingId?(0,P.jsx)(ea,{className:`text-muted-foreground`}):(0,P.jsx)(Qi,{className:`text-muted-foreground`}),(0,P.jsx)(`span`,{className:`truncate`,children:e.text}),e.headingId&&(0,P.jsx)(`span`,{className:`ml-auto shrink-0 text-xs text-muted-foreground`,children:e.guide.title})]},`${e.guide.slug}#${e.headingId??``}`))})]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Nm,{heading:J(`search.guides`),children:sp.slice(0,5).map(e=>(0,P.jsxs)(Pm,{value:`guide:${e.slug}`,onSelect:()=>p(e.slug),children:[(0,P.jsx)(Qi,{className:`text-muted-foreground`}),e.title]},e.slug))}),(0,P.jsx)(Nm,{heading:J(`search.suggested`),children:oh.map(e=>i.get(e)).filter(e=>!!e).map(e=>(0,P.jsxs)(Pm,{value:`type:${e.id}`,onSelect:()=>f(e.id),children:[(0,P.jsx)(bp,{kind:e.kind}),(0,P.jsx)(`span`,{className:`font-mono`,children:e.name}),e.summary&&(0,P.jsx)(`span`,{className:`truncate text-xs text-muted-foreground`,children:e.summary})]},e.id))})]})}),(0,P.jsxs)(`div`,{className:`flex items-center gap-4 border-t px-3 py-2 text-xs text-muted-foreground`,children:[(0,P.jsxs)(`span`,{className:`flex items-center gap-1`,children:[(0,P.jsx)(Bm,{children:`↑`}),(0,P.jsx)(Bm,{children:`↓`}),` `,J(`search.navigate`)]}),(0,P.jsxs)(`span`,{className:`flex items-center gap-1`,children:[(0,P.jsx)(Bm,{children:`↵`}),` `,J(`search.select`)]}),(0,P.jsxs)(`span`,{className:`flex items-center gap-1`,children:[(0,P.jsx)(Bm,{children:`Esc`}),` `,J(`search.close`)]})]})]})]})})}function ch({className:e}){return(0,P.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,className:e,children:(0,P.jsx)(`path`,{d:`M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3`})})}function lh({className:e}){return(0,P.jsx)(`svg`,{viewBox:`620 185 290 285`,"aria-hidden":`true`,fill:`currentColor`,className:q(`size-6 shrink-0`,e),children:(0,P.jsx)(`path`,{d:`M758 193 747 309 688 323Z M766 254 783 311 902 322Z M841 332 782 350 771 462Z M627 333 746 346 761 403Z`})})}var uh=`radiant-docs-theme`,dh=`(prefers-color-scheme: dark)`;function fh(){try{let e=localStorage.getItem(uh);return e===`light`||e===`dark`||e===`system`?e:`dark`}catch{return`dark`}}function ph(e){let t=e===`dark`||e===`system`&&matchMedia(dh).matches;document.documentElement.classList.toggle(`dark`,t)}function mh(){let[e,t]=(0,v.useState)(fh);return(0,v.useEffect)(()=>{if(ph(e),e!==`system`)return;let t=matchMedia(dh),n=()=>ph(`system`);return t.addEventListener(`change`,n),()=>t.removeEventListener(`change`,n)},[e]),{preference:e,setPreference:(0,v.useCallback)(e=>{try{localStorage.setItem(uh,e)}catch{}t(e)},[])}}var hh=[`system`,`light`,`dark`],gh={system:`theme.system`,light:`theme.light`,dark:`theme.dark`};function _h(){let{preference:e,setPreference:t}=mh(),n=hh[(hh.indexOf(e)+1)%hh.length],r=e===`light`?ga:e===`dark`?ca:oa;return(0,P.jsx)(Mp,{variant:`ghost`,size:`icon-sm`,"aria-label":`${J(`theme.toggle`)}: ${J(gh[e])}`,title:J(gh[e]),onClick:()=>t(n),children:(0,P.jsx)(r,{})})}function vh(e){return(0,P.jsx)(vl,{"data-slot":`sheet`,...e})}function yh(e){return(0,P.jsx)(bl,{"data-slot":`sheet-trigger`,...e})}function bh({className:e,children:t,...n}){return(0,P.jsxs)(wl,{children:[(0,P.jsx)(El,{className:`fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0`}),(0,P.jsx)(Al,{"data-slot":`sheet-content`,className:q(`fixed inset-y-0 left-0 z-50 flex h-full w-3/4 max-w-xs flex-col border-r bg-background shadow-lg transition ease-in-out data-[state=closed]:animate-out data-[state=closed]:slide-out-to-left data-[state=closed]:duration-200 data-[state=open]:animate-in data-[state=open]:slide-in-from-left data-[state=open]:duration-300`,e),...n,children:t})]})}function xh({className:e,...t}){return(0,P.jsx)(Pl,{"data-slot":`sheet-title`,className:q(`font-semibold text-foreground`,e),...t})}function Sh(){return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(F,{to:`/guides/$slug`,params:{slug:`overview`},children:`Docs`}),(0,P.jsx)(F,{to:`/api`,children:`API`}),(0,P.jsx)(F,{to:`/game-hub`,activeProps:{"aria-current":`page`},children:`Demos`})]})}function Ch(){let[e,t]=(0,v.useState)(!1),n=(0,v.useRef)(null),r=$m(),i=vi({select:e=>e.location.pathname}),a=i===`/radiant-ecs/`||i===`/`;return(0,v.useEffect)(()=>{t(!1)},[i]),(0,v.useEffect)(()=>{if(!e)return;let r=e=>{e.key===`Escape`&&(t(!1),n.current?.focus())};return window.addEventListener(`keydown`,r),()=>window.removeEventListener(`keydown`,r)},[e]),(0,P.jsxs)(`header`,{className:a?`marketing-header home-header`:`marketing-header`,children:[(0,P.jsxs)(`div`,{className:`page-width marketing-header-inner`,children:[(0,P.jsxs)(F,{to:`/`,className:`marketing-wordmark`,"aria-label":`Radiant home`,children:[(0,P.jsx)(lh,{className:`size-7`}),`radiant.`]}),(0,P.jsx)(`nav`,{className:`desktop-navigation`,"aria-label":`Main navigation`,children:(0,P.jsx)(Sh,{})}),(0,P.jsxs)(`div`,{className:`header-actions`,children:[(0,P.jsxs)(`button`,{type:`button`,className:`marketing-search`,"aria-label":`Search documentation`,onClick:()=>{t(!1),r.setOpen(!0)},children:[(0,P.jsx)(pa,{size:18}),(0,P.jsx)(`span`,{children:`Search docs`})]}),(0,P.jsx)(F,{to:`/guides/$slug`,params:{slug:`getting-started`},hash:`open-radiant`,className:`header-start`,children:`Get Radiant`})]}),(0,P.jsx)(`button`,{ref:n,type:`button`,className:`mobile-menu-button`,"aria-label":e?`Close menu`:`Open menu`,"aria-expanded":e,"aria-controls":`marketing-mobile-menu`,onClick:()=>t(!e),children:e?(0,P.jsx)(va,{size:22}):(0,P.jsx)(ia,{size:22})})]}),e&&(0,P.jsxs)(`nav`,{id:`marketing-mobile-menu`,className:`mobile-navigation page-width`,"aria-label":`Mobile navigation`,children:[(0,P.jsx)(Sh,{}),(0,P.jsx)(F,{to:`/guides/$slug`,params:{slug:`getting-started`},hash:`open-radiant`,className:`mobile-start`,children:`Get Radiant`})]})]})}var wh=typeof navigator<`u`&&/Mac|iPhone|iPad/.test(navigator.platform);function Th(){let e=vi({select:e=>e.location.pathname});return/\/(guides|api)(\/|$)/.test(e)?(0,P.jsx)(Eh,{}):(0,P.jsx)(Ch,{})}function Eh(){let e=Cp(),{setOpen:t}=$m(),n=vi({select:e=>e.location.pathname}),r=sp[0]?.slug??`overview`,i=e=>q(`rounded-md px-3 py-1.5 transition-colors hover:text-foreground`,e?`text-foreground`:`text-muted-foreground`);return(0,P.jsx)(`header`,{className:`sticky top-0 z-40 w-full border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70`,children:(0,P.jsxs)(`div`,{className:`mx-auto flex h-14 w-full max-w-[96rem] items-center gap-2 px-4 md:px-6`,children:[(0,P.jsx)(Dh,{}),(0,P.jsxs)(F,{to:`/`,className:`mr-4 flex items-center gap-2`,children:[(0,P.jsx)(lh,{}),(0,P.jsx)(`span`,{className:`font-semibold tracking-tight`,children:J(`site.name`)}),(0,P.jsx)(`span`,{className:`hidden text-muted-foreground sm:inline`,children:J(`site.docs`)}),e?.meta.version&&(0,P.jsxs)(vp,{variant:`secondary`,className:`hidden font-mono sm:inline-flex`,children:[`v`,e.meta.version]})]}),(0,P.jsxs)(`nav`,{className:`hidden items-center gap-1 text-sm md:flex`,children:[(0,P.jsx)(F,{to:`/guides/$slug`,params:{slug:r},className:i(n.startsWith(`/guides`)),children:J(`nav.guides`)}),(0,P.jsx)(F,{to:`/api`,className:i(n.startsWith(`/api`)),children:J(`nav.api`)})]}),(0,P.jsxs)(`div`,{className:`ml-auto flex items-center gap-1`,children:[(0,P.jsxs)(Mp,{variant:`outline`,onClick:()=>t(!0),className:`hidden h-8 w-64 justify-between rounded-md bg-muted/50 px-3 font-normal text-muted-foreground shadow-none sm:flex`,children:[(0,P.jsxs)(`span`,{className:`flex items-center gap-2`,children:[(0,P.jsx)(pa,{className:`size-3.5`}),J(`search.open`)]}),(0,P.jsxs)(Bm,{children:[wh?`⌘`:`Ctrl`,` K`]})]}),(0,P.jsx)(Mp,{variant:`ghost`,size:`icon-sm`,className:`sm:hidden`,"aria-label":J(`search.title`),onClick:()=>t(!0),children:(0,P.jsx)(pa,{})}),e?.meta.repository?.url&&(0,P.jsx)(Mp,{asChild:!0,variant:`ghost`,size:`icon-sm`,children:(0,P.jsx)(`a`,{href:`https://github.com/lestercorderomurillo/radiant-ecs-sdk`,target:`_blank`,rel:`noreferrer`,"aria-label":J(`nav.github`),title:J(`nav.github`),children:(0,P.jsx)(ch,{className:`size-4`})})}),(0,P.jsx)(_h,{})]})]})})}function Dh(){return(0,P.jsxs)(vh,{children:[(0,P.jsx)(yh,{asChild:!0,children:(0,P.jsx)(Mp,{variant:`ghost`,size:`icon-sm`,className:`-ml-2 md:hidden`,"aria-label":J(`nav.openMenu`),children:(0,P.jsx)(ia,{})})}),(0,P.jsxs)(bh,{children:[(0,P.jsxs)(xh,{className:`flex h-14 items-center gap-2 border-b px-4`,children:[(0,P.jsx)(lh,{}),J(`site.name`)]}),(0,P.jsx)(Dp,{})]})]})}var Oh=`https://github.com/lestercorderomurillo/radiant-ecs-sdk`,kh=`0.14.0`,Ah=`${Oh}/releases/latest`;function jh({children:e=`Download Radiant`}){return(0,P.jsxs)(`a`,{className:`marketing-button`,href:Ah,children:[(0,P.jsx)(Xi,{size:17}),e]})}function Mh({slug:e,children:t}){return(0,P.jsx)(F,{to:`/guides/$slug`,params:{slug:e},className:`text-link`,children:t})}function Nh({children:e,className:t=``,delay:n=0}){let r=(0,v.useRef)(null);return(0,v.useEffect)(()=>{let e=r.current;if(!e||!(`IntersectionObserver`in window)||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let t=new IntersectionObserver(([r])=>{r.isIntersecting&&(e.animate([{opacity:.65,transform:`translateY(24px)`},{opacity:1,transform:`translateY(0)`}],{duration:650,delay:n,easing:`cubic-bezier(.16,1,.3,1)`,fill:`backwards`}),t.disconnect())},{threshold:.1});return t.observe(e),()=>t.disconnect()},[n]),(0,P.jsx)(`div`,{className:t,ref:r,children:e})}function Ph(){return(0,P.jsx)(`footer`,{className:`radiant-footer`,children:(0,P.jsxs)(`div`,{className:`page-width radiant-footer__inner`,children:[(0,P.jsxs)(`div`,{className:`radiant-footer__top`,children:[(0,P.jsxs)(F,{to:`/`,className:`radiant-footer__wordmark`,"aria-label":`Radiant home`,children:[(0,P.jsx)(lh,{className:`size-7`}),`radiant.`]}),(0,P.jsxs)(`nav`,{"aria-label":`Footer`,children:[(0,P.jsx)(F,{to:`/guides/$slug`,params:{slug:`getting-started`},children:`Docs`}),(0,P.jsx)(F,{to:`/solutions`,children:`Solutions`}),(0,P.jsx)(F,{to:`/pricing`,children:`Pricing`}),(0,P.jsx)(`a`,{href:Oh,children:`GitHub`}),(0,P.jsx)(`a`,{href:`${Oh}/releases`,children:`Releases`}),(0,P.jsx)(F,{to:`/sign-in`,children:`Sign in`}),(0,P.jsx)(F,{to:`/sign-up`,children:`Sign up`})]})]}),(0,P.jsxs)(`div`,{className:`radiant-footer__bottom`,children:[(0,P.jsx)(F,{to:`/api`,children:`C# API reference`}),(0,P.jsxs)(`p`,{children:[`© `,new Date().getFullYear(),` Radiant`]})]})]})})}function Fh(){let e=vi({select:e=>e.location.pathname}),t=/\/(guides|api)(\/|$)/.test(e);return(0,v.useEffect)(()=>{let n=e.replace(`/radiant-ecs/`,`/`).replace(/\/$/,``),r={"/pricing":`Pricing`,"/solutions":`Solutions`,"/game-hub":`Demos`,"/sign-in":`Sign in`,"/sign-up":`Sign up`};document.title=t?`Radiant Docs`:r[n]?`${r[n]} | Radiant`:`Radiant | A C# game engine for 2D and 3D`},[e,t]),(0,P.jsxs)(Qm,{children:[(0,P.jsx)(`a`,{href:`#content`,className:`sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2`,children:J(`site.skipToContent`)}),(0,P.jsxs)(`div`,{className:`relative flex min-h-svh flex-col`,children:[(0,P.jsx)(Th,{}),(0,P.jsx)(`main`,{className:`flex-1`,children:(0,P.jsx)(ci,{})}),!t&&(0,P.jsx)(Ph,{})]}),(0,P.jsx)(sh,{})]})}function Ih(e){let[t,n]=(0,v.useState)(null),r=e.join(`|`);return(0,v.useEffect)(()=>{if(e.length===0)return;let t=()=>{let t=e[0];for(let n of e){let e=document.getElementById(n);if(e){if(e.getBoundingClientRect().top-96<=0)t=n;else break}}n(t)};return t(),window.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t),()=>{window.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t)}},[r]),t}function Lh({items:e}){let t=Ih(e.map(e=>e.id));return e.length===0?null:(0,P.jsxs)(`nav`,{"aria-label":J(`toc.title`),className:`flex flex-col gap-2 text-sm`,children:[(0,P.jsx)(`p`,{className:`font-medium`,children:J(`toc.title`)}),(0,P.jsx)(`ul`,{className:`flex flex-col gap-0.5 border-l`,children:e.map(e=>(0,P.jsx)(`li`,{children:(0,P.jsx)(`a`,{href:`#${e.id}`,className:q(`-ml-px block break-words border-l py-1 leading-relaxed text-muted-foreground transition-colors hover:text-foreground`,e.depth<=2?`pl-3`:`pl-6 text-[13px]`,t===e.id?`border-brand font-medium text-foreground`:`border-transparent`),children:e.text})},e.id))})]})}function Rh({toc:e,children:t}){return(0,P.jsxs)(`div`,{className:`flex gap-10 md:pl-8 lg:pl-12`,children:[(0,P.jsx)(`article`,{id:`content`,className:`min-w-0 flex-1 py-8 lg:py-10`,children:(0,P.jsx)(`div`,{className:`mx-auto max-w-3xl`,children:t})}),(0,P.jsx)(`aside`,{className:`sticky top-14 hidden h-[calc(100svh-3.5rem)] w-60 shrink-0 overflow-y-auto py-10 pr-2 scrollbar-thin xl:block`,children:(0,P.jsx)(Lh,{items:e})})]})}function zh(e,t){let n=t||{};return(e[e.length-1]===``?[...e,``]:e).join((n.padRight?` `:``)+`,`+(n.padLeft===!1?``:` `)).trim()}var Bh=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Vh=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Hh={};function Uh(e,t){return((t||Hh).jsx?Vh:Bh).test(e)}var Wh=/[ \t\n\f\r]/g;function Gh(e){return typeof e==`object`?e.type===`text`&&Kh(e.value):Kh(e)}function Kh(e){return e.replace(Wh,``)===``}var qh=class{constructor(e,t,n){this.normal=t,this.property=e,n&&(this.space=n)}};qh.prototype.normal={},qh.prototype.property={},qh.prototype.space=void 0;function Jh(e,t){let n={},r={};for(let t of e)Object.assign(n,t.property),Object.assign(r,t.normal);return new qh(n,r,t)}function Yh(e){return e.toLowerCase()}var Xh=class{constructor(e,t){this.attribute=t,this.property=e}};Xh.prototype.attribute=``,Xh.prototype.booleanish=!1,Xh.prototype.boolean=!1,Xh.prototype.commaOrSpaceSeparated=!1,Xh.prototype.commaSeparated=!1,Xh.prototype.defined=!1,Xh.prototype.mustUseProperty=!1,Xh.prototype.number=!1,Xh.prototype.overloadedBoolean=!1,Xh.prototype.property=``,Xh.prototype.spaceSeparated=!1,Xh.prototype.space=void 0;var Zh=s({boolean:()=>X,booleanish:()=>$h,commaOrSpaceSeparated:()=>rg,commaSeparated:()=>ng,number:()=>Z,overloadedBoolean:()=>eg,spaceSeparated:()=>tg}),Qh=0,X=ig(),$h=ig(),eg=ig(),Z=ig(),tg=ig(),ng=ig(),rg=ig();function ig(){return 2**++Qh}var ag=Object.keys(Zh),og=class extends Xh{constructor(e,t,n,r){let i=-1;if(super(e,t),sg(this,`space`,r),typeof n==`number`)for(;++i<ag.length;){let e=ag[i];sg(this,ag[i],(n&Zh[e])===Zh[e])}}};og.prototype.defined=!0;function sg(e,t,n){n&&(e[t]=n)}function cg(e){let t={},n={};for(let[r,i]of Object.entries(e.properties)){let a=new og(r,e.transform(e.attributes||{},r),i,e.space);e.mustUseProperty&&e.mustUseProperty.includes(r)&&(a.mustUseProperty=!0),t[r]=a,n[Yh(r)]=r,n[Yh(a.attribute)]=r}return new qh(t,n,e.space)}var lg=cg({properties:{ariaActiveDescendant:null,ariaAtomic:$h,ariaAutoComplete:null,ariaBusy:$h,ariaChecked:$h,ariaColCount:Z,ariaColIndex:Z,ariaColSpan:Z,ariaControls:tg,ariaCurrent:null,ariaDescribedBy:tg,ariaDetails:null,ariaDisabled:$h,ariaDropEffect:tg,ariaErrorMessage:null,ariaExpanded:$h,ariaFlowTo:tg,ariaGrabbed:$h,ariaHasPopup:null,ariaHidden:$h,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:tg,ariaLevel:Z,ariaLive:null,ariaModal:$h,ariaMultiLine:$h,ariaMultiSelectable:$h,ariaOrientation:null,ariaOwns:tg,ariaPlaceholder:null,ariaPosInSet:Z,ariaPressed:$h,ariaReadOnly:$h,ariaRelevant:null,ariaRequired:$h,ariaRoleDescription:tg,ariaRowCount:Z,ariaRowIndex:Z,ariaRowSpan:Z,ariaSelected:$h,ariaSetSize:Z,ariaSort:null,ariaValueMax:Z,ariaValueMin:Z,ariaValueNow:Z,ariaValueText:null,role:null},transform(e,t){return t===`role`?t:`aria-`+t.slice(4).toLowerCase()}});function ug(e,t){return t in e?e[t]:t}function dg(e,t){return ug(e,t.toLowerCase())}var fg=cg({attributes:{acceptcharset:`accept-charset`,classname:`class`,htmlfor:`for`,httpequiv:`http-equiv`},mustUseProperty:[`checked`,`multiple`,`muted`,`selected`],properties:{abbr:null,accept:ng,acceptCharset:tg,accessKey:tg,action:null,allow:null,allowFullScreen:X,allowPaymentRequest:X,allowUserMedia:X,alpha:X,alt:null,as:null,async:X,autoCapitalize:null,autoComplete:tg,autoFocus:X,autoPlay:X,blocking:tg,capture:null,charSet:null,checked:X,cite:null,className:tg,closedBy:null,colorSpace:null,cols:Z,colSpan:Z,command:null,commandFor:null,content:null,contentEditable:$h,controls:X,controlsList:tg,coords:Z|ng,crossOrigin:null,data:null,dateTime:null,decoding:null,default:X,defer:X,dir:null,dirName:null,disabled:X,download:eg,draggable:$h,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:X,formTarget:null,headers:tg,height:Z,hidden:eg,high:Z,href:null,hrefLang:null,htmlFor:tg,httpEquiv:tg,id:null,imageSizes:null,imageSrcSet:null,inert:X,inputMode:null,integrity:null,is:null,isMap:X,itemId:null,itemProp:tg,itemRef:tg,itemScope:X,itemType:tg,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:X,low:Z,manifest:null,max:null,maxLength:Z,media:null,method:null,min:null,minLength:Z,multiple:X,muted:X,name:null,nonce:null,noModule:X,noValidate:X,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:X,optimum:Z,pattern:null,ping:tg,placeholder:null,playsInline:X,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:X,referrerPolicy:null,rel:tg,required:X,reversed:X,rows:Z,rowSpan:Z,sandbox:tg,scope:null,scoped:X,seamless:X,selected:X,shadowRootClonable:X,shadowRootCustomElementRegistry:X,shadowRootDelegatesFocus:X,shadowRootMode:null,shadowRootSerializable:X,shape:null,size:Z,sizes:null,slot:null,span:Z,spellCheck:$h,src:null,srcDoc:null,srcLang:null,srcSet:null,start:Z,step:null,style:null,tabIndex:Z,target:null,title:null,translate:null,type:null,typeMustMatch:X,useMap:null,value:$h,width:Z,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:tg,axis:null,background:null,bgColor:null,border:Z,borderColor:null,bottomMargin:Z,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:X,declare:X,event:null,face:null,frame:null,frameBorder:null,hSpace:Z,leftMargin:Z,link:null,longDesc:null,lowSrc:null,marginHeight:Z,marginWidth:Z,noResize:X,noHref:X,noShade:X,noWrap:X,object:null,profile:null,prompt:null,rev:null,rightMargin:Z,rules:null,scheme:null,scrolling:$h,standby:null,summary:null,text:null,topMargin:Z,valueType:null,version:null,vAlign:null,vLink:null,vSpace:Z,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:X,disablePictureInPicture:X,disableRemotePlayback:X,exportParts:ng,part:tg,prefix:null,property:null,results:Z,security:null,unselectable:null},space:`html`,transform:dg}),pg=cg({attributes:{accentHeight:`accent-height`,alignmentBaseline:`alignment-baseline`,arabicForm:`arabic-form`,baselineShift:`baseline-shift`,capHeight:`cap-height`,className:`class`,clipPath:`clip-path`,clipRule:`clip-rule`,colorInterpolation:`color-interpolation`,colorInterpolationFilters:`color-interpolation-filters`,colorProfile:`color-profile`,colorRendering:`color-rendering`,crossOrigin:`crossorigin`,dataType:`datatype`,dominantBaseline:`dominant-baseline`,enableBackground:`enable-background`,fillOpacity:`fill-opacity`,fillRule:`fill-rule`,floodColor:`flood-color`,floodOpacity:`flood-opacity`,fontFamily:`font-family`,fontSize:`font-size`,fontSizeAdjust:`font-size-adjust`,fontStretch:`font-stretch`,fontStyle:`font-style`,fontVariant:`font-variant`,fontWeight:`font-weight`,glyphName:`glyph-name`,glyphOrientationHorizontal:`glyph-orientation-horizontal`,glyphOrientationVertical:`glyph-orientation-vertical`,hrefLang:`hreflang`,horizAdvX:`horiz-adv-x`,horizOriginX:`horiz-origin-x`,horizOriginY:`horiz-origin-y`,imageRendering:`image-rendering`,letterSpacing:`letter-spacing`,lightingColor:`lighting-color`,markerEnd:`marker-end`,markerMid:`marker-mid`,markerStart:`marker-start`,maskType:`mask-type`,navDown:`nav-down`,navDownLeft:`nav-down-left`,navDownRight:`nav-down-right`,navLeft:`nav-left`,navNext:`nav-next`,navPrev:`nav-prev`,navRight:`nav-right`,navUp:`nav-up`,navUpLeft:`nav-up-left`,navUpRight:`nav-up-right`,onAbort:`onabort`,onActivate:`onactivate`,onAfterPrint:`onafterprint`,onBeforePrint:`onbeforeprint`,onBegin:`onbegin`,onCancel:`oncancel`,onCanPlay:`oncanplay`,onCanPlayThrough:`oncanplaythrough`,onChange:`onchange`,onClick:`onclick`,onClose:`onclose`,onCopy:`oncopy`,onCueChange:`oncuechange`,onCut:`oncut`,onDblClick:`ondblclick`,onDrag:`ondrag`,onDragEnd:`ondragend`,onDragEnter:`ondragenter`,onDragExit:`ondragexit`,onDragLeave:`ondragleave`,onDragOver:`ondragover`,onDragStart:`ondragstart`,onDrop:`ondrop`,onDurationChange:`ondurationchange`,onEmptied:`onemptied`,onEnd:`onend`,onEnded:`onended`,onError:`onerror`,onFocus:`onfocus`,onFocusIn:`onfocusin`,onFocusOut:`onfocusout`,onHashChange:`onhashchange`,onInput:`oninput`,onInvalid:`oninvalid`,onKeyDown:`onkeydown`,onKeyPress:`onkeypress`,onKeyUp:`onkeyup`,onLoad:`onload`,onLoadedData:`onloadeddata`,onLoadedMetadata:`onloadedmetadata`,onLoadStart:`onloadstart`,onMessage:`onmessage`,onMouseDown:`onmousedown`,onMouseEnter:`onmouseenter`,onMouseLeave:`onmouseleave`,onMouseMove:`onmousemove`,onMouseOut:`onmouseout`,onMouseOver:`onmouseover`,onMouseUp:`onmouseup`,onMouseWheel:`onmousewheel`,onOffline:`onoffline`,onOnline:`ononline`,onPageHide:`onpagehide`,onPageShow:`onpageshow`,onPaste:`onpaste`,onPause:`onpause`,onPlay:`onplay`,onPlaying:`onplaying`,onPopState:`onpopstate`,onProgress:`onprogress`,onRateChange:`onratechange`,onRepeat:`onrepeat`,onReset:`onreset`,onResize:`onresize`,onScroll:`onscroll`,onSeeked:`onseeked`,onSeeking:`onseeking`,onSelect:`onselect`,onShow:`onshow`,onStalled:`onstalled`,onStorage:`onstorage`,onSubmit:`onsubmit`,onSuspend:`onsuspend`,onTimeUpdate:`ontimeupdate`,onToggle:`ontoggle`,onUnload:`onunload`,onVolumeChange:`onvolumechange`,onWaiting:`onwaiting`,onZoom:`onzoom`,overlinePosition:`overline-position`,overlineThickness:`overline-thickness`,paintOrder:`paint-order`,panose1:`panose-1`,pointerEvents:`pointer-events`,referrerPolicy:`referrerpolicy`,renderingIntent:`rendering-intent`,shapeRendering:`shape-rendering`,stopColor:`stop-color`,stopOpacity:`stop-opacity`,strikethroughPosition:`strikethrough-position`,strikethroughThickness:`strikethrough-thickness`,strokeDashArray:`stroke-dasharray`,strokeDashOffset:`stroke-dashoffset`,strokeLineCap:`stroke-linecap`,strokeLineJoin:`stroke-linejoin`,strokeMiterLimit:`stroke-miterlimit`,strokeOpacity:`stroke-opacity`,strokeWidth:`stroke-width`,tabIndex:`tabindex`,textAnchor:`text-anchor`,textDecoration:`text-decoration`,textRendering:`text-rendering`,transformOrigin:`transform-origin`,typeOf:`typeof`,underlinePosition:`underline-position`,underlineThickness:`underline-thickness`,unicodeBidi:`unicode-bidi`,unicodeRange:`unicode-range`,unitsPerEm:`units-per-em`,vAlphabetic:`v-alphabetic`,vHanging:`v-hanging`,vIdeographic:`v-ideographic`,vMathematical:`v-mathematical`,vectorEffect:`vector-effect`,vertAdvY:`vert-adv-y`,vertOriginX:`vert-origin-x`,vertOriginY:`vert-origin-y`,wordSpacing:`word-spacing`,writingMode:`writing-mode`,xHeight:`x-height`,playbackOrder:`playbackorder`,timelineBegin:`timelinebegin`},properties:{about:rg,accentHeight:Z,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:Z,amplitude:Z,arabicForm:null,ascent:Z,attributeName:null,attributeType:null,azimuth:Z,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:Z,by:null,calcMode:null,capHeight:Z,className:tg,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:Z,diffuseConstant:Z,direction:null,display:null,dur:null,divisor:Z,dominantBaseline:null,download:X,dx:null,dy:null,edgeMode:null,editable:null,elevation:Z,enableBackground:null,end:null,event:null,exponent:Z,externalResourcesRequired:null,fill:null,fillOpacity:Z,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:ng,g2:ng,glyphName:ng,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:Z,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:Z,horizOriginX:Z,horizOriginY:Z,id:null,ideographic:Z,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:Z,k:Z,k1:Z,k2:Z,k3:Z,k4:Z,kernelMatrix:rg,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:Z,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:Z,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:Z,overlineThickness:Z,paintOrder:null,panose1:null,path:null,pathLength:Z,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:tg,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:Z,pointsAtY:Z,pointsAtZ:Z,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:rg,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:rg,rev:rg,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:rg,requiredFeatures:rg,requiredFonts:rg,requiredFormats:rg,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:Z,specularExponent:Z,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:Z,strikethroughThickness:Z,string:null,stroke:null,strokeDashArray:rg,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:Z,strokeOpacity:Z,strokeWidth:null,style:null,surfaceScale:Z,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:rg,tabIndex:Z,tableValues:null,target:null,targetX:Z,targetY:Z,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:rg,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:Z,underlineThickness:Z,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:Z,values:null,vAlphabetic:Z,vMathematical:Z,vectorEffect:null,vHanging:Z,vIdeographic:Z,version:null,vertAdvY:Z,vertOriginX:Z,vertOriginY:Z,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:Z,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:`svg`,transform:ug}),mg=cg({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:`xlink`,transform(e,t){return`xlink:`+t.slice(5).toLowerCase()}}),hg=cg({attributes:{xmlnsxlink:`xmlns:xlink`},properties:{xmlnsXLink:null,xmlns:null},space:`xmlns`,transform:dg}),gg=cg({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:`xml`,transform(e,t){return`xml:`+t.slice(3).toLowerCase()}}),_g={classId:`classID`,dataType:`datatype`,itemId:`itemID`,strokeDashArray:`strokeDasharray`,strokeDashOffset:`strokeDashoffset`,strokeLineCap:`strokeLinecap`,strokeLineJoin:`strokeLinejoin`,strokeMiterLimit:`strokeMiterlimit`,typeOf:`typeof`,xLinkActuate:`xlinkActuate`,xLinkArcRole:`xlinkArcrole`,xLinkHref:`xlinkHref`,xLinkRole:`xlinkRole`,xLinkShow:`xlinkShow`,xLinkTitle:`xlinkTitle`,xLinkType:`xlinkType`,xmlnsXLink:`xmlnsXlink`},vg=/[A-Z]/g,yg=/-[a-z]/g,bg=/^data[-\w.:]+$/i;function xg(e,t){let n=Yh(t),r=t,i=Xh;if(n in e.normal)return e.property[e.normal[n]];if(n.length>4&&n.slice(0,4)===`data`&&bg.test(t)){if(t.charAt(4)===`-`){let e=t.slice(5).replace(yg,Cg);r=`data`+e.charAt(0).toUpperCase()+e.slice(1)}else{let e=t.slice(4);if(!yg.test(e)){let n=e.replace(vg,Sg);n.charAt(0)!==`-`&&(n=`-`+n),t=`data`+n}}i=og}return new i(r,t)}function Sg(e){return`-`+e.toLowerCase()}function Cg(e){return e.charAt(1).toUpperCase()}var wg=Jh([lg,fg,mg,hg,gg],`html`),Tg=Jh([lg,pg,mg,hg,gg],`svg`);function Eg(e){return e.join(` `).trim()}var Dg=/\/\*(?:[^*]|\*(?!\/))*\*\//g,Og=/\n/g,kg=/^\s*/,Ag=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,jg=/^:\s*/,Mg=/^((?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|url\((?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|[^)]*)\)|[^};])+)/,Ng=/^[;\s]*/,Pg=`
`,Fg=`/`,Ig=`*`,Lg=``,Rg=`comment`,zg=`declaration`;function Bg(e,t){if(typeof e!=`string`)throw TypeError(`First argument must be a string`);if(!e)return[];t||={};var n=1,r=1;function i(e){var t=e.match(Og);t&&(n+=t.length);var i=e.lastIndexOf(Pg);r=~i?e.length-i:r+e.length}function a(){var e={line:n,column:r};return function(t){return t.position=new o(e),l(),t}}function o(e){this.start=e,this.end={line:n,column:r},this.source=t.source}o.prototype.content=e;function s(i){var a=Error(t.source+`:`+n+`:`+r+`: `+i);if(a.reason=i,a.filename=t.source,a.line=n,a.column=r,a.source=e,!t.silent)throw a}function c(t){var n=t.exec(e);if(n){var r=n[0];return i(r),e=e.slice(r.length),n}}function l(){c(kg)}function u(e){for(var t;t=d();)e.push(t);return e}function d(){var t=a();if(Fg==e.charAt(0)&&Ig==e.charAt(1)){for(var n=2;Lg!=e.charAt(n)&&(Ig!=e.charAt(n)||Fg!=e.charAt(n+1));)++n;if(n+=2,Lg===e.charAt(n-1))return s(`End of comment missing`);var o=e.slice(2,n-2);return r+=2,i(o),e=e.slice(n),r+=2,t({type:Rg,comment:o})}}function f(){var e=a(),t=c(Ag);if(t){if(d(),!c(jg))return s(`property missing ':'`);var n=c(Mg),r=e({type:zg,property:t[0].replace(Dg,Lg).trim(),value:n?n[0].replace(Dg,Lg).trim():Lg});return c(Ng),r}}function p(){var e=[];u(e);for(var t;t=f();)e.push(t),u(e);return e}return l(),p()}function Vg(e,t){let n=null;if(!e||typeof e!=`string`)return n;let r=Bg(e),i=typeof t==`function`;return r.forEach(e=>{if(e.type!==`declaration`)return;let{property:r,value:a}=e;i?t(r,a,e):a&&(n??={},n[r]=a)}),n}var Hg=Wg(`end`),Ug=Wg(`start`);function Wg(e){return t;function t(t){let n=t&&t.position&&t.position[e]||{};if(typeof n.line==`number`&&n.line>0&&typeof n.column==`number`&&n.column>0)return{line:n.line,column:n.column,offset:typeof n.offset==`number`&&n.offset>-1?n.offset:void 0}}}function Gg(e){let t=Ug(e),n=Hg(e);if(t&&n)return{start:t,end:n}}function Kg(e){return!e||typeof e!=`object`?``:`position`in e||`type`in e?Jg(e.position):`start`in e||`end`in e?Jg(e):`line`in e||`column`in e?qg(e):``}function qg(e){return Yg(e&&e.line)+`:`+Yg(e&&e.column)}function Jg(e){return qg(e&&e.start)+`-`+qg(e&&e.end)}function Yg(e){return e&&typeof e==`number`?e:1}var Xg=class extends Error{constructor(e,t,n){super(),typeof t==`string`&&(n=t,t=void 0);let r=``,i={},a=!1;if(t&&(i=`line`in t&&`column`in t||`start`in t&&`end`in t?{place:t}:`type`in t?{ancestors:[t],place:t.position}:{...t}),typeof e==`string`?r=e:!i.cause&&e&&(a=!0,r=e.message,i.cause=e),!i.ruleId&&!i.source&&typeof n==`string`){let e=n.indexOf(`:`);e===-1?i.ruleId=n:(i.source=n.slice(0,e),i.ruleId=n.slice(e+1))}if(!i.place&&i.ancestors){let e=i.ancestors[i.ancestors.length-1];e&&(i.place=e.position)}let o=i.place&&`start`in i.place?i.place.start:i.place;this.ancestors=i.ancestors||void 0,this.cause=i.cause||void 0,this.column=o?o.column:void 0,this.fatal=void 0,this.file=``,this.message=r,this.line=o?o.line:void 0,this.name=Kg(i.place)||`1:1`,this.place=i.place||void 0,this.reason=this.message,this.ruleId=i.ruleId||void 0,this.source=i.source||void 0,this.stack=a&&i.cause&&typeof i.cause.stack==`string`?i.cause.stack:``,this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}};Object.defineProperties(Xg.prototype,{file:{configurable:!0,enumerable:!0,value:``,writable:!0},name:{configurable:!0,enumerable:!0,value:``,writable:!0},reason:{configurable:!0,enumerable:!0,value:``,writable:!0},message:{configurable:!0,enumerable:!0,value:``,writable:!0},stack:{configurable:!0,enumerable:!0,value:``,writable:!0},column:{configurable:!0,enumerable:!0,writable:!0},line:{configurable:!0,enumerable:!0,writable:!0},ancestors:{configurable:!0,enumerable:!0,writable:!0},cause:{configurable:!0,enumerable:!0,writable:!0},fatal:{configurable:!0,enumerable:!0,writable:!0},place:{configurable:!0,enumerable:!0,writable:!0},ruleId:{configurable:!0,enumerable:!0,writable:!0},source:{configurable:!0,enumerable:!0,writable:!0}});var Zg={}.hasOwnProperty,Qg=new Map,$g=/[A-Z]/g,e_=/-([a-z])/g,t_=new Set([`table`,`tbody`,`thead`,`tfoot`,`tr`]),n_=new Set([`td`,`th`]),r_=`https://github.com/syntax-tree/hast-util-to-jsx-runtime`;function i_(e,t){if(!t||t.Fragment===void 0)throw TypeError("Expected `Fragment` in options");let n=t.filePath||void 0,r;if(t.development){if(typeof t.jsxDEV!=`function`)throw TypeError("Expected `jsxDEV` in options when `development: true`");r=h_(n,t.jsxDEV)}else{if(typeof t.jsx!=`function`)throw TypeError("Expected `jsx` in production options");if(typeof t.jsxs!=`function`)throw TypeError("Expected `jsxs` in production options");r=m_(n,t.jsx,t.jsxs)}let i={Fragment:t.Fragment,ancestors:[],components:t.components||{},create:r,elementAttributeNameCase:t.elementAttributeNameCase||`react`,evaluater:t.createEvaluater?t.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:t.ignoreInvalidStyle||!1,passKeys:t.passKeys!==!1,passNode:t.passNode||!1,schema:t.space===`svg`?Tg:wg,stylePropertyNameCase:t.stylePropertyNameCase||`dom`,tableCellAlignToStyle:t.tableCellAlignToStyle!==!1},a=a_(i,e,void 0);return a&&typeof a!=`string`?a:i.create(e,i.Fragment,{children:a||void 0},void 0)}function a_(e,t,n){if(t.type===`element`)return o_(e,t,n);if(t.type===`mdxFlowExpression`||t.type===`mdxTextExpression`)return s_(e,t);if(t.type===`mdxJsxFlowElement`||t.type===`mdxJsxTextElement`)return l_(e,t,n);if(t.type===`mdxjsEsm`)return c_(e,t);if(t.type===`root`)return u_(e,t,n);if(t.type===`text`)return d_(e,t)}function o_(e,t,n){let r=e.schema,i=r;t.tagName.toLowerCase()===`svg`&&r.space===`html`&&(i=Tg,e.schema=i),e.ancestors.push(t);let a=x_(e,t.tagName,!1),o=g_(e,t),s=v_(e,t);return t_.has(t.tagName)&&(s=s.filter(function(e){return typeof e!=`string`||!Gh(e)})),f_(e,o,a,t),p_(o,s),e.ancestors.pop(),e.schema=r,e.create(t,a,o,n)}function s_(e,t){if(t.data&&t.data.estree&&e.evaluater){let n=t.data.estree.body[0];return n.type,e.evaluater.evaluateExpression(n.expression)}S_(e,t.position)}function c_(e,t){if(t.data&&t.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(t.data.estree);S_(e,t.position)}function l_(e,t,n){let r=e.schema,i=r;t.name===`svg`&&r.space===`html`&&(i=Tg,e.schema=i),e.ancestors.push(t);let a=t.name===null?e.Fragment:x_(e,t.name,!0),o=__(e,t),s=v_(e,t);return f_(e,o,a,t),p_(o,s),e.ancestors.pop(),e.schema=r,e.create(t,a,o,n)}function u_(e,t,n){let r={};return p_(r,v_(e,t)),e.create(t,e.Fragment,r,n)}function d_(e,t){return t.value}function f_(e,t,n,r){typeof n!=`string`&&n!==e.Fragment&&e.passNode&&(t.node=r)}function p_(e,t){if(t.length>0){let n=t.length>1?t:t[0];n&&(e.children=n)}}function m_(e,t,n){return r;function r(e,r,i,a){let o=Array.isArray(i.children)?n:t;return a?o(r,i,a):o(r,i)}}function h_(e,t){return n;function n(n,r,i,a){let o=Array.isArray(i.children),s=Ug(n);return t(r,i,a,o,{columnNumber:s?s.column-1:void 0,fileName:e,lineNumber:s?s.line:void 0},void 0)}}function g_(e,t){let n={},r,i;for(i in t.properties)if(i!==`children`&&Zg.call(t.properties,i)){let a=y_(e,i,t.properties[i]);if(a){let[i,o]=a;e.tableCellAlignToStyle&&i===`align`&&typeof o==`string`&&n_.has(t.tagName)?r=o:n[i]=o}}if(r){let t=n.style||={};t[e.stylePropertyNameCase===`css`?`text-align`:`textAlign`]=r}return n}function __(e,t){let n={};for(let r of t.attributes)if(r.type===`mdxJsxExpressionAttribute`){if(r.data&&r.data.estree&&e.evaluater){let t=r.data.estree.body[0];t.type;let i=t.expression;i.type;let a=i.properties[0];a.type,Object.assign(n,e.evaluater.evaluateExpression(a.argument))}else S_(e,t.position)}else{let{name:i}=r,a;if(r.value&&typeof r.value==`object`){if(r.value.data&&r.value.data.estree&&e.evaluater){let t=r.value.data.estree.body[0];t.type,a=e.evaluater.evaluateExpression(t.expression)}else S_(e,t.position)}else a=r.value===null||r.value;n[i]=a}return n}function v_(e,t){let n=[],r=-1,i=e.passKeys?new Map:Qg;for(;++r<t.children.length;){let a=t.children[r],o;if(e.passKeys){let e=a.type===`element`?a.tagName:a.type===`mdxJsxFlowElement`||a.type===`mdxJsxTextElement`?a.name:void 0;if(e){let t=i.get(e)||0;o=e+`-`+t,i.set(e,t+1)}}let s=a_(e,a,o);s!==void 0&&n.push(s)}return n}function y_(e,t,n){if(n==null||typeof n==`number`&&Number.isNaN(n))return;let r=xg(e.schema,t);return Array.isArray(n)&&(n=r.commaSeparated?zh(n):Eg(n)),r.property===`style`?[`style`,typeof n==`object`?e.stylePropertyNameCase===`dom`?n:C_(n):b_(e,String(n))]:[e.elementAttributeNameCase===`react`&&r.space?_g[r.property]||r.property:r.attribute,n]}function b_(e,t){let n={};try{Vg(t,function(t,r){if(t&&r){let i=t;i.slice(0,2)!==`--`&&(i=i.toLowerCase(),e.stylePropertyNameCase===`dom`&&(i.slice(0,4)===`-ms-`&&(i=i.slice(1)),i=i.replace(e_,E_))),n[i]=r}})}catch(t){if(e.ignoreInvalidStyle)return{};let n=t,r=new Xg("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:n,ruleId:`style`,source:`hast-util-to-jsx-runtime`});throw r.file=e.filePath||void 0,r.url=r_+`#cannot-parse-style-attribute`,r}return n}function x_(e,t,n){let r;if(!n)r={type:`Literal`,value:t};else if(t.includes(`.`)){let e=t.split(`.`),n=-1,i;for(;++n<e.length;){let t=Uh(e[n])?{type:`Identifier`,name:e[n]}:{type:`Literal`,value:e[n]};i=i?{type:`MemberExpression`,object:i,property:t,computed:!!(n&&t.type===`Literal`),optional:!1}:t}r=i}else r=Uh(t)&&!/^[a-z]/.test(t)?{type:`Identifier`,name:t}:{type:`Literal`,value:t};if(r.type===`Literal`){let t=r.value;return Zg.call(e.components,t)?e.components[t]:t}if(e.evaluater)return e.evaluater.evaluateExpression(r);S_(e)}function S_(e,t){let n=new Xg("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:t,ruleId:`mdx-estree`,source:`hast-util-to-jsx-runtime`});throw n.file=e.filePath||void 0,n.url=r_+`#cannot-handle-mdx-estrees-without-createevaluater`,n}function C_(e){let t={},n;for(n in e)Zg.call(e,n)&&(t[w_(n)]=e[n]);return t}function w_(e){if(e.slice(0,2)===`--`)return e;let t=e.replace($g,T_);return t.slice(0,3)===`ms-`&&(t=`-`+t),t}function T_(e){return`-`+e.toLowerCase()}function E_(e,t){return t.toUpperCase()}var D_={action:[`form`],cite:[`blockquote`,`del`,`ins`,`q`],data:[`object`],formAction:[`button`,`input`],href:[`a`,`area`,`base`,`link`],icon:[`menuitem`],itemId:null,manifest:[`html`],ping:[`a`,`area`],poster:[`video`],src:[`audio`,`embed`,`iframe`,`img`,`input`,`script`,`source`,`track`,`video`]},O_={};function k_(e,t){let n=t||O_;return A_(e,typeof n.includeImageAlt!=`boolean`||n.includeImageAlt,typeof n.includeHtml!=`boolean`||n.includeHtml)}function A_(e,t,n){if(M_(e)){if(`value`in e)return e.type===`html`&&!n?``:e.value;if(t&&`alt`in e&&e.alt)return e.alt;if(`children`in e)return j_(e.children,t,n)}return Array.isArray(e)?j_(e,t,n):``}function j_(e,t,n){let r=[],i=-1;for(;++i<e.length;)r[i]=A_(e[i],t,n);return r.join(``)}function M_(e){return!!(e&&typeof e==`object`)}var N_=document.createElement(`i`);function P_(e){let t=`&`+e+`;`;N_.innerHTML=t;let n=N_.textContent;return n.charCodeAt(n.length-1)===59&&e!==`semi`?!1:n!==t&&n}function F_(e,t,n,r){let i=e.length,a=0,o;if(t=t<0?-t>i?0:i+t:t>i?i:t,n=n>0?n:0,r.length<1e4)o=Array.from(r),o.unshift(t,n),e.splice(...o);else for(n&&e.splice(t,n);a<r.length;)o=r.slice(a,a+1e4),o.unshift(t,0),e.splice(...o),a+=1e4,t+=1e4}function I_(e,t){return e.length>0?(F_(e,e.length,0,t),e):t}var L_={}.hasOwnProperty;function R_(e){let t={},n=-1;for(;++n<e.length;)z_(t,e[n]);return t}function z_(e,t){let n;for(n in t){let r=(L_.call(e,n)?e[n]:void 0)||(e[n]={}),i=t[n],a;if(i)for(a in i){L_.call(r,a)||(r[a]=[]);let e=i[a];B_(r[a],Array.isArray(e)?e:e?[e]:[])}}}function B_(e,t){let n=-1,r=[];for(;++n<t.length;)(t[n].add===`after`?e:r).push(t[n]);F_(e,0,0,r)}function V_(e,t){let n=Number.parseInt(e,t);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)==65535||(n&65535)==65534||n>1114111?`�`:String.fromCodePoint(n)}function H_(e){return e.replace(/[\t\n\r ]+/g,` `).replace(/^ | $/g,``).toLowerCase().toUpperCase()}var U_=$_(/[A-Za-z]/),W_=$_(/[\dA-Za-z]/),G_=$_(/[#-'*+\--9=?A-Z^-~]/);function K_(e){return e!==null&&(e<32||e===127)}var q_=$_(/\d/),J_=$_(/[\dA-Fa-f]/),Y_=$_(/[!-/:-@[-`{-~]/);function Q(e){return e!==null&&e<-2}function X_(e){return e!==null&&(e<0||e===32)}function $(e){return e===-2||e===-1||e===32}var Z_=$_(/\p{P}|\p{S}/u),Q_=$_(/\s/);function $_(e){return t;function t(t){return t!==null&&t>-1&&e.test(String.fromCharCode(t))}}function ev(e){let t=[],n=-1,r=0,i=0;for(;++n<e.length;){let a=e.charCodeAt(n),o=``;if(a===37&&W_(e.charCodeAt(n+1))&&W_(e.charCodeAt(n+2)))i=2;else if(a<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(a))||(o=String.fromCharCode(a));else if(a>55295&&a<57344){let t=e.charCodeAt(n+1);a<56320&&t>56319&&t<57344?(o=String.fromCharCode(a,t),i=1):o=`�`}else o=String.fromCharCode(a);o&&=(t.push(e.slice(r,n),encodeURIComponent(o)),r=n+i+1,``),i&&=(n+=i,0)}return t.join(``)+e.slice(r)}function tv(e,t,n,r){let i=r?r-1:1/0,a=0;return o;function o(r){return $(r)?(e.enter(n),s(r)):t(r)}function s(r){return $(r)&&a++<i?(e.consume(r),s):(e.exit(n),t(r))}}function nv(e,t,n,r,i,a){let o=0;return s;function s(t){return a>0&&$(t)?(e.enter(r),c(t)):l(t)}function c(t){return $(t)&&o<a?(e.consume(t),o++,c):(e.exit(r),l(t))}function l(e){return o>=i?t(e):n(e)}}var rv={tokenize:iv};function iv(e){let t=e.attempt(this.parser.constructs.contentInitial,r,i),n;return t;function r(n){if(n===null)e.consume(n);else return e.enter(`lineEnding`),e.consume(n),e.exit(`lineEnding`),tv(e,t,`linePrefix`)}function i(t){return e.enter(`paragraph`),a(t)}function a(t){let r=e.enter(`chunkText`,{contentType:`text`,previous:n});return n&&(n.next=r),n=r,o(t)}function o(t){if(t===null)e.exit(`chunkText`),e.exit(`paragraph`),e.consume(t);else return Q(t)?(e.consume(t),e.exit(`chunkText`),a):(e.consume(t),o)}}var av=class{constructor(){this.index=new Map,this.map=[]}add(e,t,n){ov(this,e,t,n,!1)}addBefore(e,t,n){ov(this,e,t,n,!0)}consume(e){if(this.map.sort(function(e,t){return e[0]-t[0]}),this.map.length===0)return;let t=this.map.length,n=[];for(;t>0;)--t,n.push(e.slice(this.map[t][0]+this.map[t][1]),this.map[t][2]),e.length=this.map[t][0];n.push(e.slice()),e.length=0;let r=n.pop();for(;r;){for(let t of r)e.push(t);r=n.pop()}this.map.length=0,this.index.clear()}};function ov(e,t,n,r,i){if(n===0&&r.length===0)return;let a=e.index.get(t);if(a){a[1]+=n,i?(r.push(...a[2]),a[2]=r):a[2].push(...r);return}let o=[t,n,r];e.map.push(o),e.index.set(t,o)}var sv={tokenize:lv},cv={tokenize:uv};function lv(e){let t=this,n=[],r=0,i,a,o;return s;function s(i){if(r<n.length){let a=n[r];return t.containerState=a[1],e.attempt(a[0].continuation,c,l)(i)}return l(i)}function c(e){if(r++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,i&&v();let n=t.events.length,a=n,o;for(;a--;)if(t.events[a][0]===`exit`&&t.events[a][1].type===`chunkFlow`){o=t.events[a][1].end;break}_(r);let s=n;for(;s<t.events.length;)t.events[s][1].end={...o},s++;let c=new av;return c.add(a+1,0,t.events.slice(n)),c.add(n,s-n,[]),c.consume(t.events),l(e)}return s(e)}function l(a){if(r===n.length){if(!i)return f(a);if(i.currentConstruct&&i.currentConstruct.concrete)return m(a);t.interrupt=!(!i.currentConstruct||i._gfmTableDynamicInterruptHack)}return t.containerState={},e.check(cv,u,d)(a)}function u(e){return i&&v(),_(r),f(e)}function d(e){return t.parser.lazy[t.now().line]=r!==n.length,o=t.now().offset,m(e)}function f(n){return t.containerState={},e.attempt(cv,p,m)(n)}function p(e){return r++,n.push([t.currentConstruct,t.containerState]),f(e)}function m(n){if(n===null)i&&v(),_(0),e.consume(n);else return i||=t.parser.flow(t.now()),e.enter(`chunkFlow`,{_tokenizer:i,contentType:`flow`,previous:a}),h(n)}function h(n){if(n===null)g(e.exit(`chunkFlow`),!0),_(0),e.consume(n);else return Q(n)?(e.consume(n),g(e.exit(`chunkFlow`)),r=0,t.interrupt=void 0,s):(e.consume(n),h)}function g(e,n){let s=t.sliceStream(e);if(n&&s.push(null),e.previous=a,a&&(a.next=e),a=e,i.defineSkip(e.start),i.write(s),t.parser.lazy[e.start.line]){let e=i.events.length;for(;e--;)if(i.events[e][1].start.offset<o&&(!i.events[e][1].end||i.events[e][1].end.offset>o))return;let n=t.events.length,a=n,s,c;for(;a--;)if(t.events[a][0]===`exit`&&t.events[a][1].type===`chunkFlow`){if(s){c=t.events[a][1].end;break}s=!0}for(_(r),e=n;e<t.events.length;)t.events[e][1].end={...c},e++;let l=new av;l.add(a+1,0,t.events.slice(n)),l.add(n,e-n,[]),l.consume(t.events)}}function _(r){let i=n.length;for(;i-->r;){let r=n[i];t.containerState=r[1],r[0].exit.call(t,e)}n.length=r}function v(){i.write([null]),a=void 0,i=void 0,t.containerState._closeFlow=void 0}}function uv(e,t,n){return tv(e,e.attempt(this.parser.constructs.document,t,n),`linePrefix`,this.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)}function dv(e){if(e===null||X_(e)||Q_(e))return 1;if(Z_(e))return 2}function fv(e,t,n){let r=[],i=-1;for(;++i<e.length;){let a=e[i].resolveAll;a&&!r.includes(a)&&(t=a(t,n),r.push(a))}return t}var pv={name:`attention`,resolveAll:mv,tokenize:hv};function mv(e,t){let n=-1,r;for(;++n<e.length;)if(e[n][0]===`enter`&&e[n][1].type===`attentionSequence`&&e[n][1]._close){let i=n;for(;i--;)if(e[i][0]===`exit`&&e[i][1].type===`attentionSequence`&&e[i][1]._open&&t.sliceSerialize(e[i][1]).charCodeAt(0)===t.sliceSerialize(e[n][1]).charCodeAt(0)){if((e[i][1]._close||e[n][1]._open)&&(e[n][1].end.offset-e[n][1].start.offset)%3&&!((e[i][1].end.offset-e[i][1].start.offset+e[n][1].end.offset-e[n][1].start.offset)%3))continue;let a=e[i][1].end.offset-e[i][1].start.offset>1&&e[n][1].end.offset-e[n][1].start.offset>1?2:1,o={...e[i][1].end},s={...e[n][1].start};gv(o,-a),gv(s,a);let c={type:a>1?`strongSequence`:`emphasisSequence`,start:o,end:{...e[i][1].end}},l={type:a>1?`strongSequence`:`emphasisSequence`,start:{...e[n][1].start},end:s},u={type:a>1?`strongText`:`emphasisText`,start:{...e[i][1].end},end:{...e[n][1].start}},d={type:a>1?`strong`:`emphasis`,start:{...c.start},end:{...l.end}};e[i][1].end={...c.start},e[n][1].start={...l.end},r=[],e[i][1].end.offset-e[i][1].start.offset&&(r=I_(r,[[`enter`,e[i][1],t],[`exit`,e[i][1],t]])),r=I_(r,[[`enter`,d,t],[`enter`,c,t],[`exit`,c,t],[`enter`,u,t]]),r=I_(r,fv(t.parser.constructs.insideSpan.null,e.slice(i+1,n),t)),r=I_(r,[[`exit`,u,t],[`enter`,l,t],[`exit`,l,t],[`exit`,d,t]]);let f=0;e[n][1].end.offset-e[n][1].start.offset&&(f=2,r=I_(r,[[`enter`,e[n][1],t],[`exit`,e[n][1],t]])),F_(e,i-1,n-i+3,r),n=i+r.length-f-2;break}}for(n=-1;++n<e.length;)e[n][1].type===`attentionSequence`&&(e[n][1].type=`data`);return e}function hv(e,t){let n=this.parser.constructs.attentionMarkers.null,r=this.previous,i=dv(r),a;return o;function o(t){return a=t,e.enter(`attentionSequence`),s(t)}function s(o){if(o===a)return e.consume(o),s;let c=e.exit(`attentionSequence`),l=dv(o),u=!l||l===2&&i||n.includes(o)&&o!==42&&o!==95,d=!i||i===2&&l||n.includes(r)&&r!==42&&r!==95;return c._open=!!(a===42?u:u&&(i||!d)),c._close=!!(a===42?d:d&&(l||!u)),t(o)}}function gv(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t}var _v={name:`autolink`,tokenize:vv};function vv(e,t,n){let r=0;return i;function i(t){return e.enter(`autolink`),e.enter(`autolinkMarker`),e.consume(t),e.exit(`autolinkMarker`),e.enter(`autolinkProtocol`),a}function a(t){return U_(t)?(e.consume(t),o):t===64?n(t):l(t)}function o(e){return e===43||e===45||e===46||W_(e)?(r=1,s(e)):l(e)}function s(t){return t===58?(e.consume(t),r=0,c):(t===43||t===45||t===46||W_(t))&&r++<32?(e.consume(t),s):(r=0,l(t))}function c(r){return r===62?(e.exit(`autolinkProtocol`),e.enter(`autolinkMarker`),e.consume(r),e.exit(`autolinkMarker`),e.exit(`autolink`),t):r===null||r===32||r===60||K_(r)?n(r):(e.consume(r),c)}function l(t){return t===64?(e.consume(t),u):G_(t)?(e.consume(t),l):n(t)}function u(e){return W_(e)?d(e):n(e)}function d(n){return n===46?(e.consume(n),r=0,u):n===62?(e.exit(`autolinkProtocol`).type=`autolinkEmail`,e.enter(`autolinkMarker`),e.consume(n),e.exit(`autolinkMarker`),e.exit(`autolink`),t):f(n)}function f(t){if((t===45||W_(t))&&r++<63){let n=t===45?f:d;return e.consume(t),n}return n(t)}}var yv={partial:!0,tokenize:bv};function bv(e,t,n){return r;function r(t){return $(t)?tv(e,i,`linePrefix`)(t):i(t)}function i(e){return e===null||Q(e)?t(e):n(e)}}var xv={continuation:{tokenize:Cv},exit:wv,name:`blockQuote`,tokenize:Sv};function Sv(e,t,n){let r=this;return i;function i(t){if(t===62){let n=r.containerState;return n.open||=(e.enter(`blockQuote`,{_container:!0}),!0),e.enter(`blockQuotePrefix`),e.enter(`blockQuoteMarker`),e.consume(t),e.exit(`blockQuoteMarker`),a}return n(t)}function a(n){return $(n)?(e.enter(`blockQuotePrefixWhitespace`),e.consume(n),e.exit(`blockQuotePrefixWhitespace`),e.exit(`blockQuotePrefix`),t):(e.exit(`blockQuotePrefix`),t(n))}}function Cv(e,t,n){let r=this;return i;function i(t){return $(t)?tv(e,a,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):a(t)}function a(r){return e.attempt(xv,t,n)(r)}}function wv(e){e.exit(`blockQuote`)}var Tv={name:`characterEscape`,tokenize:Ev};function Ev(e,t,n){return r;function r(t){return e.enter(`characterEscape`),e.enter(`escapeMarker`),e.consume(t),e.exit(`escapeMarker`),i}function i(r){return Y_(r)?(e.enter(`characterEscapeValue`),e.consume(r),e.exit(`characterEscapeValue`),e.exit(`characterEscape`),t):n(r)}}var Dv={name:`characterReference`,tokenize:Ov};function Ov(e,t,n){let r=this,i=0,a,o;return s;function s(t){return e.enter(`characterReference`),e.enter(`characterReferenceMarker`),e.consume(t),e.exit(`characterReferenceMarker`),c}function c(t){return t===35?(e.enter(`characterReferenceMarkerNumeric`),e.consume(t),e.exit(`characterReferenceMarkerNumeric`),l):(e.enter(`characterReferenceValue`),a=31,o=W_,u(t))}function l(t){return t===88||t===120?(e.enter(`characterReferenceMarkerHexadecimal`),e.consume(t),e.exit(`characterReferenceMarkerHexadecimal`),e.enter(`characterReferenceValue`),a=6,o=J_,u):(e.enter(`characterReferenceValue`),a=7,o=q_,u(t))}function u(s){if(s===59&&i){let i=e.exit(`characterReferenceValue`);return o===W_&&!P_(r.sliceSerialize(i))?n(s):(e.enter(`characterReferenceMarker`),e.consume(s),e.exit(`characterReferenceMarker`),e.exit(`characterReference`),t)}return o(s)&&i++<a?(e.consume(s),u):n(s)}}var kv={partial:!0,tokenize:Av};function Av(e,t,n){let r=this;return i;function i(t){return t===null?n(t):(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),a)}function a(e){return r.parser.lazy[r.now().line]?n(e):t(e)}}var jv={concrete:!0,name:`codeFenced`,tokenize:Mv};function Mv(e,t,n){let r=this,i={partial:!0,tokenize:x},a=0,o=0,s;return c;function c(e){return l(e)}function l(t){let n=r.events[r.events.length-1];return a=n&&n[1].type===`linePrefix`?n[2].sliceSerialize(n[1],!0).length:0,s=t,e.enter(`codeFenced`),e.enter(`codeFencedFence`),e.enter(`codeFencedFenceSequence`),u(t)}function u(t){return t===s?(o++,e.consume(t),u):o<3?n(t):(e.exit(`codeFencedFenceSequence`),$(t)?tv(e,d,`whitespace`)(t):d(t))}function d(n){return n===null||Q(n)?(e.exit(`codeFencedFence`),r.interrupt?t(n):e.check(kv,h,b)(n)):(e.enter(`codeFencedFenceInfo`),e.enter(`chunkString`,{contentType:`string`}),f(n))}function f(t){return t===null||Q(t)?(e.exit(`chunkString`),e.exit(`codeFencedFenceInfo`),d(t)):$(t)?(e.exit(`chunkString`),e.exit(`codeFencedFenceInfo`),tv(e,p,`whitespace`)(t)):t===96&&t===s?n(t):(e.consume(t),f)}function p(t){return t===null||Q(t)?d(t):(e.enter(`codeFencedFenceMeta`),e.enter(`chunkString`,{contentType:`string`}),m(t))}function m(t){return t===null||Q(t)?(e.exit(`chunkString`),e.exit(`codeFencedFenceMeta`),d(t)):t===96&&t===s?n(t):(e.consume(t),m)}function h(t){return e.attempt(i,b,g)(t)}function g(t){return e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),_}function _(t){return a>0&&$(t)?tv(e,v,`linePrefix`,a+1)(t):v(t)}function v(t){return t===null||Q(t)?e.check(kv,h,b)(t):(e.enter(`codeFlowValue`),y(t))}function y(t){return t===null||Q(t)?(e.exit(`codeFlowValue`),v(t)):(e.consume(t),y)}function b(n){return e.exit(`codeFenced`),t(n)}function x(e,t,n){let i=0;return a;function a(t){return e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),c}function c(t){return e.enter(`codeFencedFence`),$(t)?tv(e,l,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):l(t)}function l(t){return t===s?(e.enter(`codeFencedFenceSequence`),u(t)):n(t)}function u(t){return t===s?(i++,e.consume(t),u):i>=o?(e.exit(`codeFencedFenceSequence`),$(t)?tv(e,d,`whitespace`)(t):d(t)):n(t)}function d(r){return r===null||Q(r)?(e.exit(`codeFencedFence`),t(r)):n(r)}}}var Nv={name:`codeIndented`,tokenize:Fv},Pv={partial:!0,tokenize:Iv};function Fv(e,t,n){return r;function r(t){return e.enter(`codeIndented`),nv(e,i,n,`linePrefix`,4,4)(t)}function i(t){return t===null?o(t):Q(t)?e.attempt(Pv,i,o)(t):(e.enter(`codeFlowValue`),a(t))}function a(t){return t===null||Q(t)?(e.exit(`codeFlowValue`),i(t)):(e.consume(t),a)}function o(n){return e.exit(`codeIndented`),t(n)}}function Iv(e,t,n){let r=this;return i;function i(o){return r.parser.lazy[r.now().line]?n(o):Q(o)?(e.enter(`lineEnding`),e.consume(o),e.exit(`lineEnding`),i):nv(e,t,a,`linePrefix`,4,4)(o)}function a(e){return Q(e)?i(e):n(e)}}var Lv={name:`codeText`,previous:zv,resolve:Rv,tokenize:Bv};function Rv(e){let t=e.length-4,n=3,r,i;if((e[n][1].type===`lineEnding`||e[n][1].type===`space`)&&(e[t][1].type===`lineEnding`||e[t][1].type===`space`)){for(r=n;++r<t;)if(e[r][1].type===`codeTextData`){e[n][1].type=`codeTextPadding`,e[t][1].type=`codeTextPadding`,n+=2,t-=2;break}}for(r=n-1,t++;++r<=t;)i===void 0?r!==t&&e[r][1].type!==`lineEnding`&&(i=r):(r===t||e[r][1].type===`lineEnding`)&&(e[i][1].type=`codeTextData`,r!==i+2&&(e[i][1].end=e[r-1][1].end,e.splice(i+2,r-i-2),t-=r-i-2,r=i+2),i=void 0);return e}function zv(e){return e!==96||this.events[this.events.length-1][1].type===`characterEscape`}function Bv(e,t,n){let r=0,i,a;return o;function o(t){return e.enter(`codeText`),e.enter(`codeTextSequence`),s(t)}function s(t){return t===96?(e.consume(t),r++,s):(e.exit(`codeTextSequence`),c(t))}function c(t){return t===null?n(t):t===32?(e.enter(`space`),e.consume(t),e.exit(`space`),c):t===96?(a=e.enter(`codeTextSequence`),i=0,u(t)):Q(t)?(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),c):(e.enter(`codeTextData`),l(t))}function l(t){return t===null||t===32||t===96||Q(t)?(e.exit(`codeTextData`),c(t)):(e.consume(t),l)}function u(n){return n===96?(e.consume(n),i++,u):i===r?(e.exit(`codeTextSequence`),e.exit(`codeText`),t(n)):(a.type=`codeTextData`,l(n))}}var Vv=class{constructor(e){this.left=e?[...e]:[],this.right=[]}get(e){if(e<0||e>=this.left.length+this.right.length)throw RangeError("Cannot access index `"+e+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return e<this.left.length?this.left[e]:this.right[this.right.length-e+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(e,t){let n=t??1/0;return n<this.left.length?this.left.slice(e,n):e>this.left.length?this.right.slice(this.right.length-n+this.left.length,this.right.length-e+this.left.length).reverse():this.left.slice(e).concat(this.right.slice(this.right.length-n+this.left.length).reverse())}splice(e,t,n){let r=t||0;this.setCursor(Math.trunc(e));let i=this.right.splice(this.right.length-r,1/0);return n&&Hv(this.left,n),i.reverse()}pop(){return this.setCursor(1/0),this.left.pop()}push(e){this.setCursor(1/0),this.left.push(e)}pushMany(e){this.setCursor(1/0),Hv(this.left,e)}unshift(e){this.setCursor(0),this.right.push(e)}unshiftMany(e){this.setCursor(0),Hv(this.right,e.reverse())}setCursor(e){if(!(e===this.left.length||e>this.left.length&&this.right.length===0||e<0&&this.left.length===0)){if(e<this.left.length){let t=this.left.splice(e,1/0);Hv(this.right,t.reverse())}else{let t=this.right.splice(this.left.length+this.right.length-e,1/0);Hv(this.left,t.reverse())}}}};function Hv(e,t){let n=0;if(t.length<1e4)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+1e4)),n+=1e4}function Uv(e){let t={},n=-1,r,i,a,o,s,c,l,u=new Vv(e);for(;++n<u.length;){for(;n in t;)n=t[n];if(r=u.get(n),n&&r[1].type===`chunkFlow`&&u.get(n-1)[1].type===`listItemPrefix`&&(c=r[1]._tokenizer.events,a=0,a<c.length&&c[a][1].type===`lineEndingBlank`&&(a+=2),a<c.length&&c[a][1].type===`content`))for(;++a<c.length&&c[a][1].type!==`content`;)c[a][1].type===`chunkText`&&(c[a][1]._isInFirstContentOfListItem=!0,a++);if(r[0]===`enter`)r[1].contentType&&(Object.assign(t,Wv(u,n)),n=t[n],l=!0);else if(r[1]._container){for(a=n,i=void 0;a--;)if(o=u.get(a),o[1].type===`lineEnding`||o[1].type===`lineEndingBlank`)o[0]===`enter`&&(i&&(u.get(i)[1].type=`lineEndingBlank`),o[1].type=`lineEnding`,i=a);else if(o[1].type!==`linePrefix`&&o[1].type!==`listItemIndent`)break;i&&(r[1].end={...u.get(i)[1].start},s=u.slice(i,n),s.unshift(r),u.splice(i,n-i+1,s))}}return F_(e,0,1/0,u.slice(0)),!l}function Wv(e,t){let n=e.get(t)[1],r=e.get(t)[2],i=t-1,a=[],o=n._tokenizer;o||(o=r.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(o._contentTypeTextTrailing=!0));let s=o.events,c=[],l={},u,d,f=-1,p=n,m=0,h=0,g=[h];for(;p;){for(;e.get(++i)[1]!==p;);a.push(i),p._tokenizer||(u=r.sliceStream(p),p.next||u.push(null),d&&o.defineSkip(p.start),p._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=!0),o.write(u),p._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=void 0)),d=p,p=p.next}for(p=n;++f<s.length;)s[f][0]===`exit`&&s[f-1][0]===`enter`&&s[f][1].type===s[f-1][1].type&&s[f][1].start.line!==s[f][1].end.line&&(h=f+1,g.push(h),p._tokenizer=void 0,p.previous=void 0,p=p.next);for(o.events=[],p?(p._tokenizer=void 0,p.previous=void 0):g.pop(),f=g.length;f--;){let t=s.slice(g[f],g[f+1]),n=a.pop();c.push([n,n+t.length-1]),e.splice(n,2,t)}for(c.reverse(),f=-1;++f<c.length;)l[m+c[f][0]]=m+c[f][1],m+=c[f][1]-c[f][0]-1;return l}var Gv={resolve:qv,tokenize:Jv},Kv={partial:!0,tokenize:Yv};function qv(e){return Uv(e),e}function Jv(e,t){let n;return r;function r(t){return e.enter(`content`),n=e.enter(`chunkContent`,{contentType:`content`}),i(t)}function i(t){return t===null?a(t):Q(t)?e.check(Kv,o,a)(t):(e.consume(t),i)}function a(n){return e.exit(`chunkContent`),e.exit(`content`),t(n)}function o(t){return e.consume(t),e.exit(`chunkContent`),n.next=e.enter(`chunkContent`,{contentType:`content`,previous:n}),n=n.next,i}}function Yv(e,t,n){let r=this;return i;function i(t){return e.exit(`chunkContent`),e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),tv(e,a,`linePrefix`)}function a(i){if(i===null||Q(i))return n(i);let a=r.events[r.events.length-1];return!r.parser.constructs.disable.null.includes(`codeIndented`)&&a&&a[1].type===`linePrefix`&&a[2].sliceSerialize(a[1],!0).length>=4?t(i):e.interrupt(r.parser.constructs.flow,n,t)(i)}}function Xv(e,t,n,r,i,a,o,s,c){let l=c||1/0,u=0;return d;function d(t){return t===60?(e.enter(r),e.enter(i),e.enter(a),e.consume(t),e.exit(a),f):t===null||t===32||t===41||K_(t)?n(t):(e.enter(r),e.enter(o),e.enter(s),e.enter(`chunkString`,{contentType:`string`}),h(t))}function f(n){return n===62?(e.enter(a),e.consume(n),e.exit(a),e.exit(i),e.exit(r),t):(e.enter(s),e.enter(`chunkString`,{contentType:`string`}),p(n))}function p(t){return t===62?(e.exit(`chunkString`),e.exit(s),f(t)):t===null||t===60||Q(t)?n(t):(e.consume(t),t===92?m:p)}function m(t){return t===60||t===62||t===92?(e.consume(t),p):p(t)}function h(i){return!u&&(i===null||i===41||X_(i))?(e.exit(`chunkString`),e.exit(s),e.exit(o),e.exit(r),t(i)):u<l&&i===40?(e.consume(i),u++,h):i===41?(e.consume(i),u--,h):i===null||i===32||i===40||K_(i)?n(i):(e.consume(i),i===92?g:h)}function g(t){return t===40||t===41||t===92?(e.consume(t),h):h(t)}}function Zv(e,t,n,r,i,a){let o=this,s=0,c;return l;function l(t){return e.enter(r),e.enter(i),e.consume(t),e.exit(i),e.enter(a),u}function u(l){return s>999||l===null||l===91||l===93&&!c||l===94&&!s&&`_hiddenFootnoteSupport`in o.parser.constructs?n(l):l===93?(e.exit(a),e.enter(i),e.consume(l),e.exit(i),e.exit(r),t):Q(l)?(e.enter(`lineEnding`),e.consume(l),e.exit(`lineEnding`),u):(e.enter(`chunkString`,{contentType:`string`}),d(l))}function d(t){return t===null||t===91||t===93||Q(t)||s++>999?(e.exit(`chunkString`),u(t)):(e.consume(t),c||=!$(t),t===92?f:d)}function f(t){return t===91||t===92||t===93?(e.consume(t),s++,d):d(t)}}function Qv(e,t,n,r,i,a){let o;return s;function s(t){return t===34||t===39||t===40?(e.enter(r),e.enter(i),e.consume(t),e.exit(i),o=t===40?41:t,c):n(t)}function c(n){return n===o?(e.enter(i),e.consume(n),e.exit(i),e.exit(r),t):(e.enter(a),l(n))}function l(t){return t===o?(e.exit(a),c(o)):t===null?n(t):Q(t)?(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),tv(e,l,`linePrefix`)):(e.enter(`chunkString`,{contentType:`string`}),u(t))}function u(t){return t===o||t===null||Q(t)?(e.exit(`chunkString`),l(t)):(e.consume(t),t===92?d:u)}function d(t){return t===o||t===92?(e.consume(t),u):u(t)}}function $v(e,t){let n;return r;function r(i){return Q(i)?(e.enter(`lineEnding`),e.consume(i),e.exit(`lineEnding`),n=!0,r):$(i)?tv(e,r,n?`linePrefix`:`lineSuffix`)(i):t(i)}}var ey={name:`definition`,tokenize:ny},ty={partial:!0,tokenize:ry};function ny(e,t,n){let r=this,i;return a;function a(t){return e.enter(`definition`),o(t)}function o(t){return Zv.call(r,e,s,n,`definitionLabel`,`definitionLabelMarker`,`definitionLabelString`)(t)}function s(t){return i=H_(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),t===58?(e.enter(`definitionMarker`),e.consume(t),e.exit(`definitionMarker`),c):n(t)}function c(t){return X_(t)?$v(e,l)(t):l(t)}function l(t){return Xv(e,u,n,`definitionDestination`,`definitionDestinationLiteral`,`definitionDestinationLiteralMarker`,`definitionDestinationRaw`,`definitionDestinationString`)(t)}function u(t){return e.attempt(ty,d,d)(t)}function d(t){return $(t)?tv(e,f,`whitespace`)(t):f(t)}function f(a){return a===null||Q(a)?(e.exit(`definition`),r.parser.defined.push(i),t(a)):n(a)}}function ry(e,t,n){return r;function r(t){return X_(t)?$v(e,i)(t):n(t)}function i(t){return Qv(e,a,n,`definitionTitle`,`definitionTitleMarker`,`definitionTitleString`)(t)}function a(t){return $(t)?tv(e,o,`whitespace`)(t):o(t)}function o(e){return e===null||Q(e)?t(e):n(e)}}var iy={name:`hardBreakEscape`,tokenize:ay};function ay(e,t,n){return r;function r(t){return e.enter(`hardBreakEscape`),e.consume(t),i}function i(r){return Q(r)?(e.exit(`hardBreakEscape`),t(r)):n(r)}}var oy={name:`headingAtx`,resolve:sy,tokenize:cy};function sy(e,t){let n=e.length-2,r=3;if(e[r][1].type===`whitespace`&&(r+=2),n-2>r&&e[n][1].type===`whitespace`&&(n-=2),e[n][1].type===`atxHeadingSequence`&&(r===n-1||n-4>r&&e[n-2][1].type===`whitespace`)&&(n-=r+1===n?2:4),n>r){let i={type:`atxHeadingText`,start:e[r][1].start,end:e[n][1].end},a={type:`chunkText`,start:e[r][1].start,end:e[n][1].end,contentType:`text`};F_(e,r,n-r+1,[[`enter`,i,t],[`enter`,a,t],[`exit`,a,t],[`exit`,i,t]])}return e}function cy(e,t,n){let r=0;return i;function i(t){return e.enter(`atxHeading`),a(t)}function a(t){return e.enter(`atxHeadingSequence`),o(t)}function o(t){return t===35&&r++<6?(e.consume(t),o):t===null||X_(t)?(e.exit(`atxHeadingSequence`),s(t)):n(t)}function s(n){return n===35?(e.enter(`atxHeadingSequence`),c(n)):n===null||Q(n)?(e.exit(`atxHeading`),t(n)):$(n)?tv(e,s,`whitespace`)(n):(e.enter(`atxHeadingText`),l(n))}function c(t){return t===35?(e.consume(t),c):(e.exit(`atxHeadingSequence`),s(t))}function l(t){return t===null||t===35||X_(t)?(e.exit(`atxHeadingText`),s(t)):(e.consume(t),l)}}var ly=`address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul`.split(`.`),uy=[`pre`,`script`,`style`,`textarea`],dy={concrete:!0,name:`htmlFlow`,resolveTo:py,tokenize:my},fy={partial:!0,tokenize:hy};function py(e){let t=e.length;for(;t--&&(e[t][0]!==`enter`||e[t][1].type!==`htmlFlow`););return t>1&&e[t-2][1].type===`linePrefix`&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e}function my(e,t,n){let r=this,i,a,o,s,c;return l;function l(e){return u(e)}function u(t){return e.enter(`htmlFlow`),e.enter(`htmlFlowData`),e.consume(t),d}function d(s){return s===33?(e.consume(s),f):s===47?(e.consume(s),a=!0,h):s===63?(e.consume(s),i=3,r.interrupt?t:A):U_(s)?(e.consume(s),o=String.fromCharCode(s),g):n(s)}function f(a){return a===45?(e.consume(a),i=2,p):a===91?(e.consume(a),i=5,s=0,m):U_(a)?(e.consume(a),i=4,r.interrupt?t:A):n(a)}function p(i){return i===45?(e.consume(i),r.interrupt?t:A):n(i)}function m(i){return i===`CDATA[`.charCodeAt(s++)?(e.consume(i),s===6?r.interrupt?t:O:m):n(i)}function h(t){return U_(t)?(e.consume(t),o=String.fromCharCode(t),g):n(t)}function g(s){if(s===null||s===47||s===62||X_(s)){let c=s===47,l=o.toLowerCase();return!c&&!a&&uy.includes(l)?(i=1,r.interrupt?t(s):O(s)):ly.includes(o.toLowerCase())?(i=6,c?(e.consume(s),_):r.interrupt?t(s):O(s)):(i=7,r.interrupt&&!r.parser.lazy[r.now().line]?n(s):a?v(s):y(s))}return s===45||W_(s)?(e.consume(s),o+=String.fromCharCode(s),g):n(s)}function _(i){return i===62?(e.consume(i),r.interrupt?t:O):n(i)}function v(t){return $(t)?(e.consume(t),v):E(t)}function y(t){return t===47?(e.consume(t),E):t===58||t===95||U_(t)?(e.consume(t),b):$(t)?(e.consume(t),y):E(t)}function b(t){return t===45||t===46||t===58||t===95||W_(t)?(e.consume(t),b):x(t)}function x(t){return t===61?(e.consume(t),S):$(t)?(e.consume(t),x):y(t)}function S(t){return t===null||t===60||t===61||t===62||t===96?n(t):t===34||t===39?(e.consume(t),c=t,C):$(t)?(e.consume(t),S):w(t)}function C(t){return t===c?(e.consume(t),c=null,T):t===null||Q(t)?n(t):(e.consume(t),C)}function w(t){return t===null||t===34||t===39||t===47||t===60||t===61||t===62||t===96||X_(t)?x(t):(e.consume(t),w)}function T(e){return e===47||e===62||$(e)?y(e):n(e)}function E(t){return t===62?(e.consume(t),D):n(t)}function D(t){return t===null||Q(t)?O(t):$(t)?(e.consume(t),D):n(t)}function O(t){return t===45&&i===2?(e.consume(t),k):t===60&&i===1?(e.consume(t),re):t===62&&i===4?(e.consume(t),oe):t===63&&i===3?(e.consume(t),A):t===93&&i===5?(e.consume(t),ae):Q(t)&&(i===6||i===7)?(e.exit(`htmlFlowData`),e.check(fy,se,ee)(t)):t===null||Q(t)?(e.exit(`htmlFlowData`),ee(t)):(e.consume(t),O)}function ee(t){return e.check(kv,te,se)(t)}function te(t){return e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),ne}function ne(t){return t===null||Q(t)?ee(t):(e.enter(`htmlFlowData`),O(t))}function k(t){return t===45?(e.consume(t),A):O(t)}function re(t){return t===47?(e.consume(t),o=``,ie):O(t)}function ie(t){if(t===62){let n=o.toLowerCase();return uy.includes(n)?(e.consume(t),oe):O(t)}return U_(t)&&o.length<8?(e.consume(t),o+=String.fromCharCode(t),ie):O(t)}function ae(t){return t===93?(e.consume(t),A):O(t)}function A(t){return t===62?(e.consume(t),oe):t===45&&i===2?(e.consume(t),A):O(t)}function oe(t){return t===null||Q(t)?(e.exit(`htmlFlowData`),se(t)):(e.consume(t),oe)}function se(n){return e.exit(`htmlFlow`),t(n)}}function hy(e,t,n){return r;function r(r){return e.enter(`lineEnding`),e.consume(r),e.exit(`lineEnding`),e.attempt(yv,t,n)}}var gy={name:`htmlText`,tokenize:_y};function _y(e,t,n){let r=this,i,a,o;return s;function s(t){return e.enter(`htmlText`),e.enter(`htmlTextData`),e.consume(t),c}function c(t){return t===33?(e.consume(t),l):t===47?(e.consume(t),x):t===63?(e.consume(t),y):U_(t)?(e.consume(t),w):n(t)}function l(t){return t===45?(e.consume(t),u):t===91?(e.consume(t),a=0,m):U_(t)?(e.consume(t),v):n(t)}function u(t){return t===45?(e.consume(t),p):n(t)}function d(t){return t===null?n(t):t===45?(e.consume(t),f):Q(t)?(o=d,re(t)):(e.consume(t),d)}function f(t){return t===45?(e.consume(t),p):d(t)}function p(e){return e===62?k(e):e===45?f(e):d(e)}function m(t){return t===`CDATA[`.charCodeAt(a++)?(e.consume(t),a===6?h:m):n(t)}function h(t){return t===null?n(t):t===93?(e.consume(t),g):Q(t)?(o=h,re(t)):(e.consume(t),h)}function g(t){return t===93?(e.consume(t),_):h(t)}function _(t){return t===62?k(t):t===93?(e.consume(t),_):h(t)}function v(t){return t===null||t===62?k(t):Q(t)?(o=v,re(t)):(e.consume(t),v)}function y(t){return t===null?n(t):t===63?(e.consume(t),b):Q(t)?(o=y,re(t)):(e.consume(t),y)}function b(e){return e===62?k(e):y(e)}function x(t){return U_(t)?(e.consume(t),S):n(t)}function S(t){return t===45||W_(t)?(e.consume(t),S):C(t)}function C(t){return Q(t)?(o=C,re(t)):$(t)?(e.consume(t),C):k(t)}function w(t){return t===45||W_(t)?(e.consume(t),w):t===47||t===62||X_(t)?T(t):n(t)}function T(t){return t===47?(e.consume(t),k):t===58||t===95||U_(t)?(e.consume(t),E):Q(t)?(o=T,re(t)):$(t)?(e.consume(t),T):k(t)}function E(t){return t===45||t===46||t===58||t===95||W_(t)?(e.consume(t),E):D(t)}function D(t){return t===61?(e.consume(t),O):Q(t)?(o=D,re(t)):$(t)?(e.consume(t),D):T(t)}function O(t){return t===null||t===60||t===61||t===62||t===96?n(t):t===34||t===39?(e.consume(t),i=t,ee):Q(t)?(o=O,re(t)):$(t)?(e.consume(t),O):(e.consume(t),te)}function ee(t){return t===i?(e.consume(t),i=void 0,ne):t===null?n(t):Q(t)?(o=ee,re(t)):(e.consume(t),ee)}function te(t){return t===null||t===34||t===39||t===60||t===61||t===96?n(t):t===47||t===62||X_(t)?T(t):(e.consume(t),te)}function ne(e){return e===47||e===62||X_(e)?T(e):n(e)}function k(r){return r===62?(e.consume(r),e.exit(`htmlTextData`),e.exit(`htmlText`),t):n(r)}function re(t){return e.exit(`htmlTextData`),e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),ie}function ie(t){return $(t)?tv(e,ae,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):ae(t)}function ae(t){return e.enter(`htmlTextData`),o(t)}}var vy={name:`labelEnd`,resolveAll:Sy,resolveTo:Cy,tokenize:wy},yy={tokenize:Ty},by={tokenize:Ey},xy={tokenize:Dy};function Sy(e){let t=-1,n=[];for(;++t<e.length;){let r=e[t][1];if(n.push(e[t]),r.type===`labelImage`||r.type===`labelLink`||r.type===`labelEnd`){let e=r.type===`labelImage`?4:2;r.type=`data`,t+=e}}return e.length!==n.length&&F_(e,0,e.length,n),e}function Cy(e,t){let n=e.length,r=0,i,a,o;for(;n--;){let t=e[n][1];if(i){if(t.type===`link`||t.type===`labelLink`&&t._inactive)break;e[n][0]===`enter`&&t.type===`labelLink`&&(t._inactive=!0)}else if(a){if(e[n][0]===`enter`&&(t.type===`labelImage`||t.type===`labelLink`)&&!t._balanced&&(i=n,t.type!==`labelLink`)){r=2;break}}else t.type===`labelEnd`&&(a=n)}let s={type:e[i][1].type===`labelLink`?`link`:`image`,start:{...e[i][1].start},end:{...e[e.length-1][1].end}},c={type:`label`,start:{...e[i][1].start},end:{...e[a][1].end}},l={type:`labelText`,start:{...e[i+r+2][1].end},end:{...e[a-2][1].start}};return o=[[`enter`,s,t],[`enter`,c,t]],o=I_(o,e.slice(i+1,i+r+3)),o=I_(o,[[`enter`,l,t]]),o=I_(o,fv(t.parser.constructs.insideSpan.null,e.slice(i+r+4,a-3),t)),o=I_(o,[[`exit`,l,t],e[a-2],e[a-1],[`exit`,c,t]]),o=I_(o,e.slice(a+1)),o=I_(o,[[`exit`,s,t]]),F_(e,i,e.length,o),e}function wy(e,t,n){let r=this,i=r._labelStarts,a,o;if(i){for(;i.length>0&&i[i.length-1]._balanced;)i.pop();a=i[i.length-1]}return s;function s(t){return a?a._inactive?d(t):(o=r.parser.defined.includes(H_(r.sliceSerialize({start:a.end,end:r.now()}))),e.enter(`labelEnd`),e.enter(`labelMarker`),e.consume(t),e.exit(`labelMarker`),e.exit(`labelEnd`),c):n(t)}function c(t){return t===40?e.attempt(yy,u,o?u:d)(t):t===91?e.attempt(by,u,o?l:d)(t):o?u(t):d(t)}function l(t){return e.attempt(xy,u,d)(t)}function u(e){return i.pop(),t(e)}function d(e){return a._balanced=!0,n(e)}}function Ty(e,t,n){return r;function r(t){return e.enter(`resource`),e.enter(`resourceMarker`),e.consume(t),e.exit(`resourceMarker`),i}function i(t){return X_(t)?$v(e,a)(t):a(t)}function a(t){return t===41?u(t):Xv(e,o,s,`resourceDestination`,`resourceDestinationLiteral`,`resourceDestinationLiteralMarker`,`resourceDestinationRaw`,`resourceDestinationString`,32)(t)}function o(t){return X_(t)?$v(e,c)(t):u(t)}function s(e){return n(e)}function c(t){return t===34||t===39||t===40?Qv(e,l,n,`resourceTitle`,`resourceTitleMarker`,`resourceTitleString`)(t):u(t)}function l(t){return X_(t)?$v(e,u)(t):u(t)}function u(r){return r===41?(e.enter(`resourceMarker`),e.consume(r),e.exit(`resourceMarker`),e.exit(`resource`),t):n(r)}}function Ey(e,t,n){let r=this;return i;function i(t){return Zv.call(r,e,a,o,`reference`,`referenceMarker`,`referenceString`)(t)}function a(e){return r.parser.defined.includes(H_(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?t(e):n(e)}function o(e){return n(e)}}function Dy(e,t,n){return r;function r(t){return e.enter(`reference`),e.enter(`referenceMarker`),e.consume(t),e.exit(`referenceMarker`),i}function i(r){return r===93?(e.enter(`referenceMarker`),e.consume(r),e.exit(`referenceMarker`),e.exit(`reference`),t):n(r)}}var Oy={name:`labelStartImage`,resolveAll:vy.resolveAll,tokenize:ky};function ky(e,t,n){let r=this,i;return a;function a(t){return e.enter(`labelImage`),e.enter(`labelImageMarker`),e.consume(t),e.exit(`labelImageMarker`),o}function o(t){return t===91?(e.enter(`labelMarker`),e.consume(t),e.exit(`labelMarker`),i=e.exit(`labelImage`),s):n(t)}function s(e){return e===94&&`_hiddenFootnoteSupport`in r.parser.constructs?n(e):(r._labelStarts=r._labelStarts||[],r._labelStarts.push(i),t(e))}}var Ay={name:`labelStartLink`,resolveAll:vy.resolveAll,tokenize:jy};function jy(e,t,n){let r=this,i;return a;function a(t){return e.enter(`labelLink`),e.enter(`labelMarker`),e.consume(t),e.exit(`labelMarker`),i=e.exit(`labelLink`),o}function o(e){return e===94&&`_hiddenFootnoteSupport`in r.parser.constructs?n(e):(r._labelStarts=r._labelStarts||[],r._labelStarts.push(i),t(e))}}var My={name:`lineEnding`,tokenize:Ny};function Ny(e,t){return n;function n(n){return e.enter(`lineEnding`),e.consume(n),e.exit(`lineEnding`),tv(e,t,`linePrefix`)}}var Py={name:`thematicBreak`,tokenize:Fy};function Fy(e,t,n){let r=0,i;return a;function a(t){return e.enter(`thematicBreak`),o(t)}function o(e){return i=e,s(e)}function s(a){return a===i?(e.enter(`thematicBreakSequence`),c(a)):r>=3&&(a===null||Q(a))?(e.exit(`thematicBreak`),t(a)):n(a)}function c(t){return t===i?(e.consume(t),r++,c):(e.exit(`thematicBreakSequence`),$(t)?tv(e,s,`whitespace`)(t):s(t))}}var Iy={continuation:{tokenize:By},exit:Hy,name:`list`,tokenize:zy},Ly={partial:!0,tokenize:Uy},Ry={partial:!0,tokenize:Vy};function zy(e,t,n){let r=this,i=r.events[r.events.length-1],a=i&&i[1].type===`linePrefix`?i[2].sliceSerialize(i[1],!0).length:0,o=0;return s;function s(t){let i=r.containerState.type||(t===42||t===43||t===45?`listUnordered`:`listOrdered`);if(i===`listUnordered`?!r.containerState.marker||t===r.containerState.marker:q_(t)){if(r.containerState.type||(r.containerState.type=i,e.enter(i,{_container:!0})),i===`listUnordered`)return e.enter(`listItemPrefix`),t===42||t===45?e.check(Py,n,l)(t):l(t);if(!r.interrupt||t===49)return e.enter(`listItemPrefix`),e.enter(`listItemValue`),c(t)}return n(t)}function c(t){return q_(t)&&++o<10?(e.consume(t),c):(!r.interrupt||o<2)&&(r.containerState.marker?t===r.containerState.marker:t===41||t===46)?(e.exit(`listItemValue`),l(t)):n(t)}function l(t){return e.enter(`listItemMarker`),e.consume(t),e.exit(`listItemMarker`),r.containerState.marker=r.containerState.marker||t,e.check(yv,r.interrupt?n:u,e.attempt(Ly,f,d))}function u(e){return r.containerState.initialBlankLine=!0,a++,f(e)}function d(t){return $(t)?(e.enter(`listItemPrefixWhitespace`),e.consume(t),e.exit(`listItemPrefixWhitespace`),f):n(t)}function f(n){return r.containerState.size=a+r.sliceSerialize(e.exit(`listItemPrefix`),!0).length,t(n)}}function By(e,t,n){let r=this;return r.containerState._closeFlow=void 0,e.check(yv,i,a);function i(n){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,tv(e,t,`listItemIndent`,r.containerState.size+1)(n)}function a(n){return r.containerState.furtherBlankLines||!$(n)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,o(n)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(Ry,t,o)(n))}function o(i){return r.containerState._closeFlow=!0,r.interrupt=void 0,tv(e,e.attempt(Iy,t,n),`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(i)}}function Vy(e,t,n){let r=this;return tv(e,i,`listItemIndent`,r.containerState.size+1);function i(e){let i=r.events[r.events.length-1];return i&&i[1].type===`listItemIndent`&&i[2].sliceSerialize(i[1],!0).length===r.containerState.size?t(e):n(e)}}function Hy(e){e.exit(this.containerState.type)}function Uy(e,t,n){let r=this;return tv(e,i,`listItemPrefixWhitespace`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:5);function i(e){let i=r.events[r.events.length-1];return!$(e)&&i&&i[1].type===`listItemPrefixWhitespace`?t(e):n(e)}}var Wy={name:`setextUnderline`,resolveTo:Gy,tokenize:Ky};function Gy(e,t){let n=new av,r=e.length,i,a,o;for(;r--;)if(e[r][0]===`enter`){if(e[r][1].type===`content`){i=r;break}e[r][1].type===`paragraph`&&(a=r)}else e[r][1].type===`content`&&n.add(r,1,[]),!o&&e[r][1].type===`definition`&&(o=r);let s={type:`setextHeading`,start:{...e[i][1].start},end:{...e[e.length-1][1].end}};return e[a][1].type=`setextHeadingText`,o?(n.add(a,0,[[`enter`,s,t]]),n.add(o+1,0,[[`exit`,e[i][1],t]]),e[i][1].end={...e[o][1].end}):e[i][1]=s,n.add(e.length,0,[[`exit`,s,t]]),n.consume(e),e}function Ky(e,t,n){let r=this,i;return a;function a(t){let a=r.events.length,s;for(;a--;)if(r.events[a][1].type!==`lineEnding`&&r.events[a][1].type!==`linePrefix`&&r.events[a][1].type!==`content`){s=r.events[a][1].type===`paragraph`;break}return!r.parser.lazy[r.now().line]&&(r.interrupt||s)?(e.enter(`setextHeadingLine`),i=t,o(t)):n(t)}function o(t){return e.enter(`setextHeadingLineSequence`),s(t)}function s(t){return t===i?(e.consume(t),s):(e.exit(`setextHeadingLineSequence`),$(t)?tv(e,c,`lineSuffix`)(t):c(t))}function c(r){return r===null||Q(r)?(e.exit(`setextHeadingLine`),t(r)):n(r)}}var qy={tokenize:Jy};function Jy(e){let t=this,n=e.attempt(yv,r,e.attempt(this.parser.constructs.flowInitial,i,tv(e,e.attempt(this.parser.constructs.flow,i,e.attempt(Gv,i)),`linePrefix`)));return n;function r(r){if(r===null)e.consume(r);else return e.enter(`lineEndingBlank`),e.consume(r),e.exit(`lineEndingBlank`),t.currentConstruct=void 0,n}function i(r){if(r===null)e.consume(r);else return e.enter(`lineEnding`),e.consume(r),e.exit(`lineEnding`),t.currentConstruct=void 0,n}}var Yy={resolveAll:$y()},Xy=Qy(`string`),Zy=Qy(`text`);function Qy(e){return{resolveAll:$y(e===`text`?eb:void 0),tokenize:t};function t(t){let n=this,r=this.parser.constructs[e],i=t.attempt(r,a,o);return a;function a(e){return c(e)?i(e):o(e)}function o(e){if(e===null)t.consume(e);else return t.enter(`data`),t.consume(e),s}function s(e){return c(e)?(t.exit(`data`),i(e)):(t.consume(e),s)}function c(e){if(e===null)return!0;let t=r[e],i=-1;if(t)for(;++i<t.length;){let e=t[i];if(!e.previous||e.previous.call(n,n.previous))return!0}return!1}}}function $y(e){return t;function t(t,n){let r=-1,i;for(;++r<=t.length;)i===void 0?t[r]&&t[r][1].type===`data`&&(i=r,r++):t[r]&&t[r][1].type===`data`||(r!==i+2&&(t[i][1].end=t[r-1][1].end,t.splice(i+2,r-i-2),r=i+2),i=void 0);return e?e(t,n):t}}function eb(e,t){let n=new av,r=0;for(;++r<=e.length;)if((r===e.length||e[r][1].type===`lineEnding`)&&e[r-1][1].type===`data`){let i=e[r-1][1],a=t.sliceStream(i),o=a.length,s=-1,c=0,l;for(;o--;){let e=a[o];if(typeof e==`string`){for(s=e.length;e.charCodeAt(s-1)===32;)c++,s--;if(s)break;s=-1}else if(e===-2)l=!0,c++;else if(e!==-1){o++;break}}if(t._contentTypeTextTrailing&&r===e.length&&(c=0),c){let a={type:r===e.length||l||c<2?`lineSuffix`:`hardBreakTrailing`,start:{_bufferIndex:o?s:i.start._bufferIndex+s,_index:i.start._index+o,line:i.end.line,column:i.end.column-c,offset:i.end.offset-c},end:{...i.end}};i.end={...a.start},i.start.offset===i.end.offset?Object.assign(i,a):n.add(r,0,[[`enter`,a,t],[`exit`,a,t]])}r++}return n.consume(e),e}var tb=s({attentionMarkers:()=>lb,contentInitial:()=>rb,disable:()=>ub,document:()=>nb,flow:()=>ab,flowInitial:()=>ib,insideSpan:()=>cb,string:()=>ob,text:()=>sb}),nb={42:Iy,43:Iy,45:Iy,48:Iy,49:Iy,50:Iy,51:Iy,52:Iy,53:Iy,54:Iy,55:Iy,56:Iy,57:Iy,62:xv},rb={91:ey},ib={[-2]:Nv,[-1]:Nv,32:Nv},ab={35:oy,42:Py,45:[Wy,Py],60:dy,61:Wy,95:Py,96:jv,126:jv},ob={38:Dv,92:Tv},sb={[-5]:My,[-4]:My,[-3]:My,33:Oy,38:Dv,42:pv,60:[_v,gy],91:Ay,92:[iy,Tv],93:vy,95:pv,96:Lv},cb={null:[pv,Yy]},lb={null:[42,95]},ub={null:[]};function db(e,t,n){let r={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},i={},a=[],o=[],s=[],c={attempt:C(x),check:C(S),consume:v,enter:y,exit:b,interrupt:C(S,{interrupt:!0})},l={code:null,containerState:{},defineSkip:h,events:[],now:m,parser:e,previous:null,sliceSerialize:f,sliceStream:p,write:d},u=t.tokenize.call(l,c);return t.resolveAll&&a.push(t),l;function d(e){return o=I_(o,e),g(),o[o.length-1]===null?(w(t,0),l.events=fv(a,l.events,l),l.events):[]}function f(e,t){return pb(p(e),t)}function p(e){return fb(o,e)}function m(){let{_bufferIndex:e,_index:t,line:n,column:i,offset:a}=r;return{_bufferIndex:e,_index:t,line:n,column:i,offset:a}}function h(e){i[e.line]=e.column,E()}function g(){for(;r._index<o.length;){let e=o[r._index];if(typeof e==`string`){let t=r._index;for(r._bufferIndex<0&&(r._bufferIndex=0);r._index===t&&r._bufferIndex<e.length;)_(e.charCodeAt(r._bufferIndex))}else _(e)}}function _(e){u=u(e)}function v(e){Q(e)?(r.line++,r.column=1,r.offset+=e===-3?2:1,E()):e!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===o[r._index].length&&(r._bufferIndex=-1,r._index++)),l.previous=e}function y(e,t){let n=t||{};return n.type=e,n.start=m(),l.events.push([`enter`,n,l]),s.push(n),n}function b(e){let t=s.pop();return t.end=m(),l.events.push([`exit`,t,l]),t}function x(e,t){w(e,t.from)}function S(e,t){t.restore()}function C(e,t){return n;function n(n,r,i){let a,o,s,u;return Array.isArray(n)?f(n):`tokenize`in n?f([n]):d(n);function d(e){return t;function t(t){let n=t!==null&&e[t],r=t!==null&&e.null;return f([...Array.isArray(n)?n:n?[n]:[],...Array.isArray(r)?r:r?[r]:[]])(t)}}function f(e){return a=e,o=0,e.length===0?i:p(e[o])}function p(e){return n;function n(n){return u=T(),s=e,e.partial||(l.currentConstruct=e),e.name&&l.parser.constructs.disable.null.includes(e.name)?h(n):e.tokenize.call(t?Object.assign(Object.create(l),t):l,c,m,h)(n)}}function m(t){return e(s,u),r}function h(e){return u.restore(),++o<a.length?p(a[o]):i}}}function w(e,t){e.resolveAll&&!a.includes(e)&&a.push(e),e.resolve&&F_(l.events,t,l.events.length-t,e.resolve(l.events.slice(t),l)),e.resolveTo&&(l.events=e.resolveTo(l.events,l))}function T(){let e=m(),t=l.previous,n=l.currentConstruct,i=l.events.length,a=Array.from(s);return{from:i,restore:o};function o(){r=e,l.previous=t,l.currentConstruct=n,l.events.length=i,s=a,E()}}function E(){r.line in i&&r.column<2&&(r.column=i[r.line],r.offset+=i[r.line]-1)}}function fb(e,t){let n=t.start._index,r=t.start._bufferIndex,i=t.end._index,a=t.end._bufferIndex,o;if(n===i)o=[e[n].slice(r,a)];else{if(o=e.slice(n,i),r>-1){let e=o[0];typeof e==`string`?o[0]=e.slice(r):o.shift()}a>0&&o.push(e[i].slice(0,a))}return o}function pb(e,t){let n=-1,r=[],i;for(;++n<e.length;){let a=e[n],o;if(typeof a==`string`)o=a;else switch(a){case-5:o=`\r`;break;case-4:o=`
`;break;case-3:o=`\r
`;break;case-2:o=t?` `:`	`;break;case-1:if(!t&&i)continue;o=` `;break;default:o=String.fromCharCode(a)}i=a===-2,r.push(o)}return r.join(``)}function mb(e){let t={constructs:R_([tb,...(e||{}).extensions||[]]),content:n(rv),defined:[],document:n(sv),flow:n(qy),lazy:{},string:n(Xy),text:n(Zy)};return t;function n(e){return n;function n(n){return db(t,e,n)}}}function hb(e){for(;!Uv(e););return e}var gb=/[\0\t\n\r]/g;function _b(){let e=1,t=``,n=!0,r;return i;function i(i,a,o){i=t+(typeof i==`string`?i.toString():new TextDecoder(a||void 0).decode(i));let s=[],c=0;for(t=``,n&&=(i.charCodeAt(0)===65279&&c++,void 0);c<i.length;){gb.lastIndex=c;let n=gb.exec(i),a=n&&n.index!==void 0?n.index:i.length,o=i.charCodeAt(a);if(!n){t=i.slice(c);break}if(o===10&&c===a&&r)s.push(-3),r=void 0;else switch(r&&=(s.push(-5),void 0),c<a&&(s.push(i.slice(c,a)),e+=a-c),o){case 0:s.push(65533),e++;break;case 9:{let t=Math.ceil(e/4)*4;for(s.push(-2);e++<t;)s.push(-1);break}case 10:s.push(-4),e=1;break;default:r=!0,e=1}c=a+1}return o&&(r&&s.push(-5),t&&s.push(t),s.push(null)),s}}var vb=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function yb(e){return e.replace(vb,bb)}function bb(e,t,n){if(t)return t;if(n.charCodeAt(0)===35){let e=n.charCodeAt(1),t=e===120||e===88;return V_(n.slice(t?2:1),t?16:10)}return P_(n)||e}var xb={}.hasOwnProperty;function Sb(e,t,n){return t&&typeof t==`object`&&(n=t,t=void 0),Cb(n)(hb(mb(n).document().write(_b()(e,t,!0))))}function Cb(e){let t={afterExit:[],beforeEnter:[],transforms:[],canContainEols:[`emphasis`,`fragment`,`heading`,`paragraph`,`strong`],enter:{autolink:o(Ce),autolinkProtocol:E,autolinkEmail:E,atxHeading:o(M),blockQuote:o(ge),characterEscape:E,characterReference:E,codeFenced:o(_e),codeFencedFenceInfo:s,codeFencedFenceMeta:s,codeIndented:o(_e,s),codeText:o(ve,s),codeTextData:E,data:E,codeFlowValue:E,definition:o(ye),definitionDestinationString:s,definitionLabelString:s,definitionTitleString:s,emphasis:o(j),hardBreakEscape:o(be),hardBreakTrailing:o(be),htmlFlow:o(xe,s),htmlFlowData:E,htmlText:o(xe,s),htmlTextData:E,image:o(Se),label:s,link:o(Ce),listItem:o(Te),listItemValue:p,listOrdered:o(we,f),listUnordered:o(we),paragraph:o(Ee),reference:le,referenceString:s,resourceDestinationString:s,resourceTitleString:s,setextHeading:o(M),strong:o(De),thematicBreak:o(ke)},exit:{atxHeading:l(),atxHeadingSequence:S,autolink:l(),autolinkEmail:he,autolinkProtocol:me,blockQuote:l(),characterEscapeValue:D,characterReferenceMarkerHexadecimal:de,characterReferenceMarkerNumeric:de,characterReferenceValue:fe,characterReference:pe,codeFenced:l(_),codeFencedFence:g,codeFencedFenceInfo:m,codeFencedFenceMeta:h,codeFlowValue:D,codeIndented:l(v),codeText:l(k),codeTextData:D,data:D,definition:l(),definitionDestinationString:x,definitionLabelString:y,definitionTitleString:b,emphasis:l(),hardBreakEscape:l(ee),hardBreakTrailing:l(ee),htmlFlow:l(te),htmlFlowData:D,htmlText:l(ne),htmlTextData:D,image:l(ie),label:A,labelText:ae,lineEnding:O,link:l(re),listItem:l(),listOrdered:l(),listUnordered:l(),paragraph:l(),referenceString:ue,resourceDestinationString:oe,resourceTitleString:se,resource:ce,setextHeading:l(T),setextHeadingLineSequence:w,setextHeadingText:C,strong:l(),thematicBreak:l()}};Tb(t,(e||{}).mdastExtensions||[]);let n={};return r;function r(e){let r={type:`root`,children:[],position:void 0},o={stack:[r],tokenStack:[],config:t,enter:c,exit:u,buffer:s,resume:d,data:n},l=[],f=[],p=-1;for(;++p<e.length;)f.push(e[p]),(e[p][1].type===`listOrdered`||e[p][1].type===`listUnordered`)&&(e[p][0]===`enter`?l.push(f.length-1):a(f,l.pop()));for(e=f,p=-1;++p<e.length;){let n=t[e[p][0]];e[p][0]===`enter`&&t.beforeEnter.length>0&&i(t.beforeEnter,{...o,sliceSerialize:e[p][2].sliceSerialize},e[p][1]),xb.call(n,e[p][1].type)&&n[e[p][1].type].call({...o,sliceSerialize:e[p][2].sliceSerialize},e[p][1]),e[p][0]===`exit`&&t.afterExit.length>0&&i(t.afterExit,{...o,sliceSerialize:e[p][2].sliceSerialize},e[p][1])}if(o.tokenStack.length>0){let e=o.tokenStack[o.tokenStack.length-1];(e[1]||Db).call(o,void 0,e[0])}for(r.position={start:wb(e.length>0?e[0][1].start:{line:1,column:1,offset:0}),end:wb(e.length>0?e[e.length-2][1].end:{line:1,column:1,offset:0})},p=-1;++p<t.transforms.length;)r=t.transforms[p](r)||r;return r}function i(e,t,n){let r=-1;for(;++r<e.length;)e[r].call(t,n)}function a(e,t){let n=e.length-1,r=t-1,i=-1,a=!1,o,s,c,l,u=[];for(;++r<=n;){let t=e[r];switch(t[1].type){case`listUnordered`:case`listOrdered`:case`blockQuote`:t[0]===`enter`?i++:i--,l=void 0;break;case`lineEndingBlank`:t[0]===`enter`&&(o&&!l&&!i&&!c&&(c=r),l=void 0);break;case`linePrefix`:case`listItemValue`:case`listItemMarker`:case`listItemPrefix`:case`listItemPrefixWhitespace`:break;default:l=void 0}if(!i&&t[0]===`enter`&&t[1].type===`listItemPrefix`||i===-1&&t[0]===`exit`&&(t[1].type===`listUnordered`||t[1].type===`listOrdered`)){if(o){let n=r;for(s=void 0;n--;){let t=e[n];if(t[1].type===`lineEnding`||t[1].type===`lineEndingBlank`){if(t[0]===`exit`)continue;s&&(e[s][1].type=`lineEndingBlank`,a=!0),t[1].type=`lineEnding`,s=n}else if(t[1].type!==`linePrefix`&&t[1].type!==`blockQuotePrefix`&&t[1].type!==`blockQuotePrefixWhitespace`&&t[1].type!==`blockQuoteMarker`&&t[1].type!==`listItemIndent`)break}c&&(!s||c<s)&&(o._spread=!0),o.end=Object.assign({},s?e[s][1].start:t[1].end),u.push({at:s||r,event:[`exit`,o,t[2]]})}if(t[1].type===`listItemPrefix`){let e={type:`listItem`,_spread:!1,start:Object.assign({},t[1].start),end:void 0};o=e,u.push({at:r,event:[`enter`,e,t[2]]}),c=void 0,l=!0}}}let d=e.splice(t),f=0;for(r=-1;++r<d.length;){for(;f<u.length&&u[f].at===t+r;)e.push(u[f++].event);e.push(d[r])}e[t][1]._spread=a}function o(e,t){return n;function n(n){c.call(this,e(n),n),t&&t.call(this,n)}}function s(){this.stack.push({type:`fragment`,children:[]})}function c(e,t,n){this.stack[this.stack.length-1].children.push(e),this.stack.push(e),this.tokenStack.push([t,n||void 0]),e.position={start:wb(t.start),end:void 0}}function l(e){return t;function t(t){e&&e.call(this,t),u.call(this,t)}}function u(e,t){let n=this.stack.pop(),r=this.tokenStack.pop();if(!r)throw Error("Cannot close `"+e.type+"` ("+Kg({start:e.start,end:e.end})+`): it’s not open`);r[0].type!==e.type&&(t?t.call(this,e,r[0]):(r[1]||Db).call(this,e,r[0])),n.position.end=wb(e.end)}function d(){return k_(this.stack.pop())}function f(){this.data.expectingFirstListItemValue=!0}function p(e){if(this.data.expectingFirstListItemValue){let t=this.stack[this.stack.length-2];t.start=Number.parseInt(this.sliceSerialize(e),10),this.data.expectingFirstListItemValue=void 0}}function m(){let e=this.resume(),t=this.stack[this.stack.length-1];t.lang=e}function h(){let e=this.resume(),t=this.stack[this.stack.length-1];t.meta=e}function g(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=!0)}function _(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,``),this.data.flowCodeInside=void 0}function v(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e.replace(/(\r?\n|\r)$/g,``)}function y(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.label=t,n.identifier=H_(this.sliceSerialize(e)).toLowerCase()}function b(){let e=this.resume(),t=this.stack[this.stack.length-1];t.title=e}function x(){let e=this.resume(),t=this.stack[this.stack.length-1];t.url=e}function S(e){let t=this.stack[this.stack.length-1];t.depth||=this.sliceSerialize(e).length}function C(){this.data.setextHeadingSlurpLineEnding=!0}function w(e){let t=this.stack[this.stack.length-1];t.depth=this.sliceSerialize(e).codePointAt(0)===61?1:2}function T(){this.data.setextHeadingSlurpLineEnding=void 0}function E(e){let t=this.stack[this.stack.length-1].children,n=t[t.length-1];n&&n.type===`text`||(n=Oe(),n.position={start:wb(e.start),end:void 0},t.push(n)),this.stack.push(n)}function D(e){let t=this.stack.pop();t.value+=this.sliceSerialize(e),t.position.end=wb(e.end)}function O(e){let n=this.stack[this.stack.length-1];if(this.data.atHardBreak){let t=n.children[n.children.length-1];t.position.end=wb(e.end),this.data.atHardBreak=void 0}else!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(n.type)&&(E.call(this,e),D.call(this,e))}function ee(){this.data.atHardBreak=!0}function te(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e}function ne(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e}function k(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e}function re(){let e=this.stack[this.stack.length-1];if(this.data.inReference){let t=this.data.referenceType||`shortcut`;e.type+=`Reference`,e.referenceType=t,delete e.url,delete e.title}else delete e.identifier,delete e.label;this.data.referenceType=void 0}function ie(){let e=this.stack[this.stack.length-1];if(this.data.inReference){let t=this.data.referenceType||`shortcut`;e.type+=`Reference`,e.referenceType=t,delete e.url,delete e.title}else delete e.identifier,delete e.label;this.data.referenceType=void 0}function ae(e){let t=this.sliceSerialize(e),n=this.stack[this.stack.length-2];n.label=yb(t),n.identifier=H_(t).toLowerCase()}function A(){let e=this.stack[this.stack.length-1],t=this.resume(),n=this.stack[this.stack.length-1];this.data.inReference=!0,n.type===`link`?n.children=e.children:n.alt=t}function oe(){let e=this.resume(),t=this.stack[this.stack.length-1];t.url=e}function se(){let e=this.resume(),t=this.stack[this.stack.length-1];t.title=e}function ce(){this.data.inReference=void 0}function le(){this.data.referenceType=`collapsed`}function ue(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.label=t,n.identifier=H_(this.sliceSerialize(e)).toLowerCase(),this.data.referenceType=`full`}function de(e){this.data.characterReferenceType=e.type}function fe(e){let t=this.sliceSerialize(e),n=this.data.characterReferenceType,r;n?(r=V_(t,n===`characterReferenceMarkerNumeric`?10:16),this.data.characterReferenceType=void 0):r=P_(t);let i=this.stack[this.stack.length-1];i.value+=r}function pe(e){let t=this.stack.pop();t.position.end=wb(e.end)}function me(e){D.call(this,e);let t=this.stack[this.stack.length-1];t.url=this.sliceSerialize(e)}function he(e){D.call(this,e);let t=this.stack[this.stack.length-1];t.url=`mailto:`+this.sliceSerialize(e)}function ge(){return{type:`blockquote`,children:[],position:void 0}}function _e(){return{type:`code`,lang:null,meta:null,value:``,position:void 0}}function ve(){return{type:`inlineCode`,value:``,position:void 0}}function ye(){return{type:`definition`,identifier:``,label:null,title:null,url:``,position:void 0}}function j(){return{type:`emphasis`,children:[],position:void 0}}function M(){return{type:`heading`,depth:0,children:[],position:void 0}}function be(){return{type:`break`,position:void 0}}function xe(){return{type:`html`,value:``,position:void 0}}function Se(){return{type:`image`,title:null,url:``,alt:null,position:void 0}}function Ce(){return{type:`link`,title:null,url:``,children:[],position:void 0}}function we(e){return{type:`list`,ordered:e.type===`listOrdered`,start:null,spread:e._spread,children:[],position:void 0}}function Te(e){return{type:`listItem`,spread:e._spread,checked:null,children:[],position:void 0}}function Ee(){return{type:`paragraph`,children:[],position:void 0}}function De(){return{type:`strong`,children:[],position:void 0}}function Oe(){return{type:`text`,value:``,position:void 0}}function ke(){return{type:`thematicBreak`,position:void 0}}}function wb(e){return{line:e.line,column:e.column,offset:e.offset}}function Tb(e,t){let n=-1;for(;++n<t.length;){let r=t[n];Array.isArray(r)?Tb(e,r):Eb(e,r)}}function Eb(e,t){let n;for(n in t)if(xb.call(t,n))switch(n){case`canContainEols`:{let r=t[n];r&&e[n].push(...r);break}case`transforms`:{let r=t[n];r&&e[n].push(...r);break}case`afterExit`:case`beforeEnter`:{let r=t[n];r&&e[n].push(r);break}case`enter`:case`exit`:{let r=t[n];r&&Object.assign(e[n],r);break}}}function Db(e,t){throw Error(e?"Cannot close `"+e.type+"` ("+Kg({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+Kg({start:t.start,end:t.end})+`) is open`:"Cannot close document, a token (`"+t.type+"`, "+Kg({start:t.start,end:t.end})+`) is still open`)}function Ob(e){let t=this;t.parser=n;function n(n){return Sb(n,{...t.data(`settings`),...e,extensions:t.data(`micromarkExtensions`)||[],mdastExtensions:t.data(`fromMarkdownExtensions`)||[]})}}function kb(e,t){let n={type:`element`,tagName:`blockquote`,properties:{},children:e.wrap(e.all(t),!0)};return e.patch(t,n),e.applyData(t,n)}function Ab(e,t){let n={type:`element`,tagName:`br`,properties:{},children:[]};return e.patch(t,n),[e.applyData(t,n),{type:`text`,value:`
`}]}function jb(e,t){let n=t.value?t.value+`
`:``,r={},i=t.lang?t.lang.split(/\s+/):[];i.length>0&&(r.className=[`language-`+i[0]]);let a={type:`element`,tagName:`code`,properties:r,children:[{type:`text`,value:n}]};return t.meta&&(a.data={meta:t.meta}),e.patch(t,a),a=e.applyData(t,a),a={type:`element`,tagName:`pre`,properties:{},children:[a]},e.patch(t,a),a}function Mb(e,t){let n={type:`element`,tagName:`del`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Nb(e,t){let n={type:`element`,tagName:`em`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Pb(e,t){let n=typeof e.options.clobberPrefix==`string`?e.options.clobberPrefix:`user-content-`,r=String(t.identifier).toUpperCase(),i=ev(r.toLowerCase()),a=e.footnoteOrder.indexOf(r),o,s=e.footnoteCounts.get(r);s===void 0?(s=0,e.footnoteOrder.push(r),o=e.footnoteOrder.length):o=a+1,s+=1,e.footnoteCounts.set(r,s);let c={type:`element`,tagName:`a`,properties:{href:`#`+n+`fn-`+i,id:n+`fnref-`+i+(s>1?`-`+s:``),dataFootnoteRef:!0,ariaDescribedBy:[`footnote-label`]},children:[{type:`text`,value:String(o)}]};e.patch(t,c);let l={type:`element`,tagName:`sup`,properties:{},children:[c]};return e.patch(t,l),e.applyData(t,l)}function Fb(e,t){let n={type:`element`,tagName:`h`+t.depth,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Ib(e,t){if(e.options.allowDangerousHtml){let n={type:`raw`,value:t.value};return e.patch(t,n),e.applyData(t,n)}}function Lb(e,t){let n=t.referenceType,r=`]`;if(n===`collapsed`?r+=`[]`:n===`full`&&(r+=`[`+(t.label||t.identifier)+`]`),t.type===`imageReference`)return[{type:`text`,value:`![`+t.alt+r}];let i=e.all(t),a=i[0];a&&a.type===`text`?a.value=`[`+a.value:i.unshift({type:`text`,value:`[`});let o=i[i.length-1];return o&&o.type===`text`?o.value+=r:i.push({type:`text`,value:r}),i}function Rb(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return Lb(e,t);let i={src:ev(r.url||``),alt:t.alt};r.title!==null&&r.title!==void 0&&(i.title=r.title);let a={type:`element`,tagName:`img`,properties:i,children:[]};return e.patch(t,a),e.applyData(t,a)}function zb(e,t){let n={src:ev(t.url)};t.alt!==null&&t.alt!==void 0&&(n.alt=t.alt),t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:`element`,tagName:`img`,properties:n,children:[]};return e.patch(t,r),e.applyData(t,r)}function Bb(e,t){let n={type:`text`,value:t.value.replace(/\r?\n|\r/g,` `)};e.patch(t,n);let r={type:`element`,tagName:`code`,properties:{},children:[n]};return e.patch(t,r),e.applyData(t,r)}function Vb(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return Lb(e,t);let i={href:ev(r.url||``)};r.title!==null&&r.title!==void 0&&(i.title=r.title);let a={type:`element`,tagName:`a`,properties:i,children:e.all(t)};return e.patch(t,a),e.applyData(t,a)}function Hb(e,t){let n={href:ev(t.url)};t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:`element`,tagName:`a`,properties:n,children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Ub(e,t,n){let r=e.all(t),i=n?Wb(n):Gb(t),a={},o=[];if(typeof t.checked==`boolean`){let e=r[0],n;e&&e.type===`element`&&e.tagName===`p`?n=e:(n={type:`element`,tagName:`p`,properties:{},children:[]},r.unshift(n)),n.children.length>0&&n.children.unshift({type:`text`,value:` `}),n.children.unshift({type:`element`,tagName:`input`,properties:{type:`checkbox`,checked:t.checked,disabled:!0},children:[]}),a.className=[`task-list-item`]}let s=-1;for(;++s<r.length;){let e=r[s];(i||s!==0||e.type!==`element`||e.tagName!==`p`)&&o.push({type:`text`,value:`
`}),e.type===`element`&&e.tagName===`p`&&!i?o.push(...e.children):o.push(e)}let c=r[r.length-1];c&&(i||c.type!==`element`||c.tagName!==`p`)&&o.push({type:`text`,value:`
`});let l={type:`element`,tagName:`li`,properties:a,children:o};return e.patch(t,l),e.applyData(t,l)}function Wb(e){let t=!1;if(e.type===`list`){t=e.spread||!1;let n=e.children,r=-1;for(;!t&&++r<n.length;)t=Gb(n[r])}return t}function Gb(e){return e.spread??e.children.length>1}function Kb(e,t){let n={},r=e.all(t),i=-1;for(typeof t.start==`number`&&t.start!==1&&(n.start=t.start);++i<r.length;){let e=r[i];if(e.type===`element`&&e.tagName===`li`&&e.properties&&Array.isArray(e.properties.className)&&e.properties.className.includes(`task-list-item`)){n.className=[`contains-task-list`];break}}let a={type:`element`,tagName:t.ordered?`ol`:`ul`,properties:n,children:e.wrap(r,!0)};return e.patch(t,a),e.applyData(t,a)}function qb(e,t){let n={type:`element`,tagName:`p`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Jb(e,t){let n={type:`root`,children:e.wrap(e.all(t))};return e.patch(t,n),e.applyData(t,n)}function Yb(e,t){let n={type:`element`,tagName:`strong`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Xb(e,t){let n=e.all(t),r=n.shift(),i=[];if(r){let n={type:`element`,tagName:`thead`,properties:{},children:e.wrap([r],!0)};e.patch(t.children[0],n),i.push(n)}if(n.length>0){let r={type:`element`,tagName:`tbody`,properties:{},children:e.wrap(n,!0)},a=Ug(t.children[1]),o=Hg(t.children[t.children.length-1]);a&&o&&(r.position={start:a,end:o}),i.push(r)}let a={type:`element`,tagName:`table`,properties:{},children:e.wrap(i,!0)};return e.patch(t,a),e.applyData(t,a)}function Zb(e,t,n){let r=n?n.children:void 0,i=(r?r.indexOf(t):1)===0?`th`:`td`,a=n&&n.type===`table`?n.align:void 0,o=a?a.length:t.children.length,s=-1,c=[];for(;++s<o;){let n=t.children[s],r={},o=a?a[s]:void 0;o&&(r.align=o);let l={type:`element`,tagName:i,properties:r,children:[]};n&&(l.children=e.all(n),e.patch(n,l),l=e.applyData(n,l)),c.push(l)}let l={type:`element`,tagName:`tr`,properties:{},children:e.wrap(c,!0)};return e.patch(t,l),e.applyData(t,l)}function Qb(e,t){let n={type:`element`,tagName:`td`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}var $b=9,ex=32;function tx(e){let t=String(e),n=/\r?\n|\r/g,r=n.exec(t),i=0,a=[];for(;r;)a.push(nx(t.slice(i,r.index),i>0,!0),r[0]),i=r.index+r[0].length,r=n.exec(t);return a.push(nx(t.slice(i),i>0,!1)),a.join(``)}function nx(e,t,n){let r=0,i=e.length;if(t){let t=e.codePointAt(r);for(;t===$b||t===ex;)r++,t=e.codePointAt(r)}if(n){let t=e.codePointAt(i-1);for(;t===$b||t===ex;)i--,t=e.codePointAt(i-1)}return i>r?e.slice(r,i):``}function rx(e,t){let n={type:`text`,value:tx(String(t.value))};return e.patch(t,n),e.applyData(t,n)}function ix(e,t){let n={type:`element`,tagName:`hr`,properties:{},children:[]};return e.patch(t,n),e.applyData(t,n)}var ax={blockquote:kb,break:Ab,code:jb,delete:Mb,emphasis:Nb,footnoteReference:Pb,heading:Fb,html:Ib,imageReference:Rb,image:zb,inlineCode:Bb,linkReference:Vb,link:Hb,listItem:Ub,list:Kb,paragraph:qb,root:Jb,strong:Yb,table:Xb,tableCell:Qb,tableRow:Zb,text:rx,thematicBreak:ix,toml:ox,yaml:ox,definition:ox,footnoteDefinition:ox};function ox(){}var{defineProperty:sx}=Object,cx=typeof self==`object`?self:globalThis,lx=(e,t)=>{switch(e){case`Function`:case`SharedWorker`:case`Worker`:case`eval`:case`setInterval`:case`setTimeout`:throw TypeError(`unable to deserialize `+e)}return new cx[e](t)},ux=(e,t)=>{let n=(t,n)=>(e.set(n,t),t),r=i=>{if(e.has(i))return e.get(i);let[a,o]=t[i];switch(a){case 0:case-1:return n(o,i);case 1:{let e=n([],i);for(let t of o)e.push(r(t));return e}case 2:{let e=n({},i);for(let[t,n]of o){let i=r(t),a=r(n);i===`__proto__`?sx(e,i,{value:a,configurable:!0,enumerable:!0,writable:!0}):e[i]=a}return e}case 3:return n(new Date(o),i);case 4:{let{source:e,flags:t}=o;return n(new RegExp(e,t),i)}case 5:{let e=n(new Map,i);for(let[t,n]of o)e.set(r(t),r(n));return e}case 6:{let e=n(new Set,i);for(let t of o)e.add(r(t));return e}case 7:{let{name:e,message:t}=o;return n(typeof cx[e]==`function`?lx(e,t):Error(t),i)}case 8:return n(BigInt(o),i);case`BigInt`:return n(Object(BigInt(o)),i);case`ArrayBuffer`:return n(new Uint8Array(o).buffer,o);case`DataView`:{let{buffer:e}=new Uint8Array(o);return n(new DataView(e),o)}case`-0`:return-0}return n(lx(a,o),i)};return r},dx=e=>ux(new Map,e)(0),fx=``,{toString:px}={},{keys:mx,is:hx}=Object,gx=e=>{let t=typeof e;if(t!==`object`||!e)return[0,t];let n=px.call(e).slice(8,-1);switch(n){case`Array`:return[1,fx];case`Object`:return[2,fx];case`Date`:return[3,fx];case`RegExp`:return[4,fx];case`Map`:return[5,fx];case`Set`:return[6,fx];case`DataView`:return[1,n]}return n.includes(`Array`)?[1,n]:e instanceof Error?[7,e.name||`Error`]:[2,n]},_x=([e,t])=>e===0&&(t===`function`||t===`symbol`),vx=(e,t,n,r)=>{let i=(e,t)=>{let i=r.push(e)-1;return n.set(t,i),i},a=o=>{if(n.has(o))return n.get(o);let[s,c]=gx(o);switch(s){case 0:{let t=o;switch(c){case`bigint`:s=8,t=o.toString();break;case`number`:if(!o&&hx(o,-0))return r.push([`-0`])-1;break;case`function`:case`symbol`:if(e)throw TypeError(`unable to serialize `+c);t=null;break;case`undefined`:return i([-1],o)}return i([s,t],o)}case 1:{if(c){let e=o;return c===`DataView`?e=new Uint8Array(o.buffer):c===`ArrayBuffer`&&(e=new Uint8Array(o)),i([c,[...e]],o)}let e=[],t=i([s,e],o);for(let t of o)e.push(a(t));return t}case 2:{if(c)switch(c){case`BigInt`:return i([c,o.toString()],o);case`Boolean`:case`Number`:case`String`:return i([c,o.valueOf()],o)}if(t&&`toJSON`in o)return a(o.toJSON());let n=[],r=i([s,n],o);for(let t of mx(o))(e||!_x(gx(o[t])))&&n.push([a(t),a(o[t])]);return r}case 3:return i([s,isNaN(o.getTime())?fx:o.toISOString()],o);case 4:{let{source:e,flags:t}=o;return i([s,{source:e,flags:t}],o)}case 5:{let t=[],n=i([s,t],o);for(let[n,r]of o)(e||!(_x(gx(n))||_x(gx(r))))&&t.push([a(n),a(r)]);return n}case 6:{let t=[],n=i([s,t],o);for(let n of o)(e||!_x(gx(n)))&&t.push(a(n));return n}}let{message:l}=o;return i([s,{name:c,message:l}],o)};return a},yx=(e,{json:t,lossy:n}={})=>{let r=[];return vx(!(t||n),!!t,new Map,r)(e),r},bx=typeof structuredClone==`function`?(e,t)=>t&&(`json`in t||`lossy`in t)?dx(yx(e,t)):structuredClone(e):(e,t)=>dx(yx(e,t));function xx(e,t){let n=[{type:`text`,value:`↩`}];return t>1&&n.push({type:`element`,tagName:`sup`,properties:{},children:[{type:`text`,value:String(t)}]}),n}function Sx(e,t){return`Back to reference `+(e+1)+(t>1?`-`+t:``)}function Cx(e){let t=typeof e.options.clobberPrefix==`string`?e.options.clobberPrefix:`user-content-`,n=e.options.footnoteBackContent||xx,r=e.options.footnoteBackLabel||Sx,i=e.options.footnoteLabel||`Footnotes`,a=e.options.footnoteLabelTagName||`h2`,o=e.options.footnoteLabelProperties||{className:[`sr-only`]},s=[],c=-1;for(;++c<e.footnoteOrder.length;){let i=e.footnoteById.get(e.footnoteOrder[c]);if(!i)continue;let a=e.all(i),o=String(i.identifier).toUpperCase(),l=ev(o.toLowerCase()),u=0,d=[],f=e.footnoteCounts.get(o);for(;f!==void 0&&++u<=f;){d.length>0&&d.push({type:`text`,value:` `});let e=typeof n==`string`?n:n(c,u);typeof e==`string`&&(e={type:`text`,value:e}),d.push({type:`element`,tagName:`a`,properties:{href:`#`+t+`fnref-`+l+(u>1?`-`+u:``),dataFootnoteBackref:``,ariaLabel:typeof r==`string`?r:r(c,u),className:[`data-footnote-backref`]},children:Array.isArray(e)?e:[e]})}let p=a[a.length-1];if(p&&p.type===`element`&&p.tagName===`p`){let e=p.children[p.children.length-1];e&&e.type===`text`?e.value+=` `:p.children.push({type:`text`,value:` `}),p.children.push(...d)}else a.push(...d);let m={type:`element`,tagName:`li`,properties:{id:t+`fn-`+l},children:e.wrap(a,!0)};e.patch(i,m),s.push(m)}if(s.length!==0)return{type:`element`,tagName:`section`,properties:{dataFootnotes:!0,className:[`footnotes`]},children:[{type:`element`,tagName:a,properties:{...bx(o),id:`footnote-label`},children:[{type:`text`,value:i}]},{type:`text`,value:`
`},{type:`element`,tagName:`ol`,properties:{},children:e.wrap(s,!0)},{type:`text`,value:`
`}]}}var wx=(function(e){if(e==null)return kx;if(typeof e==`function`)return Ox(e);if(typeof e==`object`)return Array.isArray(e)?Tx(e):Ex(e);if(typeof e==`string`)return Dx(e);throw Error(`Expected function, string, or object as test`)});function Tx(e){let t=[],n=-1;for(;++n<e.length;)t[n]=wx(e[n]);return Ox(r);function r(...e){let n=-1;for(;++n<t.length;)if(t[n].apply(this,e))return!0;return!1}}function Ex(e){let t=e;return Ox(n);function n(n){let r=n,i;for(i in e)if(r[i]!==t[i])return!1;return!0}}function Dx(e){return Ox(t);function t(t){return t&&t.type===e}}function Ox(e){return t;function t(t,n,r){return!!(Ax(t)&&e.call(this,t,typeof n==`number`?n:void 0,r||void 0))}}function kx(){return!0}function Ax(e){return typeof e==`object`&&!!e&&`type`in e}function jx(e){return e}var Mx=[],Nx=`skip`;function Px(e,t,n,r){if(!e||typeof e!=`object`)throw Error("Unexpected value `"+e+"` for `tree`, expected node");let i=!0,a,o,s,c;if(typeof n==`function`||n&&typeof n==`object`?(a=t,o=n,r&&(i=!1)):(o=t,n&&(i=!1)),typeof o==`function`)s=o;else if(o&&typeof o==`object`){if(o.enter!==null&&o.enter!==void 0){if(typeof o.enter==`function`)s=o.enter;else throw Error("Unexpected value `"+o.enter+"` for `visitors.enter`, expected optional visitor")}if(typeof o.exit==`function`)c=o.exit;else throw Error("Unexpected value `"+o.exit+"` for `visitors.exit`, expected visitor (pass a visitor directly if you only want an enter visitor)")}else throw Error("Unexpected value `"+o+"` for `enter` or `visitors`, expected visitor or object with visitors");let l=wx(a),u=i?1:-1;d(e,void 0,[])();function d(e,t,n){let r=e&&typeof e==`object`?e:{};if(typeof r.type==`string`){let t=typeof r.tagName==`string`?r.tagName:typeof r.name==`string`?r.name:void 0;Object.defineProperty(o,"name",{value:`node (`+jx(e.type+(t?`<`+t+`>`:``))+`)`})}return o;function o(){let r=!a||l(e,t,n[n.length-1]||void 0),o=Mx;if(s&&r&&(o=Fx(s(e,n,t)),o[0]===!1))return o;if(`children`in e&&e.children){let t=e;if(t.children&&o[0]!==`skip`){let e=(i?-1:t.children.length)+u,r=[...n,t];for(;e>-1&&e<t.children.length;){let n=t.children[e],i=d(n,e,r)();if(i[0]===!1)return i;e=typeof i[1]==`number`?i[1]:e+u}}}if(c&&r){let r=Fx(c(e,n,t));if(r[0]===`skip`)throw Error("Unexpected value `"+r[0]+"` from `exit`, expected `CONTINUE`, `EXIT`, index, or nothing");if(r[0]===!1||typeof r[1]==`number`)return r}return o}}}function Fx(e){return Array.isArray(e)?e:typeof e==`number`?[!0,e]:e==null?Mx:[e]}function Ix(e,t,n,r){let i,a,o;typeof n==`function`||n&&typeof n==`object`?(i=t,a=n,o=r):(a=t,o=n),typeof a==`function`?Px(e,i,Rx(a),o):Px(e,i,Lx(a),o)}function Lx(e){return!e||typeof e!=`object`?e:{enter:typeof e.enter==`function`?Rx(e.enter):e.enter,exit:typeof e.exit==`function`?Rx(e.exit):e.exit}}function Rx(e){return t;function t(t,n,r){return e(t,r,n[n.length-1])}}var zx={}.hasOwnProperty,Bx={};function Vx(e,t){let n=t||Bx,r=new Map,i=new Map,a={all:s,applyData:Ux,definitionById:r,footnoteById:i,footnoteCounts:new Map,footnoteOrder:[],handlers:{...ax,...n.handlers},one:o,options:n,patch:Hx,wrap:Gx};return Ix(e,function(e){if(e.type===`definition`||e.type===`footnoteDefinition`){let t=e.type===`definition`?r:i,n=String(e.identifier).toUpperCase();t.has(n)||t.set(n,e)}}),a;function o(e,t){let n=e.type,r=a.handlers[n];if(zx.call(a.handlers,n)&&r)return r(a,e,t);if(a.options.passThrough&&a.options.passThrough.includes(n)){if(`children`in e){let{children:t,...n}=e,r=bx(n);return r.children=a.all(e),r}return bx(e)}return(a.options.unknownHandler||Wx)(a,e,t)}function s(e){let t=[];if(`children`in e){let n=e.children,r=-1;for(;++r<n.length;){let i=a.one(n[r],e);if(i){if(r&&n[r-1].type===`break`&&(!Array.isArray(i)&&i.type===`text`&&(i.value=Kx(i.value)),!Array.isArray(i)&&i.type===`element`)){let e=i.children[0];e&&e.type===`text`&&(e.value=Kx(e.value))}Array.isArray(i)?t.push(...i):t.push(i)}}}return t}}function Hx(e,t){e.position&&(t.position=Gg(e))}function Ux(e,t){let n=t;if(e&&e.data){let t=e.data.hName,r=e.data.hChildren,i=e.data.hProperties;typeof t==`string`&&(n.type===`element`?n.tagName=t:n={type:`element`,tagName:t,properties:{},children:`children`in n?n.children:[n]}),n.type===`element`&&i&&Object.assign(n.properties,bx(i)),`children`in n&&n.children&&r!=null&&(n.children=r)}return n}function Wx(e,t){let n=t.data||{},r=`value`in t&&!(zx.call(n,`hProperties`)||zx.call(n,`hChildren`))?{type:`text`,value:t.value}:{type:`element`,tagName:`div`,properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Gx(e,t){let n=[],r=-1;for(t&&n.push({type:`text`,value:`
`});++r<e.length;)r&&n.push({type:`text`,value:`
`}),n.push(e[r]);return t&&e.length>0&&n.push({type:`text`,value:`
`}),n}function Kx(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)t++,n=e.charCodeAt(t);return e.slice(t)}function qx(e,t){let n=Vx(e,t),r=n.one(e,void 0),i=Cx(n),a=Array.isArray(r)?{type:`root`,children:r}:r||{type:`root`,children:[]};return i&&(`children`in a,a.children.push({type:`text`,value:`
`},i)),a}function Jx(e,t){return e&&`run`in e?async function(n,r){let i=qx(n,{file:r,...t});await e.run(i,r)}:function(n,r){return qx(n,{file:r,...e||t})}}function Yx(e){if(e)throw e}var Xx=o(((e,t)=>{var n=Object.prototype.hasOwnProperty,r=Object.prototype.toString,i=Object.defineProperty,a=Object.getOwnPropertyDescriptor,o=function(e){return typeof Array.isArray==`function`?Array.isArray(e):r.call(e)===`[object Array]`},s=function(e){if(!e||r.call(e)!==`[object Object]`)return!1;var t=n.call(e,`constructor`),i=e.constructor&&e.constructor.prototype&&n.call(e.constructor.prototype,`isPrototypeOf`);if(e.constructor&&!t&&!i)return!1;for(var a in e);return a===void 0||n.call(e,a)},c=function(e,t){i&&t.name===`__proto__`?i(e,t.name,{enumerable:!0,configurable:!0,value:t.newValue,writable:!0}):e[t.name]=t.newValue},l=function(e,t){if(t===`__proto__`){if(!n.call(e,t))return;if(a)return a(e,t).value}return e[t]};t.exports=function e(){var t,n,r,i,a,u,d=arguments[0],f=1,p=arguments.length,m=!1;for(typeof d==`boolean`&&(m=d,d=arguments[1]||{},f=2),(d==null||typeof d!=`object`&&typeof d!=`function`)&&(d={});f<p;++f)if(t=arguments[f],t!=null)for(n in t)r=l(d,n),i=l(t,n),d!==i&&(m&&i&&(s(i)||(a=o(i)))?(a?(a=!1,u=r&&o(r)?r:[]):u=r&&s(r)?r:{},c(d,{name:n,newValue:e(m,u,i)})):i!==void 0&&c(d,{name:n,newValue:i}));return d}}));function Zx(e){if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function Qx(){let e=[],t={run:n,use:r};return t;function n(...t){let n=-1,r=t.pop();if(typeof r!=`function`)throw TypeError(`Expected function as last argument, not `+r);i(null,...t);function i(a,...o){let s=e[++n],c=-1;if(a)r(a);else{for(;++c<t.length;)(o[c]===null||o[c]===void 0)&&(o[c]=t[c]);t=o,s?$x(s,i)(...o):r(null,...o)}}}function r(n){if(typeof n!=`function`)throw TypeError("Expected `middelware` to be a function, not "+n);return e.push(n),t}}function $x(e,t){let n;return r;function r(...t){let r=e.length>t.length,o;r&&t.push(i);try{o=e.apply(this,t)}catch(e){let t=e;if(r&&n)throw t;return i(t)}r||(o&&o.then&&typeof o.then==`function`?o.then(a,i):o instanceof Error?i(o):a(o))}function i(e,...r){n||(n=!0,t(e,...r))}function a(e){i(null,e)}}var eS={basename:tS,dirname:nS,extname:rS,join:iS,sep:`/`};function tS(e,t){if(t!==void 0&&typeof t!=`string`)throw TypeError(`"ext" argument must be a string`);sS(e);let n=0,r=-1,i=e.length,a;if(t===void 0||t.length===0||t.length>e.length){for(;i--;)if(e.codePointAt(i)===47){if(a){n=i+1;break}}else r<0&&(a=!0,r=i+1);return r<0?``:e.slice(n,r)}if(t===e)return``;let o=-1,s=t.length-1;for(;i--;)if(e.codePointAt(i)===47){if(a){n=i+1;break}}else o<0&&(a=!0,o=i+1),s>-1&&(e.codePointAt(i)===t.codePointAt(s--)?s<0&&(r=i):(s=-1,r=o));return n===r?r=o:r<0&&(r=e.length),e.slice(n,r)}function nS(e){if(sS(e),e.length===0)return`.`;let t=-1,n=e.length,r;for(;--n;)if(e.codePointAt(n)===47){if(r){t=n;break}}else r||=!0;return t<0?e.codePointAt(0)===47?`/`:`.`:t===1&&e.codePointAt(0)===47?`//`:e.slice(0,t)}function rS(e){sS(e);let t=e.length,n=-1,r=0,i=-1,a=0,o;for(;t--;){let s=e.codePointAt(t);if(s===47){if(o){r=t+1;break}}else n<0&&(o=!0,n=t+1),s===46?i<0?i=t:a!==1&&(a=1):i>-1&&(a=-1)}return i<0||n<0||a===0||a===1&&i===n-1&&i===r+1?``:e.slice(i,n)}function iS(...e){let t=-1,n;for(;++t<e.length;)sS(e[t]),e[t]&&(n=n===void 0?e[t]:n+`/`+e[t]);return n===void 0?`.`:aS(n)}function aS(e){sS(e);let t=e.codePointAt(0)===47,n=oS(e,!t);return n.length===0&&!t&&(n=`.`),n.length>0&&e.codePointAt(e.length-1)===47&&(n+=`/`),t?`/`+n:n}function oS(e,t){let n=``,r=0,i=-1,a=0,o=-1,s,c;for(;++o<=e.length;){if(o<e.length)s=e.codePointAt(o);else if(s===47)break;else s=47;if(s===47){if(i!==o-1&&a!==1){if(i!==o-1&&a===2){if(n.length<2||r!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if(c=n.lastIndexOf(`/`),c!==n.length-1){c<0?(n=``,r=0):(n=n.slice(0,c),r=n.length-1-n.lastIndexOf(`/`)),i=o,a=0;continue}}else if(n.length>0){n=``,r=0,i=o,a=0;continue}}t&&(n=n.length>0?n+`/..`:`..`,r=2)}else n.length>0?n+=`/`+e.slice(i+1,o):n=e.slice(i+1,o),r=o-i-1}i=o,a=0}else s===46&&a>-1?a++:a=-1}return n}function sS(e){if(typeof e!=`string`)throw TypeError(`Path must be a string. Received `+JSON.stringify(e))}var cS={cwd:lS};function lS(){return`/`}function uS(e){return!!(typeof e==`object`&&e&&`href`in e&&e.href&&`protocol`in e&&e.protocol&&e.auth===void 0)}function dS(e){if(typeof e==`string`)e=new URL(e);else if(!uS(e)){let t=TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code=`ERR_INVALID_ARG_TYPE`,t}if(e.protocol!==`file:`){let e=TypeError(`The URL must be of scheme file`);throw e.code=`ERR_INVALID_URL_SCHEME`,e}return fS(e)}function fS(e){if(e.hostname!==``){let e=TypeError(`File URL host must be "localhost" or empty on darwin`);throw e.code=`ERR_INVALID_FILE_URL_HOST`,e}let t=e.pathname,n=-1;for(;++n<t.length;)if(t.codePointAt(n)===37&&t.codePointAt(n+1)===50){let e=t.codePointAt(n+2);if(e===70||e===102){let e=TypeError(`File URL path must not include encoded / characters`);throw e.code=`ERR_INVALID_FILE_URL_PATH`,e}}return decodeURIComponent(t)}var pS=[`history`,`path`,`basename`,`stem`,`extname`,`dirname`],mS=class{constructor(e){let t;t=e?uS(e)?{path:e}:typeof e==`string`||vS(e)?{value:e}:e:{},this.cwd=`cwd`in t?``:cS.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let n=-1;for(;++n<pS.length;){let e=pS[n];e in t&&t[e]!==void 0&&t[e]!==null&&(this[e]=e===`history`?[...t[e]]:t[e])}let r;for(r in t)pS.includes(r)||(this[r]=t[r])}get basename(){return typeof this.path==`string`?eS.basename(this.path):void 0}set basename(e){gS(e,`basename`),hS(e,`basename`),this.path=eS.join(this.dirname||``,e)}get dirname(){return typeof this.path==`string`?eS.dirname(this.path):void 0}set dirname(e){_S(this.basename,`dirname`),this.path=eS.join(e||``,this.basename)}get extname(){return typeof this.path==`string`?eS.extname(this.path):void 0}set extname(e){if(hS(e,`extname`),_S(this.dirname,`extname`),e){if(e.codePointAt(0)!==46)throw Error("`extname` must start with `.`");if(e.includes(`.`,1))throw Error("`extname` cannot contain multiple dots")}this.path=eS.join(this.dirname,this.stem+(e||``))}get path(){return this.history[this.history.length-1]}set path(e){uS(e)&&(e=dS(e)),gS(e,`path`),this.path!==e&&this.history.push(e)}get stem(){return typeof this.path==`string`?eS.basename(this.path,this.extname):void 0}set stem(e){gS(e,`stem`),hS(e,`stem`),this.path=eS.join(this.dirname||``,e+(this.extname||``))}fail(e,t,n){let r=this.message(e,t,n);throw r.fatal=!0,r}info(e,t,n){let r=this.message(e,t,n);return r.fatal=void 0,r}message(e,t,n){let r=new Xg(e,t,n);return this.path&&(r.name=this.path+`:`+r.name,r.file=this.path),r.fatal=!1,this.messages.push(r),r}toString(e){return this.value===void 0?``:typeof this.value==`string`?this.value:new TextDecoder(e||void 0).decode(this.value)}};function hS(e,t){if(e&&e.includes(eS.sep))throw Error("`"+t+"` cannot be a path: did not expect `"+eS.sep+"`")}function gS(e,t){if(!e)throw Error("`"+t+"` cannot be empty")}function _S(e,t){if(!e)throw Error("Setting `"+t+"` requires `path` to be set too")}function vS(e){return!!(e&&typeof e==`object`&&`byteLength`in e&&`byteOffset`in e)}var yS=(function(e){let t=this.constructor.prototype,n=t[e],r=function(){return n.apply(r,arguments)};return Object.setPrototypeOf(r,t),r}),bS=l(Xx(),1),xS={}.hasOwnProperty,SS=new class e extends yS{constructor(){super(`copy`),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=Qx()}copy(){let t=new e,n=-1;for(;++n<this.attachers.length;){let e=this.attachers[n];t.use(...e)}return t.data((0,bS.default)(!0,{},this.namespace)),t}data(e,t){return typeof e==`string`?arguments.length===2?(TS(`data`,this.frozen),this.namespace[e]=t,this):xS.call(this.namespace,e)&&this.namespace[e]||void 0:e?(TS(`data`,this.frozen),this.namespace=e,this):this.namespace}freeze(){if(this.frozen)return this;let e=this;for(;++this.freezeIndex<this.attachers.length;){let[t,...n]=this.attachers[this.freezeIndex];if(n[0]===!1)continue;n[0]===!0&&(n[0]=void 0);let r=t.call(e,...n);typeof r==`function`&&this.transformers.use(r)}return this.frozen=!0,this.freezeIndex=1/0,this}parse(e){this.freeze();let t=OS(e),n=this.parser||this.Parser;return CS(`parse`,n),n(String(t),t)}process(e,t){let n=this;return this.freeze(),CS(`process`,this.parser||this.Parser),wS(`process`,this.compiler||this.Compiler),t?r(void 0,t):new Promise(r);function r(r,i){let a=OS(e),o=n.parse(a);n.run(o,a,function(e,t,r){if(e||!t||!r)return s(e);let i=t,a=n.stringify(i,r);AS(a)?r.value=a:r.result=a,s(e,r)});function s(e,n){e||!n?i(e):r?r(n):t(void 0,n)}}}processSync(e){let t=!1,n;return this.freeze(),CS(`processSync`,this.parser||this.Parser),wS(`processSync`,this.compiler||this.Compiler),this.process(e,r),DS(`processSync`,`process`,t),n;function r(e,r){t=!0,Yx(e),n=r}}run(e,t,n){ES(e),this.freeze();let r=this.transformers;return!n&&typeof t==`function`&&(n=t,t=void 0),n?i(void 0,n):new Promise(i);function i(i,a){let o=OS(t);r.run(e,o,s);function s(t,r,o){let s=r||e;t?a(t):i?i(s):n(void 0,s,o)}}}runSync(e,t){let n=!1,r;return this.run(e,t,i),DS(`runSync`,`run`,n),r;function i(e,t){Yx(e),r=t,n=!0}}stringify(e,t){this.freeze();let n=OS(t),r=this.compiler||this.Compiler;return wS(`stringify`,r),ES(e),r(e,n)}use(e,...t){let n=this.attachers,r=this.namespace;if(TS(`use`,this.frozen),e!=null){if(typeof e==`function`)s(e,t);else if(typeof e==`object`)Array.isArray(e)?o(e):a(e);else throw TypeError("Expected usable value, not `"+e+"`")}return this;function i(e){if(typeof e==`function`)s(e,[]);else if(typeof e==`object`){if(Array.isArray(e)){let[t,...n]=e;s(t,n)}else a(e)}else throw TypeError("Expected usable value, not `"+e+"`")}function a(e){if(!(`plugins`in e)&&!(`settings`in e))throw Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");o(e.plugins),e.settings&&(r.settings=(0,bS.default)(!0,r.settings,e.settings))}function o(e){let t=-1;if(e!=null){if(Array.isArray(e))for(;++t<e.length;){let n=e[t];i(n)}else throw TypeError("Expected a list of plugins, not `"+e+"`")}}function s(e,t){let r=-1,i=-1;for(;++r<n.length;)if(n[r][0]===e){i=r;break}if(i===-1)n.push([e,...t]);else if(t.length>0){let[r,...a]=t,o=n[i][1];Zx(o)&&Zx(r)&&(r=(0,bS.default)(!0,o,r)),n[i]=[e,r,...a]}}}}().freeze();function CS(e,t){if(typeof t!=`function`)throw TypeError("Cannot `"+e+"` without `parser`")}function wS(e,t){if(typeof t!=`function`)throw TypeError("Cannot `"+e+"` without `compiler`")}function TS(e,t){if(t)throw Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function ES(e){if(!Zx(e)||typeof e.type!=`string`)throw TypeError("Expected node, got `"+e+"`")}function DS(e,t,n){if(!n)throw Error("`"+e+"` finished async. Use `"+t+"` instead")}function OS(e){return kS(e)?e:new mS(e)}function kS(e){return!!(e&&typeof e==`object`&&`message`in e&&`messages`in e)}function AS(e){return typeof e==`string`||jS(e)}function jS(e){return!!(e&&typeof e==`object`&&`byteLength`in e&&`byteOffset`in e)}var MS=[],NS={allowDangerousHtml:!0},PS=/^(https?|ircs?|mailto|xmpp)$/i,FS=[{from:`astPlugins`,id:`remove-buggy-html-in-markdown-parser`},{from:`allowDangerousHtml`,id:`remove-buggy-html-in-markdown-parser`},{from:`allowNode`,id:`replace-allownode-allowedtypes-and-disallowedtypes`,to:`allowElement`},{from:`allowedTypes`,id:`replace-allownode-allowedtypes-and-disallowedtypes`,to:`allowedElements`},{from:`className`,id:`remove-classname`},{from:`disallowedTypes`,id:`replace-allownode-allowedtypes-and-disallowedtypes`,to:`disallowedElements`},{from:`escapeHtml`,id:`remove-buggy-html-in-markdown-parser`},{from:`includeElementIndex`,id:`#remove-includeelementindex`},{from:`includeNodeIndex`,id:`change-includenodeindex-to-includeelementindex`},{from:`linkTarget`,id:`remove-linktarget`},{from:`plugins`,id:`change-plugins-to-remarkplugins`,to:`remarkPlugins`},{from:`rawSourcePos`,id:`#remove-rawsourcepos`},{from:`renderers`,id:`change-renderers-to-components`,to:`components`},{from:`source`,id:`change-source-to-children`,to:`children`},{from:`sourcePos`,id:`#remove-sourcepos`},{from:`transformImageUri`,id:`#add-urltransform`,to:`urlTransform`},{from:`transformLinkUri`,id:`#add-urltransform`,to:`urlTransform`}];function IS(e){let t=LS(e),n=RS(e);return zS(t.runSync(t.parse(n),n),e)}function LS(e){let t=e.rehypePlugins||MS,n=e.remarkPlugins||MS,r=e.remarkRehypeOptions?{...e.remarkRehypeOptions,...NS}:NS;return SS().use(Ob).use(n).use(Jx,r).use(t)}function RS(e){let t=e.children||``,n=new mS;return typeof t==`string`?n.value=t:``+t,n}function zS(e,t){let n=t.allowedElements,r=t.allowElement,i=t.components,a=t.disallowedElements,o=t.skipHtml,s=t.unwrapDisallowed,c=t.urlTransform||BS;for(let e of FS)Object.hasOwn(t,e.from)&&``+e.from+(e.to?"use `"+e.to+"` instead":`remove it`)+e.id;return Ix(e,l),i_(e,{Fragment:P.Fragment,components:i,ignoreInvalidStyle:!0,jsx:P.jsx,jsxs:P.jsxs,passKeys:!0,passNode:!0});function l(e,t,i){if(e.type===`raw`&&i&&typeof t==`number`)return o?i.children.splice(t,1):i.children[t]={type:`text`,value:e.value},t;if(e.type===`element`){let t;for(t in D_)if(Object.hasOwn(D_,t)&&Object.hasOwn(e.properties,t)){let n=e.properties[t],r=D_[t];(r===null||r.includes(e.tagName))&&(e.properties[t]=c(String(n||``),t,e))}}if(e.type===`element`){let o=n?!n.includes(e.tagName):a?a.includes(e.tagName):!1;if(!o&&r&&typeof t==`number`&&(o=!r(e,t,i)),o&&i&&typeof t==`number`)return s&&e.children?i.children.splice(t,1,...e.children):i.children.splice(t,1),t}}}function BS(e){let t=e.indexOf(`:`),n=e.indexOf(`?`),r=e.indexOf(`#`),i=e.indexOf(`/`);return t===-1||i!==-1&&t>i||n!==-1&&t>n||r!==-1&&t>r||PS.test(e.slice(0,t))?e:``}function VS(e){let t=e.type===`element`?e.tagName.toLowerCase():``,n=t.length===2&&t.charCodeAt(0)===104?t.charCodeAt(1):0;return n>48&&n<55?n-48:void 0}function HS(e){return`children`in e?WS(e):`value`in e?e.value:``}function US(e){return e.type===`text`?e.value:`children`in e?WS(e):``}function WS(e){let t=-1,n=[];for(;++t<e.children.length;)n[t]=US(e.children[t]);return n.join(``)}var GS={},KS=new Xf;function qS(e){let t=(e||GS).prefix||``;return function(e){KS.reset(),Ix(e,`element`,function(e){VS(e)&&!e.properties.id&&(e.properties.id=t+KS.slug(HS(e)))})}}function JS(e,t){let n=String(e);if(typeof t!=`string`)throw TypeError(`Expected character`);let r=0,i=n.indexOf(t);for(;i!==-1;)r++,i=n.indexOf(t,i+t.length);return r}function YS(e){if(typeof e!=`string`)throw TypeError(`Expected a string`);return e.replace(/[|\\{}()[\]^$+*?.]/g,`\\$&`).replace(/-/g,`\\x2d`)}function XS(e,t,n){let r=wx((n||{}).ignore||[]),i=ZS(t),a=-1;for(;++a<i.length;)Px(e,o);function o(e,t,n){if(e.type===`text`&&typeof n==`number`)return s(e,t,n);if(r(e,n,t[t.length-1]))return Nx}function s(e,t,n){let r=t[t.length-1],o=i[a][0],s=i[a][1],c=0,l=!1,u=[];o.lastIndex=0;let d=o.exec(e.value);for(;d;){let n=d.index,r={index:d.index,input:d.input,stack:[...t,e]},i=s(...d,r);if(typeof i==`string`&&(i=i.length>0?{type:`text`,value:i}:void 0),i===!1)o.lastIndex=n+1;else{if(c!==n&&f({type:`text`,value:e.value.slice(c,n)}),Array.isArray(i))for(let e of i)f(e);else i&&f(i);c=n+d[0].length,l=!0}if(!o.global)break;d=o.exec(e.value)}return l?(c<e.value.length&&f({type:`text`,value:e.value.slice(c)}),r.children.splice(n,1,...u)):u=[e],n+u.length;function f(e){let t=u[u.length-1];t&&t.type===`text`&&e.type===`text`?t.value+=e.value:u.push(e)}}}function ZS(e){if(!Array.isArray(e))throw TypeError(`Expected find and replace tuple or list of tuples`);let t=[],n=!e[0]||Array.isArray(e[0])?e:[e],r=-1;for(;++r<n.length;){let e=n[r];t.push([QS(e[0]),$S(e[1])])}return t}function QS(e){return typeof e==`string`?new RegExp(YS(e),`g`):e}function $S(e){return typeof e==`function`?e:function(){return e}}var eC=`phrasing`,tC=[`autolink`,`link`,`image`,`label`];function nC(){return{transforms:[uC],enter:{literalAutolink:iC,literalAutolinkEmail:aC,literalAutolinkHttp:aC,literalAutolinkWww:aC},exit:{literalAutolink:lC,literalAutolinkEmail:cC,literalAutolinkHttp:oC,literalAutolinkWww:sC}}}function rC(){return{unsafe:[{character:`@`,before:`[+\\-.\\w]`,after:`[\\-.\\w]`,inConstruct:eC,notInConstruct:tC},{character:`.`,before:`[Ww]`,after:`[\\-.\\w]`,inConstruct:eC,notInConstruct:tC},{character:`:`,before:`[ps]`,after:`\\/`,inConstruct:eC,notInConstruct:tC}]}}function iC(e){this.enter({type:`link`,title:null,url:``,children:[],position:void 0},e)}function aC(e){this.config.enter.autolinkProtocol.call(this,e)}function oC(e){this.config.exit.autolinkProtocol.call(this,e)}function sC(e){this.config.exit.data.call(this,e);let t=this.stack[this.stack.length-1];t.type,t.url=`http://`+this.sliceSerialize(e)}function cC(e){this.config.exit.autolinkEmail.call(this,e)}function lC(e){this.exit(e)}function uC(e){XS(e,[[/(?<![\da-z])(https?:\/\/|www(?=\.))([\w-]*\.[\w\-.]*)([^\t\n\r ]*)/gi,dC],[/(?<![\w+\-.@])xmpp:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)(\/(?:[\w\-/]|\.(?=[\dA-Za-z]))*)?/g,mC],[/(?<![\w+\-.@])mailto:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g,pC],[/(?<![\w+\-.]|(?:^|[^\d@A-Za-z])(?:mailto|xmpp):)([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g,fC]],{ignore:[`link`,`linkReference`]})}function dC(e,t,n,r,i){if(!_C(i))return!1;let a=``;if(/^w/i.test(t)&&(n=t+n,t=``,a=`http://`),Z_(n.charCodeAt(0))||!hC(n))return!1;let o=gC(n+r),s={type:`link`,title:null,url:a+t+o[0],children:[{type:`text`,value:t+o[0],position:void 0}],position:void 0};return o[1]?[s,{type:`text`,value:o[1],position:void 0}]:s}function fC(e,t,n){return!/[\d\-_]$/.test(n)&&{type:`link`,title:null,url:`mailto:`+t+`@`+n,children:[{type:`text`,value:t+`@`+n,position:void 0}],position:void 0}}function pC(e,t,n){if(/[\d\-_]$/.test(n))return!1;let r=`mailto:`+t+`@`+n;return{type:`link`,title:null,url:r,children:[{type:`text`,value:r,position:void 0}],position:void 0}}function mC(e,t,n,r,i){if(/[\d\-_]$/.test(n)||r&&(!/[A-Za-z]$/.test(r)||i.input.charAt(i.index+e.length)===`@`))return!1;let a=`xmpp:`+t+`@`+n+(r||``);return{type:`link`,title:null,url:a,children:[{type:`text`,value:a,position:void 0}],position:void 0}}function hC(e){let t=e.split(`.`);return!(t.length<2||t[t.length-1]&&(/_/.test(t[t.length-1])||!/[\dA-Za-z]/.test(t[t.length-1]))||t[t.length-2]&&(/_/.test(t[t.length-2])||!/[\dA-Za-z]/.test(t[t.length-2])))}function gC(e){let t=e.length;for(;t>0;){let n=e.charCodeAt(t-1);if(n===33||n===34||n===38||n===39||n===41||n===44||n===46||n===58||n===59||n===60||n===62||n===63||n===93||n===125)t--;else break}if(t===e.length)return[e,void 0];let n=e.slice(t);e=e.slice(0,t);let r=n.indexOf(`)`),i=JS(e,`(`),a=JS(e,`)`);for(;r!==-1&&i>a;)e+=n.slice(0,r+1),n=n.slice(r+1),r=n.indexOf(`)`),a++;return[e,n]}function _C(e){let t=e.input.charCodeAt(e.index-1);return e.index===0||Q_(t)||Z_(t)}DC.peek=EC;function vC(){this.buffer()}function yC(e){this.enter({type:`footnoteReference`,identifier:``,label:``},e)}function bC(){this.buffer()}function xC(e){this.enter({type:`footnoteDefinition`,identifier:``,label:``,children:[]},e)}function SC(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=H_(this.sliceSerialize(e)).toLowerCase(),n.label=t}function CC(e){this.exit(e)}function wC(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=H_(this.sliceSerialize(e)).toLowerCase(),n.label=t}function TC(e){this.exit(e)}function EC(){return`[`}function DC(e,t,n,r){let i=n.createTracker(r),a=i.move(`[^`),o=n.enter(`footnoteReference`),s=n.enter(`reference`);return a+=i.move(n.safe(n.associationId(e),{after:`]`,before:a})),s(),o(),a+=i.move(`]`),a}function OC(){return{enter:{gfmFootnoteCallString:vC,gfmFootnoteCall:yC,gfmFootnoteDefinitionLabelString:bC,gfmFootnoteDefinition:xC},exit:{gfmFootnoteCallString:SC,gfmFootnoteCall:CC,gfmFootnoteDefinitionLabelString:wC,gfmFootnoteDefinition:TC}}}function kC(e){let t=!1;return e&&e.firstLineBlank&&(t=!0),{handlers:{footnoteDefinition:n,footnoteReference:DC},unsafe:[{character:`[`,inConstruct:[`label`,`phrasing`,`reference`]}]};function n(e,n,r,i){let a=r.createTracker(i),o=a.move(`[^`),s=r.enter(`footnoteDefinition`),c=r.enter(`label`);return o+=a.move(r.safe(r.associationId(e),{before:o,after:`]`})),c(),o+=a.move(`]:`),e.children&&e.children.length>0&&(a.shift(4),o+=a.move((t?`
`:` `)+r.indentLines(r.containerFlow(e,a.current()),t?jC:AC))),s(),o}}function AC(e,t,n){return t===0?e:jC(e,t,n)}function jC(e,t,n){return(n?``:`    `)+e}var MC=[`autolink`,`destinationLiteral`,`destinationRaw`,`reference`,`titleQuote`,`titleApostrophe`];LC.attention=RC,LC.peek=zC;function NC(){return{canContainEols:[`delete`],enter:{strikethrough:FC},exit:{strikethrough:IC}}}function PC(){return{handlers:{delete:LC},unsafe:[{character:`~`,inConstruct:`phrasing`,notInConstruct:MC}]}}function FC(e){this.enter({type:`delete`,children:[],position:void 0},e)}function IC(e){this.exit(e)}function LC(e,t,n,r){let i=n.createTracker(r),a=n.stack.includes(`strikethrough`)?`~`:`~~`,o=n.enter(`strikethrough`),s=i.move(a);return s+=n.containerPhrasing(e,{...i.current(),before:s,after:`~`}),s+=i.move(a),o(),s}function RC(){return{construct:`strikethrough`,markers:[`~`],sizes:[2,1]}}function zC(){return`~`}function BC(e){return e.length}function VC(e,t){let n=t||{},r=(n.align||[]).concat(),i=n.stringLength||BC,a=[],o=[],s=[],c=[],l=0,u=-1;for(;++u<e.length;){let t=[],r=[],a=-1;for(e[u].length>l&&(l=e[u].length);++a<e[u].length;){let o=HC(e[u][a]);if(n.alignDelimiters!==!1){let e=i(o);r[a]=e,(c[a]===void 0||e>c[a])&&(c[a]=e)}t.push(o)}o[u]=t,s[u]=r}let d=-1;if(typeof r==`object`&&`length`in r)for(;++d<l;)a[d]=UC(r[d]);else{let e=UC(r);for(;++d<l;)a[d]=e}d=-1;let f=[],p=[];for(;++d<l;){let e=a[d],t=``,r=``;e===99?(t=`:`,r=`:`):e===108?t=`:`:e===114&&(r=`:`);let i=n.alignDelimiters===!1?1:Math.max(1,c[d]-t.length-r.length),o=t+`-`.repeat(i)+r;n.alignDelimiters!==!1&&(i=t.length+i+r.length,i>c[d]&&(c[d]=i),p[d]=i),f[d]=o}o.splice(1,0,f),s.splice(1,0,p),u=-1;let m=[];for(;++u<o.length;){let e=o[u],t=s[u],r=n.fillRows===!1?Math.max(1,o[u===1?0:u].length):l;d=-1;let i=[];for(;++d<r;){let o=e[d]||``,s=``,l=``;if(n.alignDelimiters!==!1){let e=c[d]-(t[d]||0),n=a[d];if(n===114)s=` `.repeat(e);else if(n===99){let t=e/2;e%2?(s=` `.repeat(t+.5),l=` `.repeat(t-.5)):(s=` `.repeat(t),l=s)}else l=` `.repeat(e)}n.delimiterStart!==!1&&!d&&i.push(`|`),n.padding===!1||n.alignDelimiters===!1&&o===``||n.delimiterStart===!1&&!d||i.push(` `),n.alignDelimiters!==!1&&i.push(s),i.push(o),n.alignDelimiters!==!1&&i.push(l),n.padding!==!1&&i.push(` `),(n.delimiterEnd!==!1||d!==r-1)&&i.push(`|`)}m.push(n.delimiterEnd===!1?i.join(``).replace(/ +$/,``):i.join(``))}return m.join(`
`)}function HC(e){return e==null?``:String(e)}function UC(e){let t=typeof e==`string`?e.codePointAt(0):0;return t===67||t===99?99:t===76||t===108?108:t===82||t===114?114:0}var WC=wx([`break`,`delete`,`emphasis`,`footnote`,`footnoteReference`,`image`,`imageReference`,`inlineCode`,`inlineMath`,`link`,`linkReference`,`mdxJsxTextElement`,`mdxTextExpression`,`strong`,`text`,`textDirective`]);function GC(e,t,n,r){let i=n.enter(`blockquote`),a=n.createTracker(r);a.move(`> `),a.shift(2);let o=n.indentLines(n.containerFlow(e,a.current()),KC);return i(),o}function KC(e,t,n){return`>`+(n?``:` `)+e}function qC(e,t){return JC(e,t.inConstruct,!0)&&!JC(e,t.notInConstruct,!1)}function JC(e,t,n){if(typeof t==`string`&&(t=[t]),!t||t.length===0)return n;let r=-1;for(;++r<t.length;)if(e.includes(t[r]))return!0;return!1}function YC(e,t,n,r){let i=-1;for(;++i<n.unsafe.length;){let e=n.unsafe[i];if(e.character===`
`&&!e.before&&!e.after&&qC(n.stack,e))return/[\t ]/.test(r.before)?``:` `}return`\\
`}function XC(e,t){let n=String(e),r=n.indexOf(t),i=r,a=0,o=0;if(typeof t!=`string`)throw TypeError(`Expected substring`);for(;r!==-1;)r===i?++a>o&&(o=a):a=1,i=r+t.length,r=n.indexOf(t,i);return o}function ZC(e,t){return!(t.options.fences!==!1||!e.value||e.lang||!/[^\n\r ]/.test(e.value)||/^[\t ]*(?:[\n\r]|$)|(?:^|[\n\r])[\t ]*$/.test(e.value))}function QC(e){let t=e.options.fence||"`";if(t!=="`"&&t!==`~`)throw Error("Cannot serialize code with `"+t+"` for `options.fence`, expected `` ` `` or `~`");return t}function $C(e,t,n,r){let i=QC(n),a=e.value||``;if(ZC(e,n)){let e=n.enter(`codeIndented`),t=n.indentLines(a,ew);return e(),t}let o=n.createTracker(r),s=i.repeat(Math.max(XC(a,i)+1,3)),c=n.enter(`codeFenced`),l=i==="`"?`GraveAccent`:`Tilde`,u=o.move(s);if(e.lang){let t=n.enter(`codeFencedLang${l}`);u+=o.move(n.safe(e.lang,{before:u,after:` `,encode:["`"],...o.current()})),t()}if(e.lang&&e.meta){let t=n.enter(`codeFencedMeta${l}`);u+=o.move(` `),u+=o.move(n.safe(e.meta,{before:u,after:`
`,encode:["`"],...o.current()})),t()}return u+=o.move(`
`),a&&(u+=o.move(a+`
`)),u+=o.move(s),c(),u}function ew(e,t,n){return(n?``:`    `)+e}function tw(e){let t=e.options.quote||`"`;if(t!==`"`&&t!==`'`)throw Error("Cannot serialize title with `"+t+"` for `options.quote`, expected `\"`, or `'`");return t}function nw(e,t,n,r){let i=tw(n),a=i===`"`?`Quote`:`Apostrophe`,o=n.enter(`definition`),s=n.enter(`label`),c=n.createTracker(r),l=c.move(`[`);return l+=c.move(n.safe(n.associationId(e),{before:l,after:`]`,...c.current()})),l+=c.move(`]: `),s(),!e.url||/[\0- \u007F]/.test(e.url)?(s=n.enter(`destinationLiteral`),l+=c.move(`<`),l+=c.move(n.safe(e.url,{before:l,after:`>`,...c.current()})),l+=c.move(`>`)):(s=n.enter(`destinationRaw`),l+=c.move(n.safe(e.url,{before:l,after:e.title?` `:`
`,...c.current()}))),s(),e.title&&(s=n.enter(`title${a}`),l+=c.move(` `+i),l+=c.move(n.safe(e.title,{before:l,after:i,...c.current()})),l+=c.move(i),s()),o(),l}function rw(e){let t=e.options.emphasis||`*`;if(t!==`*`&&t!==`_`)throw Error("Cannot serialize emphasis with `"+t+"` for `options.emphasis`, expected `*`, or `_`");return t}function iw(e){let t=e.codePointAt(0);return t===void 0?``:String.fromCodePoint(t)}function aw(e){let t=e.codePointAt(e.length-2);return t!==void 0&&t>65535?e.slice(-2):e.slice(-1)}function ow(e){return`&#x`+e.toString(16).toUpperCase()+`;`}function sw(e,t,n){let r=dv(e),i=dv(t);return r===void 0?i===void 0?n===`_`?{inside:!0,outside:!0}:{inside:!1,outside:!1}:i===1?{inside:!0,outside:!0}:{inside:!1,outside:!0}:r===1?i===void 0?{inside:!1,outside:!1}:i===1?{inside:!0,outside:!0}:{inside:!1,outside:!1}:i===void 0?{inside:!1,outside:!1}:i===1?{inside:!0,outside:!1}:{inside:!1,outside:!1}}function cw(e){if(e.charCodeAt(0)!==60)return;let t=e.charCodeAt(1);if(t===33){let t=e.charCodeAt(2);return t===45?2:t===91?5:U_(t)?4:void 0}if(t===63)return 3;let n=t===47,r=n?2:1,i=r,a=e.charCodeAt(i);if(!U_(a))return;for(;a===45||W_(a);)a=e.charCodeAt(++i);let o=e.slice(r,i).toLowerCase();return!n&&a!==47&&uy.includes(o)?1:ly.includes(o)?6:7}var lw=new Map([[`*`,!1],[`_`,!0]]);function uw(e,t,n){let r=new Set;for(let i of e){let e=n.get(i);if(e&&i.attention&&t.some(e=>e.attention===i.attention))for(let t of e.tokens)r.add(t.attention)}let i=[];for(let t of e)t.attention&&r.delete(t.attention)&&i.push(t.attention);return i.reverse(),i}function dw(e,t,n){let r=[],i=new Map,a=new Map,o=0;for(;o<e.length;){if(!e[o].attention){o++;continue}let s=e[o].value.charAt(0),c=lw.get(s),l=o+1;for(;l<e.length&&e[l].attention&&e[l].value.charAt(0)===s;)l++;let u=o?e[o-1].value:t,d=dv(u.charCodeAt(u.length-1)),f=dv((l<e.length?e[l].value:n).charCodeAt(0)),p=!f||f===2&&!!d,m=!d||d===2&&!!f,h={tokens:e.slice(o,l),markers:[],start:0,end:0,open:c?p&&(!!d||!m):p,close:c?m&&(!!f||!p):m,split:c!==void 0};for(let e of h.tokens){i.set(e,[...h.tokens]),a.set(e,h);let t=e.value.length;for(;t--;)h.markers.push(e)}h.end=h.markers.length,r.push(h),o=l}for(mw(r,i),o=-1;++o<e.length;){let t=i.get(e[o]);if(t)return{attention:uw(e,t,a),index:o}}}function fw(e,t){let n=e[t?0:e.length-1];if(!n||n.attention)return;let r=t?iw(n.value):aw(n.value),i=ow(r.codePointAt(0));if(t)n.value=i+n.value.slice(r.length);else{let e=n.value.slice(0,n.value.length-r.length),t=0;for(;e.charCodeAt(e.length-1-t)===92;)t++;t%2&&(e+=`\\`),n.value=e+i}}function pw(e,t,n,r,i){for(let a of n.attention){let o=t.get(a)||a.sequences[0];for(let s of a.sequences){if(s===o)continue;let c=new Map(t);c.set(a,s);let l=bw(e,c,r,i),u=dw(l,r,i);if(!u||u.index>n.index)return{chosen:c,mistake:u,tokens:l}}}}function mw(e,t){let n=new Map;for(let r of e){let e=r.tokens[0].value.charAt(0),i=n.get(e);i||(i=[],n.set(e,i));let a=r.close?i.length:0;for(;a--&&r.start<r.end;){let e=i[a],n=e.end-e.start,o=r.end-r.start;if(r.split?(e.close||r.open)&&o%3&&!((n+o)%3):n!==e.markers.length||n!==o)continue;let s=r.split?n>1&&o>1?2:1:o,c=e.markers.slice(e.end-s,e.end),l=r.markers.slice(r.start,r.start+s),u=c[0],d=l[0];if(u===c[s-1]&&u.value.length===s&&d===l[s-1]&&d.value.length===s&&u.attention===d.attention)t.delete(u),t.delete(d);else{let e=[...new Set([...c,...l])];for(let n of e){let r=t.get(n);r&&r.push(...e)}}e.end-=s,r.start+=s,e.start===e.end&&i.splice(a,1),a=i.length}r.open&&r.start<r.end&&i.push(r)}}function hw(e,t,n){if(t.length===0)throw Error("Cannot serialize `"+e+"` as attention without markers, expected one or more markers");if(n.length===0)throw Error("Cannot serialize `"+e+"` as attention without sizes, expected one or more sizes");for(let t of n)if(!Number.isSafeInteger(t)||t<1)throw Error("Cannot serialize `"+e+"` as attention with `"+t+"` as size, expected positive integer");let r=[];for(let i of t){if(i.length!==1)throw Error("Cannot serialize `"+e+"` as attention with `"+i+"` as marker, expected a single ascii character");if(!Y_(i.charCodeAt(0)))throw Error("Cannot serialize `"+e+"` as attention with `"+i+"` as marker, expected ascii punctuation");for(let e of n)r.push(i.repeat(e))}return r}function gw(e,t,n){let r=t.indexStack,i=e.children||[],a=[],o=-1,s=n.before;r.push(-1);let c=t.createTracker(n);for(;++o<i.length;){let l=i[o],u;if(r[r.length-1]=o,o+1<i.length){let n=t.handle.handlers[i[o+1].type];n&&n.peek&&(n=n.peek),u=n?iw(n(i[o+1],e,t,{before:``,after:``,...c.current()})):``}else u=n.after;let d=a[a.length-1];typeof d==`string`&&(s===`\r`||s===`
`)&&l.type===`html`&&cw(l.value)!==7&&(a[a.length-1]=d.replace(/(\r?\n|\r)$/,` `),s=` `,c=t.createTracker(n),c.move(xw(a,n.before,n.after)));let f=t.handle.handlers[l.type];if(f&&f.attention){let e=_w(l,f.attention,t,c);if(!e)continue;a.push(e),s=aw(e.sequences[0])}else{let n=t.handle(l,e,t,{...c.current(),after:u,before:s});if(!n)continue;c.move(n),a.push(n),s=aw(n)}}return r.pop(),a}function _w(e,t,n,r){let{construct:i,markers:a,sizes:o}=t(e,n),s=hw(e.type,a,o),c=s[0],l=n.enter(i),u=n.createTracker(r.current());u.move(c);let d=gw(e,n,{...u.current(),before:c,after:c});if(l(),d.length!==0)return r.move(c),r.move(xw(d,c,c)),r.move(c),{children:d,sequences:s}}function vw(e,t,n,r){let i=bw(e,t,n,r),a=dw(i,n,r);for(;a;){let o=pw(e,t,a,n,r);if(!o)return;t=o.chosen,i=o.tokens,a=o.mistake}return i}function yw(e,t,n,r){let i=n,a=-1;for(;++a<e.length;){let o=e[a];if(typeof o==`string`){i=``;continue}let s=a===e.length-1?r:``,c=o.sequences.find(function(t){let r=t.charAt(0);return r!==i.charAt(0)&&r!==s.charAt(0)||e.length===1&&lw.has(r)&&t.length>n.length})||o.sequences[0];c!==o.sequences[0]&&t.set(o,c),yw(o.children,t,c,c),i=c}}function bw(e,t,n,r){let i=[],a,o=aw(n),s=-1;for(;++s<e.length;){let n=e[s];if(typeof n==`string`){let e={value:n,attention:void 0};a&&a===iw(n)&&fw([e],!0),a=void 0,i.push(e),e.value&&(o=aw(e.value));continue}let c=t.get(n)||n.sequences[0],l=c.charAt(0),u=e[s+1],d=o,f=iw(u===void 0?r:typeof u==`string`?u:t.get(u)||u.sequences[0]),p=bw(n.children,t,c,c),m=p[0].value,h=sw(d.charCodeAt(d.length-1),m.charCodeAt(0),l);h.inside&&fw(p,!0);let g=aw(p[p.length-1].value),_=sw(f.charCodeAt(0),g.charCodeAt(g.length-1),l);_.inside&&fw(p,!1),h.outside&&d!==`
`&&d!==`\r`&&fw(i,!1),_.outside&&(a=f),i.push({value:c,attention:n},...p,{value:c,attention:n}),o=c.charAt(c.length-1)}return i}function xw(e,t,n){let r=new Map;yw(e,r,t,n);let i=(r.size>0?vw(e,r,t,n):void 0)||vw(e,new Map,t,n)||bw(e,new Map,t,n),a=``;for(let e of i)a+=e.value;return a}Sw.attention=Cw,Sw.peek=ww;function Sw(e,t,n,r){let i=n.enter(`phrasing`),a=_w(e,Cw,n,n.createTracker(r)),o=a?xw([a],r.before,r.after):``;return i(),o}function Cw(e,t){return{construct:`emphasis`,markers:rw(t)===`*`?[`*`,`_`]:[`_`,`*`],sizes:[1]}}function ww(e,t,n){return n.options.emphasis||`*`}function Tw(e,t){let n=!1;return Ix(e,function(e){if(`value`in e&&/\r?\n|\r/.test(e.value)||e.type===`break`)return n=!0,!1}),!!((!e.depth||e.depth<3)&&k_(e)&&(t.options.setext||n))}function Ew(e,t,n,r){let i=Math.max(Math.min(6,e.depth||1),1),a=n.createTracker(r);if(Tw(e,n)){let t=n.enter(`headingSetext`),r=n.enter(`phrasing`),o=n.containerPhrasing(e,{...a.current(),before:`
`,after:`
`});return r(),t(),o+`
`+(i===1?`=`:`-`).repeat(o.length-(Math.max(o.lastIndexOf(`\r`),o.lastIndexOf(`
`))+1))}let o=`#`.repeat(i),s=n.enter(`headingAtx`),c=n.enter(`phrasing`);a.move(o+` `);let l=n.containerPhrasing(e,{before:`# `,after:`
`,...a.current()}),u=l.charCodeAt(0);return(u===9||u===32)&&(l=ow(u)+l.slice(1)),l=l?o+` `+l:o,n.options.closeAtx&&(l+=` `+o),c(),s(),l}Dw.peek=Ow;function Dw(e){return e.value||``}function Ow(){return`<`}kw.peek=Aw;function kw(e,t,n,r){let i=tw(n),a=i===`"`?`Quote`:`Apostrophe`,o=n.enter(`image`),s=n.enter(`label`),c=n.createTracker(r),l=c.move(`![`);return l+=c.move(n.safe(e.alt,{before:l,after:`]`,...c.current()})),l+=c.move(`](`),s(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(s=n.enter(`destinationLiteral`),l+=c.move(`<`),l+=c.move(n.safe(e.url,{before:l,after:`>`,...c.current()})),l+=c.move(`>`)):(s=n.enter(`destinationRaw`),l+=c.move(n.safe(e.url,{before:l,after:e.title?` `:`)`,...c.current()}))),s(),e.title&&(s=n.enter(`title${a}`),l+=c.move(` `+i),l+=c.move(n.safe(e.title,{before:l,after:i,...c.current()})),l+=c.move(i),s()),l+=c.move(`)`),o(),l}function Aw(){return`!`}jw.peek=Mw;function jw(e,t,n,r){let i=e.referenceType,a=n.enter(`imageReference`),o=n.enter(`label`),s=n.createTracker(r),c=s.move(`![`),l=n.safe(e.alt,{before:c,after:`]`,...s.current()});c+=s.move(l+`][`),o();let u=n.stack;n.stack=u.filter(function(e){return e!==`phrasing`}),o=n.enter(`reference`);let d=n.safe(n.associationId(e),{before:c,after:`]`,...s.current()});return o(),n.stack=u,a(),i===`full`||!l||l!==d?c+=s.move(d+`]`):i===`shortcut`?c=c.slice(0,-1):c+=s.move(`]`),c}function Mw(){return`!`}Nw.peek=Pw;function Nw(e,t,n){let r=e.value||``,i="`",a=-1;for(;RegExp("(^|[^`])"+i+"([^`]|$)").test(r);)i+="`";for(/[^\n\r ]/.test(r)&&(/^[\n\r ]/.test(r)&&/[\n\r ]$/.test(r)||/^`|`$/.test(r))&&(r=` `+r+` `);++a<n.unsafe.length;){let e=n.unsafe[a],t=n.compilePattern(e);if(!e.atBreak)continue;let i;for(;i=t.exec(r);){let e=i.index;r.charCodeAt(e)===10&&r.charCodeAt(e-1)===13&&e--,r=r.slice(0,e)+` `+r.slice(i.index+1)}}return i+r+i}function Pw(){return"`"}function Fw(e,t){let n=k_(e);return!(t.options.resourceLink||!e.url||e.title||!e.children||e.children.length!==1||e.children[0].type!==`text`||n!==e.url&&`mailto:`+n!==e.url||!/^[a-z][+\-.a-z]+:/i.test(e.url)||/[\0- <>\u007F]/.test(e.url))}Iw.peek=Lw;function Iw(e,t,n,r){let i=tw(n),a=i===`"`?`Quote`:`Apostrophe`,o=n.createTracker(r);if(Fw(e,n)){let t=n.stack;n.stack=t.filter(function(e){return e!==`phrasing`});let r=n.enter(`autolink`),i=o.move(`<`);return i+=o.move(n.containerPhrasing(e,{before:i,after:`>`,...o.current()})),i+=o.move(`>`),r(),n.stack=t,i}let s=n.enter(`link`),c=n.enter(`label`),l=o.move(`[`),u=n.containerPhrasing(e,{before:l,after:`](`,...o.current()});l+=o.move(u),c(),l+=o.move(`](`);let d=/[\0- \u007F]/.test(e.url),f=r.before.charAt(r.before.length-1),p=e.title||void 0;if(!p&&!d&&(f===`
`||f===`\r`)){let e=0;for(;e<u.length&&u.charCodeAt(e)!==93;)e+=u.charCodeAt(e)===92?2:1;u.charCodeAt(e+1)===58&&(p=``)}return!e.url&&typeof p==`string`||d?(c=n.enter(`destinationLiteral`),l+=o.move(`<`),l+=o.move(n.safe(e.url,{before:l,after:`>`,...o.current()})),l+=o.move(`>`)):(c=n.enter(`destinationRaw`),l+=o.move(n.safe(e.url,{before:l,after:typeof p==`string`?` `:`)`,...o.current()}))),c(),typeof p==`string`&&(c=n.enter(`title${a}`),l+=o.move(` `+i),l+=o.move(n.safe(p,{before:l,after:i,...o.current()})),l+=o.move(i),c()),l+=o.move(`)`),s(),l}function Lw(e,t,n){return Fw(e,n)?`<`:`[`}Rw.peek=zw;function Rw(e,t,n,r){let i=e.referenceType,a=n.enter(`linkReference`),o=n.enter(`label`),s=n.createTracker(r),c=s.move(`[`),l=n.containerPhrasing(e,{before:c,after:`]`,...s.current()});c+=s.move(l+`][`),o();let u=n.stack;n.stack=u.filter(function(e){return e!==`phrasing`}),o=n.enter(`reference`);let d=n.safe(n.associationId(e),{before:c,after:`]`,...s.current()});return o(),n.stack=u,a(),i===`full`||!l||l!==d?c+=s.move(d+`]`):i===`shortcut`?c=c.slice(0,-1):c+=s.move(`]`),c}function zw(){return`[`}function Bw(e){let t=e.options.bullet||`*`;if(t!==`*`&&t!==`+`&&t!==`-`)throw Error("Cannot serialize items with `"+t+"` for `options.bullet`, expected `*`, `+`, or `-`");return t}function Vw(e){let t=Bw(e),n=e.options.bulletOther;if(!n)return t===`*`?`-`:`*`;if(n!==`*`&&n!==`+`&&n!==`-`)throw Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===t)throw Error("Expected `bullet` (`"+t+"`) and `bulletOther` (`"+n+"`) to be different");return n}function Hw(e){let t=e.options.bulletOrdered||`.`;if(t!==`.`&&t!==`)`)throw Error("Cannot serialize items with `"+t+"` for `options.bulletOrdered`, expected `.` or `)`");return t}function Uw(e){let t=e.options.rule||`*`;if(t!==`*`&&t!==`-`&&t!==`_`)throw Error("Cannot serialize rules with `"+t+"` for `options.rule`, expected `*`, `-`, or `_`");return t}function Ww(e,t,n,r){let i=n.enter(`list`),a=n.bulletCurrent,o=e.ordered?Hw(n):Bw(n),s=e.ordered?o===`.`?`)`:`.`:Vw(n),c=t&&n.bulletLastUsed?o===n.bulletLastUsed:!1;if(!e.ordered){let t=e.children?e.children[0]:void 0;if(o!==`*`&&o!==`-`||!t||t.children&&t.children[0]||n.stack[n.stack.length-1]!==`list`||n.stack[n.stack.length-2]!==`listItem`||n.stack[n.stack.length-3]!==`list`||n.stack[n.stack.length-4]!==`listItem`||n.indexStack[n.indexStack.length-1]!==0||n.indexStack[n.indexStack.length-2]!==0||n.indexStack[n.indexStack.length-3]!==0||(c=!0),Uw(n)===o&&t){let t=-1;for(;++t<e.children.length;){let n=e.children[t];if(n&&n.type===`listItem`&&n.children&&n.children[0]&&n.children[0].type===`thematicBreak`){c=!0;break}}}}c&&(o=s),n.bulletCurrent=o;let l=n.containerFlow(e,r);return n.bulletLastUsed=o,n.bulletCurrent=a,i(),l}function Gw(e){let t=e.options.listItemIndent||`one`;if(t!==`tab`&&t!==`one`&&t!==`mixed`)throw Error("Cannot serialize items with `"+t+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return t}function Kw(e,t,n,r){let i=Gw(n),a=n.bulletCurrent||Bw(n);t&&t.type===`list`&&t.ordered&&(a=(typeof t.start==`number`&&t.start>-1?t.start:1)+(n.options.incrementListMarker===!1?0:t.children.indexOf(e))+a);let o=a.length+1;(i===`tab`||i===`mixed`&&(t&&t.type===`list`&&t.spread||e.spread))&&(o=Math.ceil(o/4)*4);let s=n.createTracker(r);s.move(a+` `.repeat(o-a.length)),s.shift(o);let c=n.enter(`listItem`),l=n.indentLines(n.containerFlow(e,s.current()),u);return c(),l;function u(e,t,n){return t?(n?``:` `.repeat(o))+e:(n?a:a+` `.repeat(o-a.length))+e}}function qw(e,t,n,r){let i=n.enter(`paragraph`),a=n.enter(`phrasing`),o=n.containerPhrasing(e,r);return a(),i(),o}function Jw(e,t,n,r){if(!e.children.some(function(e){return WC(e)}))return n.containerFlow(e,r);let i=n.enter(`phrasing`),a=n.containerPhrasing(e,r);return i(),a}function Yw(e){let t=e.options.strong||`*`;if(t!==`*`&&t!==`_`)throw Error("Cannot serialize strong with `"+t+"` for `options.strong`, expected `*`, or `_`");return t}Xw.attention=Zw,Xw.peek=Qw;function Xw(e,t,n,r){let i=n.enter(`phrasing`),a=_w(e,Zw,n,n.createTracker(r)),o=a?xw([a],r.before,r.after):``;return i(),o}function Zw(e,t){return{construct:`strong`,markers:Yw(t)===`*`?[`*`,`_`]:[`_`,`*`],sizes:[2]}}function Qw(e,t,n){return n.options.strong||`*`}function $w(e,t,n,r){let i=t?t.children:[],a=n.indexStack[n.indexStack.length-1];return n.safe(e.value,{...r,afterNode:i[a+1],beforeNode:i[a-1]})}function eT(e){let t=e.options.ruleRepetition||3;if(t<3)throw Error("Cannot serialize rules with repetition `"+t+"` for `options.ruleRepetition`, expected `3` or more");return t}function tT(e,t,n){let r=(Uw(n)+(n.options.ruleSpaces?` `:``)).repeat(eT(n));return n.options.ruleSpaces?r.slice(0,-1):r}var nT={blockquote:GC,break:YC,code:$C,definition:nw,emphasis:Sw,hardBreak:YC,heading:Ew,html:Dw,image:kw,imageReference:jw,inlineCode:Nw,link:Iw,linkReference:Rw,list:Ww,listItem:Kw,paragraph:qw,root:Jw,strong:Xw,text:$w,thematicBreak:tT};function rT(){return{enter:{table:iT,tableData:cT,tableHeader:cT,tableRow:oT},exit:{codeText:lT,table:aT,tableData:sT,tableHeader:sT,tableRow:sT}}}function iT(e){let t=e._align;this.enter({type:`table`,align:t.map(function(e){return e===`none`?null:e}),children:[],position:void 0},e),this.data.inTable=!0}function aT(e){this.exit(e),this.data.inTable=void 0}function oT(e){this.enter({type:`tableRow`,children:[],position:void 0},e)}function sT(e){this.exit(e)}function cT(e){this.enter({type:`tableCell`,children:[],position:void 0},e)}function lT(e){let t=this.resume();this.data.inTable&&(t=t.replace(/\\([\\|])/g,uT));let n=this.stack[this.stack.length-1];n.type,n.value=t,this.exit(e)}function uT(e,t){return t===`|`?t:e}function dT(e){let{tableCellPadding:t,tablePipeAlign:n,stringLength:r}=e||{},i=t?` `:`|`;return{handlers:{inlineCode:d,table:a,tableCell:s,tableRow:o},join:[fT],unsafe:[{character:`\r`,inConstruct:`tableCell`},{character:`
`,inConstruct:`tableCell`},{atBreak:!0,character:`|`,after:`[	 :-]`},{character:`|`,inConstruct:`tableCell`},{atBreak:!0,character:`:`,after:`-`},{atBreak:!0,character:`-`,after:`[:|-]`}]};function a(e,t,n,r){let i=l(e,n,r),a=i[0];if(a){let t=e.align?e.align.length:0,n=-1;if(!t)for(;++n<i.length;)i[n].length>t&&(t=i[n].length);for(;a.length<t;)a.push(``)}return c(i,e.align)}function o(e,t,n,r){let i=c([u(e,n,r)]);return i.slice(0,i.indexOf(`
`))}function s(e,t,n,r){let a=n.enter(`tableCell`),o=n.enter(`phrasing`),s=n.containerPhrasing(e,{...r,before:i,after:i});return o(),a(),s}function c(e,i){return VC(e,{align:i,alignDelimiters:n,fillRows:!1,padding:t,stringLength:r})}function l(e,t,n){let{children:r}=e,i=-1,a=[],o=t.enter(`table`);for(;++i<r.length;)a[i]=u(r[i],t,n);return o(),a}function u(e,t,n){let{children:r}=e,i=-1,a=[],o=t.enter(`tableRow`);for(;++i<r.length;)a[i]=s(r[i],e,t,n);return o(),a}function d(e,t,n){let r=nT.inlineCode(e,t,n);if(!n.stack.includes(`tableCell`))return r;let i=[],a=0,o=r.indexOf(`|`);for(;o!==-1;){let e=o;for(;e>a&&r.charCodeAt(e-1)===92;)e--;i.push(r.slice(a,o)),(o-e)%2==0&&i.push(`\\`),a=o,o=r.indexOf(`|`,o+1)}return i.push(r.slice(a)),i.join(``)}}function fT(e,t,n,r){if(e.type===`table`&&n.type===`listItem`&&n.spread===!1&&(t.type===`definition`||t.type===`heading`&&pT(t,r)||t.type===`paragraph`||t.type===`table`))return 1}function pT(e,t){let n=!1;return Ix(e,function(e){if(e.type===`break`||`value`in e&&/\r?\n|\r/.test(e.value))return n=!0,!1}),!!((!e.depth||e.depth<3)&&k_(e)&&(t.options.setext||n))}function mT(){return{exit:{taskListCheckValueChecked:gT,taskListCheckValueUnchecked:gT,paragraph:_T}}}function hT(){return{handlers:{paragraph:vT},join:[yT]}}function gT(e){let t=this.stack[this.stack.length-2];t.type,t.checked=e.type===`taskListCheckValueChecked`}function _T(e){let t=this.stack[this.stack.length-2];if(t&&t.type===`listItem`&&typeof t.checked==`boolean`){let e=this.stack[this.stack.length-1];e.type;let n=e.children[0];if(n&&n.type===`text`){let r=t.children,i=-1,a;for(;++i<r.length;){let e=r[i];if(e.type===`paragraph`){a=e;break}}a===e&&(n.value=n.value.slice(1),n.value.length===0?e.children.shift():e.position&&n.position&&typeof n.position.start.offset==`number`&&(n.position.start.column++,n.position.start.offset++,e.position.start={...n.position.start}))}}this.exit(e)}function vT(e,t,n,r){if(!t||t.type!==`listItem`||bT(t)!==e)return nT.paragraph(e,t,n,r);let i=`[`+(t.checked?`x`:` `)+`] `,a=n.createTracker(r);return a.move(i),i+nT.paragraph(e.children.length>0?e:{type:`paragraph`,children:[{type:`text`,value:` `}]},t,n,{...r,...a.current()})}function yT(e,t,n){if(e.type!==`definition`||n.type!==`listItem`)return;let r=bT(n);if(r&&n.children.indexOf(e)<n.children.indexOf(r))return 0}function bT(e){if(typeof e.checked==`boolean`)for(let t of e.children){if(t.type===`paragraph`)return t;if(t.type!==`definition`)return}}function xT(){return[nC(),OC(),NC(),rT(),mT()]}function ST(e){return{extensions:[rC(),kC(e),PC(),dT(e),hT()]}}var CT={tokenize:LT,partial:!0},wT={tokenize:RT,partial:!0},TT={tokenize:zT,partial:!0},ET={tokenize:BT,partial:!0},DT={tokenize:VT,partial:!0},OT={name:`wwwAutolink`,tokenize:FT,previous:HT},kT={name:`protocolAutolink`,tokenize:IT,previous:UT},AT={name:`emailAutolink`,tokenize:PT,previous:WT},jT={};function MT(){return{text:jT}}for(var NT=48;NT<123;)jT[NT]=AT,NT++,NT===58?NT=65:NT===91&&(NT=97);jT[43]=AT,jT[45]=AT,jT[46]=AT,jT[95]=AT,jT[72]=[AT,kT],jT[104]=[AT,kT],jT[87]=[AT,OT],jT[119]=[AT,OT];function PT(e,t,n){let r=this,i,a;return o;function o(t){return!GT(t)||!WT.call(r,r.previous)||KT(r.events)?n(t):(e.enter(`literalAutolink`),e.enter(`literalAutolinkEmail`),s(t))}function s(t){return GT(t)?(e.consume(t),s):t===64?(e.consume(t),c):n(t)}function c(t){return t===46?e.check(DT,u,l)(t):t===45||t===95||W_(t)?(a=!0,e.consume(t),c):u(t)}function l(t){return e.consume(t),i=!0,c}function u(o){return a&&i&&U_(r.previous)?(e.exit(`literalAutolinkEmail`),e.exit(`literalAutolink`),t(o)):n(o)}}function FT(e,t,n){let r=this;return i;function i(t){return t!==87&&t!==119||!HT.call(r,r.previous)||KT(r.events)?n(t):(e.enter(`literalAutolink`),e.enter(`literalAutolinkWww`),e.check(CT,e.attempt(wT,e.attempt(TT,a),n),n)(t))}function a(n){return e.exit(`literalAutolinkWww`),e.exit(`literalAutolink`),t(n)}}function IT(e,t,n){let r=this,i=``,a=!1;return o;function o(t){return(t===72||t===104)&&UT.call(r,r.previous)&&!KT(r.events)?(e.enter(`literalAutolink`),e.enter(`literalAutolinkHttp`),i+=String.fromCodePoint(t),e.consume(t),s):n(t)}function s(t){if(U_(t)&&i.length<5)return i+=String.fromCodePoint(t),e.consume(t),s;if(t===58){let n=i.toLowerCase();if(n===`http`||n===`https`)return e.consume(t),c}return n(t)}function c(t){return t===47?(e.consume(t),a?l:(a=!0,c)):n(t)}function l(t){return t===null||K_(t)||X_(t)||Q_(t)||Z_(t)?n(t):e.attempt(wT,e.attempt(TT,u),n)(t)}function u(n){return e.exit(`literalAutolinkHttp`),e.exit(`literalAutolink`),t(n)}}function LT(e,t,n){let r=0;return i;function i(t){return(t===87||t===119)&&r<3?(r++,e.consume(t),i):t===46&&r===3?(e.consume(t),a):n(t)}function a(e){return e===null?n(e):t(e)}}function RT(e,t,n){let r,i,a;return o;function o(t){return t===46||t===95?e.check(ET,c,s)(t):t===null||X_(t)||Q_(t)||t!==45&&Z_(t)?c(t):(a=!0,e.consume(t),o)}function s(t){return t===95?r=!0:(i=r,r=void 0),e.consume(t),o}function c(e){return i||r||!a?n(e):t(e)}}function zT(e,t){let n=0,r=0;return i;function i(o){return o===40?(n++,e.consume(o),i):o===41&&r<n?a(o):o===33||o===34||o===38||o===39||o===41||o===42||o===44||o===46||o===58||o===59||o===60||o===63||o===93||o===95||o===126?e.check(ET,t,a)(o):o===null||X_(o)||Q_(o)?t(o):(e.consume(o),i)}function a(t){return t===41&&r++,e.consume(t),i}}function BT(e,t,n){return r;function r(o){return o===33||o===34||o===39||o===41||o===42||o===44||o===46||o===58||o===59||o===63||o===95||o===126?(e.consume(o),r):o===38?(e.consume(o),a):o===93?(e.consume(o),i):o===60||o===null||X_(o)||Q_(o)?t(o):n(o)}function i(e){return e===null||e===40||e===91||X_(e)||Q_(e)?t(e):r(e)}function a(e){return U_(e)?o(e):n(e)}function o(t){return t===59?(e.consume(t),r):U_(t)?(e.consume(t),o):n(t)}}function VT(e,t,n){return r;function r(t){return e.consume(t),i}function i(e){return W_(e)?n(e):t(e)}}function HT(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||X_(e)}function UT(e){return!U_(e)}function WT(e){return!(e===47||GT(e))}function GT(e){return e===43||e===45||e===46||e===95||W_(e)}function KT(e){let t=e.length,n=!1;for(;t--;){let r=e[t][1];if((r.type===`labelLink`||r.type===`labelImage`)&&!r._balanced){n=!0;break}if(r._gfmAutolinkLiteralWalkedInto){n=!1;break}}return e.length>0&&!n&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=!0),n}var qT={tokenize:tE,partial:!0};function JT(){return{document:{91:{name:`gfmFootnoteDefinition`,tokenize:QT,continuation:{tokenize:$T},exit:eE}},text:{91:{name:`gfmFootnoteCall`,tokenize:ZT},93:{name:`gfmPotentialFootnoteCall`,add:`after`,tokenize:YT,resolveTo:XT}}}}function YT(e,t,n){let r=this,i=r.events.length,a=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o;for(;i--;){let e=r.events[i][1];if(e.type===`labelImage`){o=e;break}if(e.type===`gfmFootnoteCall`||e.type===`labelLink`||e.type===`label`||e.type===`image`||e.type===`link`)break}return s;function s(i){if(!o||!o._balanced)return n(i);let s=H_(r.sliceSerialize({start:o.end,end:r.now()}));return s.codePointAt(0)!==94||!a.includes(s.slice(1))?n(i):(e.enter(`gfmFootnoteCallLabelMarker`),e.consume(i),e.exit(`gfmFootnoteCallLabelMarker`),t(i))}}function XT(e,t){let n=e.length;for(;n--;)if(e[n][1].type===`labelImage`&&e[n][0]===`enter`){e[n][1];break}e[n+1][1].type=`data`,e[n+3][1].type=`gfmFootnoteCallLabelMarker`;let r={type:`gfmFootnoteCall`,start:Object.assign({},e[n+3][1].start),end:Object.assign({},e[e.length-1][1].end)},i={type:`gfmFootnoteCallMarker`,start:Object.assign({},e[n+3][1].end),end:Object.assign({},e[n+3][1].end)};i.end.column++,i.end.offset++,i.end._bufferIndex++;let a={type:`gfmFootnoteCallString`,start:Object.assign({},i.end),end:Object.assign({},e[e.length-1][1].start)},o={type:`chunkString`,contentType:`string`,start:Object.assign({},a.start),end:Object.assign({},a.end)},s=[e[n+1],e[n+2],[`enter`,r,t],e[n+3],e[n+4],[`enter`,i,t],[`exit`,i,t],[`enter`,a,t],[`enter`,o,t],[`exit`,o,t],[`exit`,a,t],e[e.length-2],e[e.length-1],[`exit`,r,t]];return e.splice(n,e.length-n+1,...s),e}function ZT(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a=0,o;return s;function s(t){return e.enter(`gfmFootnoteCall`),e.enter(`gfmFootnoteCallLabelMarker`),e.consume(t),e.exit(`gfmFootnoteCallLabelMarker`),c}function c(t){return t===94?(e.enter(`gfmFootnoteCallMarker`),e.consume(t),e.exit(`gfmFootnoteCallMarker`),e.enter(`gfmFootnoteCallString`),e.enter(`chunkString`).contentType=`string`,l):n(t)}function l(s){if(a>999||s===93&&!o||s===null||s===91||X_(s))return n(s);if(s===93){e.exit(`chunkString`);let a=e.exit(`gfmFootnoteCallString`);return i.includes(H_(r.sliceSerialize(a)))?(e.enter(`gfmFootnoteCallLabelMarker`),e.consume(s),e.exit(`gfmFootnoteCallLabelMarker`),e.exit(`gfmFootnoteCall`),t):n(s)}return X_(s)||(o=!0),a++,e.consume(s),s===92?u:l}function u(t){return t===91||t===92||t===93?(e.consume(t),a++,l):l(t)}}function QT(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a,o=0,s;return c;function c(t){return e.enter(`gfmFootnoteDefinition`)._container=!0,e.enter(`gfmFootnoteDefinitionLabel`),e.enter(`gfmFootnoteDefinitionLabelMarker`),e.consume(t),e.exit(`gfmFootnoteDefinitionLabelMarker`),l}function l(t){return t===94?(e.enter(`gfmFootnoteDefinitionMarker`),e.consume(t),e.exit(`gfmFootnoteDefinitionMarker`),e.enter(`gfmFootnoteDefinitionLabelString`),e.enter(`chunkString`).contentType=`string`,u):n(t)}function u(t){if(o>999||t===93&&!s||t===null||t===91||X_(t))return n(t);if(t===93){e.exit(`chunkString`);let n=e.exit(`gfmFootnoteDefinitionLabelString`);return a=H_(r.sliceSerialize(n)),e.enter(`gfmFootnoteDefinitionLabelMarker`),e.consume(t),e.exit(`gfmFootnoteDefinitionLabelMarker`),e.exit(`gfmFootnoteDefinitionLabel`),f}return X_(t)||(s=!0),o++,e.consume(t),t===92?d:u}function d(t){return t===91||t===92||t===93?(e.consume(t),o++,u):u(t)}function f(t){return t===58?(e.enter(`definitionMarker`),e.consume(t),e.exit(`definitionMarker`),i.includes(a)||i.push(a),tv(e,p,`gfmFootnoteDefinitionWhitespace`)):n(t)}function p(e){return t(e)}}function $T(e,t,n){return e.check(yv,t,e.attempt(qT,t,n))}function eE(e){e.exit(`gfmFootnoteDefinition`)}function tE(e,t,n){let r=this;return tv(e,i,`gfmFootnoteDefinitionIndent`,5);function i(e){let i=r.events[r.events.length-1];return i&&i[1].type===`gfmFootnoteDefinitionIndent`&&i[2].sliceSerialize(i[1],!0).length===4?t(e):n(e)}}function nE(e){let t=(e||{}).singleTilde,n={name:`strikethrough`,tokenize:i,resolveAll:r};return t??=!0,{text:{126:n},insideSpan:{null:[n]},attentionMarkers:{null:[126]}};function r(e,t){let n=-1;for(;++n<e.length;)if(e[n][0]===`enter`&&e[n][1].type===`strikethroughSequenceTemporary`&&e[n][1]._close){let r=n;for(;r--;)if(e[r][0]===`exit`&&e[r][1].type===`strikethroughSequenceTemporary`&&e[r][1]._open&&e[n][1].end.offset-e[n][1].start.offset===e[r][1].end.offset-e[r][1].start.offset){e[n][1].type=`strikethroughSequence`,e[r][1].type=`strikethroughSequence`;let i={type:`strikethrough`,start:Object.assign({},e[r][1].start),end:Object.assign({},e[n][1].end)},a={type:`strikethroughText`,start:Object.assign({},e[r][1].end),end:Object.assign({},e[n][1].start)},o=[[`enter`,i,t],[`enter`,e[r][1],t],[`exit`,e[r][1],t],[`enter`,a,t]],s=t.parser.constructs.insideSpan.null;s&&F_(o,o.length,0,fv(s,e.slice(r+1,n),t)),F_(o,o.length,0,[[`exit`,a,t],[`enter`,e[n][1],t],[`exit`,e[n][1],t],[`exit`,i,t]]),F_(e,r-1,n-r+3,o),n=r+o.length-2;break}}for(n=-1;++n<e.length;)e[n][1].type===`strikethroughSequenceTemporary`&&(e[n][1].type=`data`);return e}function i(e,n,r){let i=this.previous,a=this.events,o=0;return s;function s(t){return i===126&&a[a.length-1][1].type!==`characterEscape`?r(t):(e.enter(`strikethroughSequenceTemporary`),c(t))}function c(a){let s=dv(i);if(a===126)return o>1?r(a):(e.consume(a),o++,c);if(o<2&&!t)return r(a);let l=e.exit(`strikethroughSequenceTemporary`),u=dv(a);return l._open=!u||u===2&&!!s,l._close=!s||s===2&&!!u,n(a)}}}var rE=class{constructor(){this.map=[],this.index=new Map}add(e,t,n){iE(this,e,t,n)}consume(e){if(this.map.sort(function(e,t){return e[0]-t[0]}),this.map.length===0)return;let t=this.map.length,n=[];for(;t>0;)--t,n.push(e.slice(this.map[t][0]+this.map[t][1]),this.map[t][2]),e.length=this.map[t][0];n.push(e.slice()),e.length=0;let r=n.pop();for(;r;){for(let t of r)e.push(t);r=n.pop()}this.map.length=0,this.index.clear()}};function iE(e,t,n,r){if(n===0&&r.length===0)return;let i=e.index.get(t);if(i){i[1]+=n,i[2].push(...r);return}let a=[t,n,r];e.map.push(a),e.index.set(t,a)}function aE(e,t){let n=!1,r=[];for(;t<e.length;){let i=e[t];if(n){if(i[0]===`enter`)i[1].type===`tableContent`&&r.push(e[t+1][1].type===`tableDelimiterMarker`?`left`:`none`);else if(i[1].type===`tableContent`){if(e[t-1][1].type===`tableDelimiterMarker`){let e=r.length-1;r[e]=r[e]===`left`?`center`:`right`}}else if(i[1].type===`tableDelimiterRow`)break}else i[0]===`enter`&&i[1].type===`tableDelimiterRow`&&(n=!0);t+=1}return r}function oE(){return{flow:{null:{name:`table`,tokenize:sE,resolveAll:cE}}}}function sE(e,t,n){let r=this,i=0,a=0,o;return s;function s(e){let t=r.events.length-1;for(;t>-1;){let{type:e}=r.events[t][1];if(e===`lineEnding`||e===`linePrefix`)t--;else break}let i=t>-1?r.events[t][1].type:null,a=i===`tableHead`||i===`tableRow`?S:c;return a===S&&r.parser.lazy[r.now().line]?n(e):a(e)}function c(t){return e.enter(`tableHead`),e.enter(`tableRow`),l(t)}function l(e){return e===124||(o=!0,a+=1),u(e)}function u(t){return t===null?n(t):Q(t)?a>1?(a=0,r.interrupt=!0,e.exit(`tableRow`),e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),p):n(t):$(t)?tv(e,u,`whitespace`)(t):(a+=1,o&&(o=!1,i+=1),t===124?(e.enter(`tableCellDivider`),e.consume(t),e.exit(`tableCellDivider`),o=!0,u):(e.enter(`data`),d(t)))}function d(t){return t===null||t===124||X_(t)?(e.exit(`data`),u(t)):(e.consume(t),t===92?f:d)}function f(t){return t===92||t===124?(e.consume(t),d):d(t)}function p(t){return r.interrupt=!1,r.parser.lazy[r.now().line]?n(t):(e.enter(`tableDelimiterRow`),o=!1,$(t)?tv(e,m,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):m(t))}function m(t){return t===45||t===58?g(t):t===124?(o=!0,e.enter(`tableCellDivider`),e.consume(t),e.exit(`tableCellDivider`),h):x(t)}function h(t){return $(t)?tv(e,g,`whitespace`)(t):g(t)}function g(t){return t===58?(a+=1,o=!0,e.enter(`tableDelimiterMarker`),e.consume(t),e.exit(`tableDelimiterMarker`),_):t===45?(a+=1,_(t)):t===null||Q(t)?b(t):x(t)}function _(t){return t===45?(e.enter(`tableDelimiterFiller`),v(t)):x(t)}function v(t){return t===45?(e.consume(t),v):t===58?(o=!0,e.exit(`tableDelimiterFiller`),e.enter(`tableDelimiterMarker`),e.consume(t),e.exit(`tableDelimiterMarker`),y):(e.exit(`tableDelimiterFiller`),y(t))}function y(t){return $(t)?tv(e,b,`whitespace`)(t):b(t)}function b(n){return n===124?m(n):n===null||Q(n)?!o||i!==a?x(n):(e.exit(`tableDelimiterRow`),e.exit(`tableHead`),t(n)):x(n)}function x(e){return n(e)}function S(t){return e.enter(`tableRow`),C(t)}function C(n){return n===124?(e.enter(`tableCellDivider`),e.consume(n),e.exit(`tableCellDivider`),C):n===null||Q(n)?(e.exit(`tableRow`),t(n)):$(n)?tv(e,C,`whitespace`)(n):(e.enter(`data`),w(n))}function w(t){return t===null||t===124||X_(t)?(e.exit(`data`),C(t)):(e.consume(t),t===92?T:w)}function T(t){return t===92||t===124?(e.consume(t),w):w(t)}}function cE(e,t){let n=-1,r=!0,i=0,a=[0,0,0,0],o=[0,0,0,0],s=!1,c=0,l,u,d,f=new rE;for(;++n<e.length;){let p=e[n],m=p[1];p[0]===`enter`?m.type===`tableHead`?(s=!1,c!==0&&(uE(f,t,c,l,u),u=void 0,c=0),l={type:`table`,start:Object.assign({},m.start),end:Object.assign({},m.end)},f.add(n,0,[[`enter`,l,t]])):m.type===`tableRow`||m.type===`tableDelimiterRow`?(r=!0,d=void 0,a=[0,0,0,0],o=[0,n+1,0,0],s&&(s=!1,u={type:`tableBody`,start:Object.assign({},m.start),end:Object.assign({},m.end)},f.add(n,0,[[`enter`,u,t]])),i=m.type===`tableDelimiterRow`?2:u?3:1):i&&(m.type===`data`||m.type===`tableDelimiterMarker`||m.type===`tableDelimiterFiller`)?(r=!1,o[2]===0&&(a[1]!==0&&(o[0]=o[1],d=lE(f,t,a,i,void 0,d),a=[0,0,0,0]),o[2]=n)):m.type===`tableCellDivider`&&(r?r=!1:(a[1]!==0&&(o[0]=o[1],d=lE(f,t,a,i,void 0,d)),a=o,o=[a[1],n,0,0])):m.type===`tableHead`?(s=!0,c=n):m.type===`tableRow`||m.type===`tableDelimiterRow`?(c=n,a[1]===0?o[1]!==0&&(d=lE(f,t,o,i,n,d)):(o[0]=o[1],d=lE(f,t,a,i,n,d)),i=0):i&&(m.type===`data`||m.type===`tableDelimiterMarker`||m.type===`tableDelimiterFiller`)&&(o[3]=n)}for(c!==0&&uE(f,t,c,l,u),f.consume(t.events),n=-1;++n<t.events.length;){let e=t.events[n];e[0]===`enter`&&e[1].type===`table`&&(e[1]._align=aE(t.events,n))}return e}function lE(e,t,n,r,i,a){let o=r===1?`tableHeader`:r===2?`tableDelimiter`:`tableData`;n[0]!==0&&(a.end=Object.assign({},dE(t.events,n[0])),e.add(n[0],0,[[`exit`,a,t]]));let s=dE(t.events,n[1]);if(a={type:o,start:Object.assign({},s),end:Object.assign({},s)},e.add(n[1],0,[[`enter`,a,t]]),n[2]!==0){let i=dE(t.events,n[2]),a=dE(t.events,n[3]),o={type:`tableContent`,start:Object.assign({},i),end:Object.assign({},a)};if(e.add(n[2],0,[[`enter`,o,t]]),r!==2){let r=t.events[n[2]],i=t.events[n[3]];if(r[1].end=Object.assign({},i[1].end),r[1].type=`chunkText`,r[1].contentType=`text`,n[3]>n[2]+1){let t=n[2]+1,r=n[3]-n[2]-1;e.add(t,r,[])}}e.add(n[3]+1,0,[[`exit`,o,t]])}return i!==void 0&&(a.end=Object.assign({},dE(t.events,i)),e.add(i,0,[[`exit`,a,t]]),a=void 0),a}function uE(e,t,n,r,i){let a=[],o=dE(t.events,n);i&&(i.end=Object.assign({},o),a.push([`exit`,i,t])),r.end=Object.assign({},o),a.push([`exit`,r,t]),e.add(n+1,0,a)}function dE(e,t){let n=e[t],r=n[0]===`enter`?`start`:`end`;return n[1][r]}var fE={name:`tasklistCheck`,tokenize:mE};function pE(){return{text:{91:fE}}}function mE(e,t,n){let r=this;return i;function i(t){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?n(t):(e.enter(`taskListCheck`),e.enter(`taskListCheckMarker`),e.consume(t),e.exit(`taskListCheckMarker`),a)}function a(t){return X_(t)?(e.enter(`taskListCheckValueUnchecked`),e.consume(t),e.exit(`taskListCheckValueUnchecked`),o):t===88||t===120?(e.enter(`taskListCheckValueChecked`),e.consume(t),e.exit(`taskListCheckValueChecked`),o):n(t)}function o(t){return t===93?(e.enter(`taskListCheckMarker`),e.consume(t),e.exit(`taskListCheckMarker`),e.exit(`taskListCheck`),s):n(t)}function s(r){return Q(r)?t(r):$(r)?e.check({tokenize:hE},t,n)(r):n(r)}}function hE(e,t,n){return tv(e,r,`whitespace`);function r(e){return e===null?n(e):t(e)}}function gE(e){return R_([MT(),JT(),nE(e),oE(),pE()])}var _E={};function vE(e){let t=this,n=e||_E,r=t.data(),i=r.micromarkExtensions||=[],a=r.fromMarkdownExtensions||=[],o=r.toMarkdownExtensions||=[];i.push(gE(n)),a.push(xT()),o.push(ST(n))}function yE({text:e,label:t,copiedLabel:n,className:r}){let[i,a]=(0,v.useState)(!1);return(0,v.useEffect)(()=>{if(!i)return;let e=setTimeout(()=>a(!1),1600);return()=>clearTimeout(e)},[i]),(0,P.jsx)(Mp,{variant:`ghost`,size:`icon-sm`,className:q(`size-7 text-muted-foreground hover:text-foreground`,r),"aria-label":i?n:t,title:i?n:t,onClick:()=>navigator.clipboard?.writeText(e).then(()=>a(!0)),children:i?(0,P.jsx)(Bi,{className:`size-3.5`}):(0,P.jsx)(Ji,{className:`size-3.5`})})}var bE=`modulepreload`,xE=function(e){return`/radiant-ecs/`+e},SE={},CE=function(e){return e.pathname.endsWith(`.css`)},wE=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},TE=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=xE(t,n);let r=s(t),i=CE(r);return wE(SE,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:bE,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function EE({code:e,language:t,className:n}){let[r,i]=(0,v.useState)(null);return(0,v.useEffect)(()=>{let n=!1;return TE(async()=>{let{highlight:e}=await import(`./highlighter-C-w58VyP.js`);return{highlight:e}},[]).then(({highlight:n})=>n(e,t)).then(e=>!n&&i(e)),()=>{n=!0}},[e,t]),(0,P.jsxs)(`div`,{className:q(`not-prose radiant-code group relative my-5 overflow-hidden rounded-[6px]`,n),children:[(0,P.jsxs)(`div`,{className:`radiant-code__bar flex h-9 items-center justify-between px-3 font-mono text-[12px]`,children:[(0,P.jsx)(`span`,{children:t??`text`}),(0,P.jsx)(yE,{text:e,label:J(`code.copy`),copiedLabel:J(`code.copied`),className:`-mr-1.5`})]}),r?(0,P.jsx)(`div`,{className:`overflow-x-auto px-4 py-3 font-mono text-[13px] leading-relaxed scrollbar-thin [&_pre]:outline-none`,dangerouslySetInnerHTML:{__html:r}}):(0,P.jsx)(`pre`,{className:`overflow-x-auto px-4 py-3 font-mono text-[13px] leading-relaxed text-[#e8dcdf]`,children:(0,P.jsx)(`code`,{children:e})})]})}function DE({link:e,children:t,...n}){switch(e.type){case`type`:return(0,P.jsx)(F,{to:`/api/$typeId`,params:{typeId:e.typeId},hash:e.hash,...n,children:t});case`guide`:return(0,P.jsx)(F,{to:`/guides/$slug`,params:{slug:e.slug},hash:e.hash,...n,children:t});case`hash`:return(0,P.jsx)(`a`,{href:`#${e.hash}`,...n,children:t});case`external`:return(0,P.jsx)(`a`,{href:e.href,target:`_blank`,rel:`noreferrer`,...n,children:t})}}function OE(e){if(/^https?:/.test(e))return{type:`external`,href:e};let t=e.indexOf(`#`);return t<0?{type:`type`,typeId:e}:{type:`type`,typeId:e.slice(0,t),hash:e.slice(t+1)}}function kE(e){return e.startsWith(`xref:`)?OE(e.slice(5)):null}var AE=e=>e.startsWith(`#`)?{type:`hash`,hash:e.slice(1)}:{type:`external`,href:e};function jE({source:e,resolveLink:t=AE,resolveImage:n,variant:r=`guide`,className:i}){return(0,P.jsx)(`div`,{className:q(`prose prose-neutral max-w-none dark:prose-invert`,r!==`compact`&&`prose-p:max-w-[68ch]`,`prose-headings:scroll-mt-20 prose-headings:font-semibold prose-headings:tracking-tight prose-h2:mt-12 prose-h2:border-b prose-h2:pb-2 prose-h2:text-2xl prose-h3:text-lg`,`prose-code:wrap-anywhere prose-code:rounded-md prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:text-[0.85em] prose-code:font-normal prose-code:before:content-none prose-code:after:content-none`,`prose-a:font-medium prose-strong:font-semibold prose-li:my-1 prose-img:my-6`,r===`compact`&&`prose-sm prose-p:my-2 prose-p:leading-relaxed first:prose-p:mt-0 last:prose-p:mb-0 prose-ul:my-2`,r===`lead`&&`prose-lg prose-p:my-0 prose-p:text-muted-foreground prose-code:text-[0.8em]`,i),children:(0,P.jsx)(IS,{remarkPlugins:[vE],rehypePlugins:r===`guide`?[qS]:[],urlTransform:e=>e.startsWith(`xref:`)?e:BS(e),components:{a:({href:e=``,children:n})=>(0,P.jsx)(DE,{link:kE(e)??t(e),className:`font-medium underline decoration-muted-foreground/40 underline-offset-4 hover:decoration-foreground`,children:n}),pre:({children:e})=>{let t=(0,v.isValidElement)(e)?e:null,n=/language-([\w#+-]+)/.exec(t?.props.className??``)?.[1];return(0,P.jsx)(EE,{code:String(t?.props.children??``).replace(/\n$/,``),language:n})},img:({src:e=``,alt:t})=>(0,P.jsx)(`img`,{src:n&&typeof e==`string`?n(e):e,alt:t??``,loading:`lazy`,className:`rounded-lg border`}),table:({children:e})=>(0,P.jsx)(`div`,{className:`not-prose my-6 w-full overflow-x-auto rounded-lg border`,children:(0,P.jsx)(`table`,{className:`w-full text-sm [&_td]:border-t [&_td]:px-3 [&_td]:py-2 [&_th]:bg-muted/50 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-medium`,children:e})})},children:e})})}var ME=qr(`/docs/guides/$slug`);function NE(){let{slug:e}=ME.useParams(),t=Cp(),n=Tp(t),r=lp(e);if(!r)return(0,P.jsx)(Rh,{toc:[],children:(0,P.jsx)(`p`,{className:`text-muted-foreground`,children:J(`guides.notFound`)})});let i=sp.indexOf(r),a=sp[i-1],o=sp[i+1],s=up(r),c=pp(r,t),l=e=>fp(e,r,t,n);return(0,P.jsxs)(Rh,{toc:r.headings.filter(e=>e.depth===2||e.depth===3),children:[s&&(0,P.jsx)(`p`,{className:`mb-2 text-sm font-medium text-brand`,children:J(s.title)}),(0,P.jsx)(`h1`,{className:`text-3xl font-semibold tracking-tight sm:text-4xl`,children:r.title}),r.lead&&(0,P.jsx)(jE,{source:r.lead,resolveLink:l,variant:`lead`,className:`mt-3`}),r.headings.some(e=>e.depth===2)&&(0,P.jsxs)(`details`,{className:`group mt-8 border-y py-3 xl:hidden`,children:[(0,P.jsxs)(`summary`,{className:`flex cursor-pointer list-none items-center justify-between text-sm font-medium`,children:[J(`toc.title`),(0,P.jsx)(Hi,{"aria-hidden":`true`,size:16,className:`transition-transform group-open:rotate-180`})]}),(0,P.jsx)(`nav`,{"aria-label":J(`toc.title`),className:`mt-3 grid gap-2 text-sm`,children:r.headings.filter(e=>e.depth===2).map(e=>(0,P.jsx)(`a`,{href:`#${e.id}`,className:`text-muted-foreground hover:text-foreground hover:underline`,children:e.text},e.id))})]}),(0,P.jsx)(jE,{source:r.body,resolveLink:l,resolveImage:dp,className:`mt-8`},r.slug),(0,P.jsxs)(`div`,{className:`mt-12 flex flex-col gap-6 border-t pt-6`,children:[c&&(0,P.jsxs)(`a`,{href:c,target:`_blank`,rel:`noreferrer`,className:`inline-flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-foreground`,children:[(0,P.jsx)(la,{className:`size-3.5`}),J(`guides.editOnGithub`)]}),(0,P.jsxs)(`div`,{className:`grid gap-3 sm:grid-cols-2`,children:[a?(0,P.jsxs)(F,{to:`/guides/$slug`,params:{slug:a.slug},className:`flex flex-col gap-1 rounded-lg border p-4 transition-colors hover:bg-accent/50`,children:[(0,P.jsxs)(`span`,{className:`flex items-center gap-1 text-xs text-muted-foreground`,children:[(0,P.jsx)(Pi,{className:`size-3`}),` `,J(`guides.previous`)]}),(0,P.jsx)(`span`,{className:`font-medium`,children:a.title})]}):(0,P.jsx)(`span`,{}),o&&(0,P.jsxs)(F,{to:`/guides/$slug`,params:{slug:o.slug},className:`flex flex-col items-end gap-1 rounded-lg border p-4 text-right transition-colors hover:bg-accent/50`,children:[(0,P.jsxs)(`span`,{className:`flex items-center gap-1 text-xs text-muted-foreground`,children:[J(`guides.next`),` `,(0,P.jsx)(Ii,{className:`size-3`})]}),(0,P.jsx)(`span`,{className:`font-medium`,children:o.title})]})]})]})]})}var PE=`/radiant-ecs/assets/AtriumMesh-CdDFZd7C.webp`,FE=`/radiant-ecs/assets/Atrium-DHLfwcLY.webp`,IE={atrium:{label:`Sunlit interior`,project:`Atrium`,hash:`atrium`,poster:FE,film:`/radiant-ecs/assets/Atrium-BGa-oz4E.mp4`,alt:`A camera moves past sunlit leaves and a teal sofa under a curved balcony.`},signal:{label:`Water reflections`,project:`NightPool`,hash:`night-pool`,poster:`/radiant-ecs/assets/Screen-CsGtu7yj.webp`,film:`/radiant-ecs/assets/NightPool-VCNL4NwH.mp4`,alt:`A film plays above a swimming pool. Its reflection breaks into ripples below the screen.`,description:`Each frame lights the stone around the screen. Rays traced from the moving water pick up the same colors.`},depths:{label:`2D lighting`,project:`SunkenArches`,hash:`sunken-arches`,poster:`/radiant-ecs/assets/Arches-SGPQ8a_I.webp`,film:`/radiant-ecs/assets/SunkenArches-DEPBPEr2.mp4`,alt:`An amber jellyfish swims between submerged arches, casting moving shadows.`,description:`As the jellyfish swims past each pillar, radiance cascades carry its light through the gaps between the arches.`}};function LE({study:e,requested:t=!1}){let n=(0,v.useRef)(null),[r,i]=(0,v.useState)(!1);return(0,v.useEffect)(()=>{if(!n.current||r)return;let e=n.current,i=matchMedia(`(prefers-reduced-motion: reduce)`),a=t||!i.matches,o=!1,s=()=>o&&!document.hidden;function c(){s()&&a?e.play().catch(()=>{}):e.pause()}function l(){a=!0}function u(){s()&&(a=!1)}function d(){i.matches&&(a=!1,c())}let f=new IntersectionObserver(([e])=>{o=e.intersectionRatio>=.25,c()},{threshold:.25});return e.addEventListener(`play`,l),e.addEventListener(`pause`,u),f.observe(e),document.addEventListener(`visibilitychange`,c),i.addEventListener(`change`,d),()=>{f.disconnect(),document.removeEventListener(`visibilitychange`,c),i.removeEventListener(`change`,d),e.removeEventListener(`play`,l),e.removeEventListener(`pause`,u),e.pause()}},[r,t]),r?(0,P.jsxs)(`div`,{className:`recording-fallback`,children:[(0,P.jsx)(`img`,{src:e.poster,alt:e.alt,width:`1920`,height:`1080`}),(0,P.jsx)(`a`,{href:e.film,download:!0,children:`Playback unavailable. Download the recording.`})]}):(0,P.jsx)(`video`,{ref:n,src:e.film,poster:e.poster,muted:!0,loop:!0,playsInline:!0,controls:!0,preload:t?`auto`:`none`,"aria-label":e.alt,onError:()=>i(!0)})}var RE=[`Path tracing`,`Wireframe`,`Compare`,`Camera tour`];function zE(){let[e,t]=(0,v.useState)(`Path tracing`),[n,r]=(0,v.useState)(50);return(0,P.jsxs)(`section`,{id:`atrium`,className:`lounge`,"aria-label":`Sunlit interior`,children:[(0,P.jsx)(`div`,{className:`lounge-screen`,children:e===`Camera tour`?(0,P.jsx)(LE,{study:IE.atrium,requested:!0}):(0,P.jsxs)(`div`,{className:`renderer-pair`,style:{"--split":n+`%`},children:[e!==`Wireframe`&&(0,P.jsx)(`img`,{src:FE,fetchPriority:`high`,width:`3840`,height:`2160`,alt:`Sunlight filters through broad green leaves beside a teal sofa. Glass towers rise beyond the curved balcony.`}),e!==`Path tracing`&&(0,P.jsx)(`img`,{className:e===`Compare`?`wire-view`:void 0,src:PE,width:`1920`,height:`1080`,alt:`Blue triangle edges outline the curved sofas, staircase and balcony.`}),e===`Compare`&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`input`,{type:`range`,min:`0`,max:`100`,value:n,"aria-label":`Compare path tracing and wireframe`,"aria-valuetext":n+`% path tracing, `+(100-n)+`% wireframe`,onChange:e=>r(e.currentTarget.valueAsNumber)}),(0,P.jsx)(`div`,{className:`renderer-divider`,"aria-hidden":`true`,children:(0,P.jsx)(Ki,{})})]})]})}),(0,P.jsxs)(`div`,{className:`lounge-bar page-width`,children:[(0,P.jsx)(`div`,{role:`group`,"aria-label":`View`,className:`view-switch`,children:RE.map(n=>(0,P.jsxs)(`button`,{type:`button`,"aria-pressed":e===n,onClick:()=>t(n),children:[n===`Camera tour`&&(0,P.jsx)(da,{size:15,fill:`currentColor`,"aria-hidden":`true`}),n]},n))}),(0,P.jsx)(BE,{study:IE.atrium})]})]})}function BE({study:e}){return(0,P.jsxs)(`div`,{className:`scene-links`,children:[(0,P.jsxs)(F,{className:`text-link`,to:`/guides/$slug`,params:{slug:`examples`},hash:e.hash,"aria-label":`Scene guide for `+e.label,children:[`Scene guide `,(0,P.jsx)(Ri,{size:16,"aria-hidden":`true`})]}),(0,P.jsxs)(`a`,{className:`text-link`,download:!0,href:`/radiant-ecs/downloads/`+e.project+`.tar.gz`,"aria-label":`Download scene for `+e.label,children:[(0,P.jsx)(Xi,{size:16,"aria-hidden":`true`}),` Download scene`]})]})}function VE({name:e,wide:t=!1}){if(e===`atrium`)return(0,P.jsx)(zE,{});let n=IE[e];return(0,P.jsxs)(`section`,{id:e,"aria-labelledby":e+`-title`,className:t?`study study-wide`:`study`,children:[(0,P.jsx)(`div`,{className:`study-art`,children:(0,P.jsx)(LE,{study:n},e)}),(0,P.jsxs)(`div`,{className:`study-copy`,children:[(0,P.jsx)(`h2`,{id:e+`-title`,children:n.label}),(0,P.jsx)(`p`,{children:n.description}),(0,P.jsx)(BE,{study:n})]})]})}var HE=[[`getting-started`,`Getting started`],[`lighting`,`Global illumination`],[`subsurface-scattering`,`Subsurface scattering`],[`camera-controls`,`Camera animation`],[`inspector`,`Live scene editing`]];function UE(){return(0,P.jsxs)(`div`,{id:`content`,className:`marketing home-page`,children:[(0,P.jsx)(`h1`,{className:`sr-only`,children:`Radiant game engine`}),(0,P.jsx)(VE,{name:`atrium`,wide:!0}),(0,P.jsxs)(`div`,{className:`page-width`,children:[(0,P.jsx)(VE,{name:`signal`}),(0,P.jsx)(VE,{name:`depths`}),(0,P.jsxs)(`section`,{className:`handbook`,"aria-labelledby":`handbook-title`,children:[(0,P.jsx)(`h2`,{id:`handbook-title`,children:`Engine guides`}),(0,P.jsx)(`nav`,{"aria-label":`Engine guides`,children:HE.map(([e,t])=>(0,P.jsxs)(Mh,{slug:e,children:[t,(0,P.jsx)(Ii,{size:20})]},e))})]})]})]})}function WE(){return(0,P.jsxs)(`div`,{id:`content`,className:`marketing subpage`,children:[(0,P.jsxs)(`section`,{className:`page-width subpage-intro`,children:[(0,P.jsx)(`h1`,{children:`Get Radiant.`}),(0,P.jsx)(`p`,{children:`The Linux build is available to members of the private SDK repository. Commercial plans and pricing are still in development.`})]}),(0,P.jsxs)(`section`,{className:`page-width pricing-layout`,"aria-label":`Radiant availability`,children:[(0,P.jsxs)(Nh,{className:`release-plan`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`h2`,{children:`Radiant`}),(0,P.jsx)(`p`,{children:`Desktop launcher, Player and C# compiler.`})]}),(0,P.jsxs)(`div`,{className:`plan-price`,children:[`GitHub release`,(0,P.jsxs)(`span`,{children:[`Linux x64 · SDK v`,kh]})]}),(0,P.jsx)(jh,{}),(0,P.jsx)(`ul`,{children:[`Desktop project manager`,`C# gameplay and entity-component system`,`2D and 3D rendering pipelines`,`Runtime inspector and scene tools`,`Guides and API reference`].map(e=>(0,P.jsxs)(`li`,{children:[(0,P.jsx)(Bi,{size:17}),e]},e))}),(0,P.jsxs)(`a`,{className:`text-link`,href:Ah,children:[`Release notes & requirements `,(0,P.jsx)(Ri,{size:16})]})]}),(0,P.jsxs)(Nh,{className:`team-plan`,delay:80,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`h2`,{children:`Building as a team?`}),(0,P.jsx)(`p`,{children:`Tell us what your project needs.`})]}),(0,P.jsxs)(`div`,{className:`plan-price`,children:[`Let’s talk`,(0,P.jsx)(`span`,{children:`Team plans are in planning.`})]}),(0,P.jsxs)(`a`,{href:`${Oh}/issues/new?title=Radiant%20team%20plans&body=Tell%20us%20about%20your%20team%20and%20what%20you%20need.%20Please%20do%20not%20include%20private%20project%20information.`,className:`marketing-button secondary-button`,children:[`Start a conversation `,(0,P.jsx)(Ri,{size:17})]}),(0,P.jsx)(`p`,{className:`plan-description`,children:`Working on a production, teaching game development or evaluating Radiant for a studio? Share your requirements to help shape what comes next.`}),(0,P.jsx)(`p`,{className:`small-note`,children:`Opens an issue in the private SDK repository. Leave confidential project details out of your message.`})]})]}),(0,P.jsxs)(`section`,{className:`page-width pricing-questions`,"aria-labelledby":`pricing-questions`,children:[(0,P.jsx)(`h2`,{id:`pricing-questions`,children:`Before you start.`}),(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(`details`,{children:[(0,P.jsx)(`summary`,{children:`Do I need an account to download Radiant?`}),(0,P.jsx)(`p`,{children:`Sign in to GitHub with access to the private SDK repository to open the Linux release. A separate Radiant account is unnecessary.`})]}),(0,P.jsxs)(`details`,{children:[(0,P.jsx)(`summary`,{children:`Where are the license and commercial terms?`}),(0,P.jsx)(`p`,{children:`Plan prices and commercial licensing terms have not been published here. Check the terms included with the release and contact the project before making commercial commitments.`})]}),(0,P.jsxs)(`details`,{children:[(0,P.jsx)(`summary`,{children:`Which platforms can I download today?`}),(0,P.jsx)(`p`,{children:`The current release is available for Linux x64. See the release notes for system requirements and dependencies.`})]})]})]})]})}var GE=[{title:`2D lighting`,body:`Build with sprites, tiles and interactive lights. Combine scene data with C# systems, then explore how global illumination changes a 2D world.`,slug:`lighting`,action:`Explore 2D lighting`,topics:[`Sprites & tiles`,`Global illumination`,`Interactive scenes`]},{title:`Video textures`,body:`Play a film on a screen above a pool. Each frame lights the surrounding stone and reflects in the water.`,slug:`examples`,action:`Explore the demos`,topics:[`Video textures`,`Surface emission`,`Path tracing`]},{title:`Live editing`,body:`Start in the project manager. Author your scene, edit C#, and run it in a separate player. Inspect entities and rendering diagnostics as you iterate.`,slug:`inspector`,action:`Explore the inspector`,topics:[`Entity inspection`,`Rendering diagnostics`,`C# gameplay`]}];function KE(){return(0,P.jsxs)(`div`,{id:`content`,className:`marketing subpage`,children:[(0,P.jsxs)(`section`,{className:`page-width subpage-intro`,children:[(0,P.jsxs)(`h1`,{children:[`Different worlds.`,(0,P.jsx)(`br`,{}),`One engine.`]}),(0,P.jsx)(`p`,{children:`From a first 2D experiment to a path-traced scene, build with the same C# foundation and a rendering pipeline you compose.`})]}),(0,P.jsx)(`div`,{className:`solutions-list page-width`,children:GE.map((e,t)=>(0,P.jsxs)(`section`,{className:`solution-row`,"aria-labelledby":`solution-${t}`,children:[(0,P.jsx)(Nh,{children:(0,P.jsx)(`h2`,{id:`solution-${t}`,children:e.title})}),(0,P.jsxs)(`div`,{className:`section-copy`,children:[(0,P.jsx)(Nh,{delay:70,children:(0,P.jsx)(`p`,{children:e.body})}),(0,P.jsxs)(Nh,{delay:140,children:[(0,P.jsx)(`ul`,{className:`solution-topics`,children:e.topics.map(e=>(0,P.jsx)(`li`,{children:e},e))}),(0,P.jsxs)(Mh,{slug:e.slug,children:[e.action,` `,(0,P.jsx)(Ii,{size:16})]})]})]})]},e.slug))}),(0,P.jsxs)(`section`,{className:`page-width simple-cta`,children:[(0,P.jsx)(`h2`,{children:`Try your next idea.`}),(0,P.jsx)(jh,{})]})]})}function qE(){let[e,t]=(0,v.useState)(`atrium`);return(0,P.jsx)(`div`,{id:`content`,className:`marketing home-page`,children:(0,P.jsxs)(`div`,{className:`page-width`,children:[(0,P.jsxs)(`header`,{className:`studio-intro`,children:[(0,P.jsx)(`h1`,{children:`Demos`}),(0,P.jsx)(`div`,{className:`demo-switch`,role:`group`,"aria-label":`Choose a demo`,children:Object.keys(IE).map(n=>(0,P.jsx)(`button`,{type:`button`,"aria-pressed":e===n,onClick:()=>t(n),children:IE[n].label},n))})]}),(0,P.jsx)(VE,{name:e,wide:!0})]})})}function JE({mode:e}){let t=e===`sign-up`;return(0,P.jsx)(`div`,{id:`content`,className:`marketing account-page`,children:(0,P.jsxs)(`div`,{className:`page-width account-layout`,children:[(0,P.jsxs)(`section`,{className:`account-story`,children:[(0,P.jsxs)(`h2`,{children:[`Your next world`,(0,P.jsx)(`br`,{}),`starts with an idea.`]}),(0,P.jsx)(`p`,{children:`Build it in C#. Bring it to life with Radiant.`})]}),(0,P.jsxs)(`section`,{className:`account-panel`,"aria-labelledby":`account-title`,children:[(0,P.jsx)(`h1`,{id:`account-title`,children:t?`Create your account.`:`Welcome back.`}),(0,P.jsx)(`p`,{children:t?`A home for your future Radiant projects.`:`Your Radiant account, in one place.`}),(0,P.jsxs)(`div`,{id:`account-status`,className:`account-notice`,children:[(0,P.jsx)(`h2`,{children:`Accounts are coming soon.`}),(0,P.jsx)(`p`,{children:`You can read the guides now. To download the desktop build, sign in to GitHub with access to the private SDK repository.`})]}),(0,P.jsx)(`form`,{onSubmit:e=>e.preventDefault(),"aria-label":t?`Create a Radiant account`:`Sign in to Radiant`,children:(0,P.jsxs)(`fieldset`,{disabled:!0,"aria-describedby":`account-status`,className:`account-fields`,children:[t&&(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`label`,{htmlFor:`account-name`,children:`Name`}),(0,P.jsx)(af,{id:`account-name`,name:`name`,autoComplete:`name`,placeholder:`Your name`})]}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`label`,{htmlFor:`account-email`,children:`Email`}),(0,P.jsx)(af,{id:`account-email`,name:`email`,type:`email`,autoComplete:`email`,placeholder:`you@example.com`})]}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`label`,{htmlFor:`account-password`,children:`Password`}),(0,P.jsx)(af,{id:`account-password`,name:`password`,type:`password`,autoComplete:t?`new-password`:`current-password`,placeholder:`Password`})]}),(0,P.jsx)(`button`,{className:`marketing-button`,type:`submit`,children:t?`Create account`:`Sign in`})]})}),(0,P.jsxs)(`p`,{className:`account-switch`,children:[t?`Already have an account? `:`New to Radiant? `,(0,P.jsx)(F,{to:t?`/sign-in`:`/sign-up`,children:t?`Sign in`:`Sign up`})]}),(0,P.jsxs)(`div`,{className:`account-download`,children:[(0,P.jsx)(jh,{}),(0,P.jsxs)(Mh,{slug:`getting-started`,children:[`Read the quickstart `,(0,P.jsx)(Ii,{size:16})]})]})]})]})})}function YE(e,t){let[n,r]=(0,v.useState)(e);return(0,v.useEffect)(()=>{let n=setTimeout(()=>r(e),t);return()=>clearTimeout(n)},[e,t]),n}var XE=(e,t)=>!t||e.name.toLowerCase().includes(t)||!!e.summary?.toLowerCase().includes(t);function ZE(){let e=Cp(),t=wp(e),[n,r]=(0,v.useState)(``),i=YE(n.trim().toLowerCase(),250),a=(0,v.useMemo)(()=>(e?.groups??[]).map(e=>({...e,areas:e.areas.map(e=>({...e,types:e.types.map(e=>t.get(e)).filter(e=>!!e&&XE(e,i))})).filter(e=>e.types.length>0)})).filter(e=>e.areas.length>0),[e,t,i]);if((0,v.useEffect)(()=>{let e=decodeURIComponent(window.location.hash.slice(1));e&&document.getElementById(e)?.scrollIntoView()},[]),!e)return(0,P.jsxs)(Rh,{toc:[],children:[(0,P.jsx)(`h1`,{className:`text-3xl font-semibold tracking-tight`,children:J(`reference.title`)}),(0,P.jsx)(`p`,{className:`mt-4 text-muted-foreground`,children:J(`home.noData`)})]});let o=e.types.reduce((e,t)=>e+(t.members??0),0);return(0,P.jsxs)(Rh,{toc:a.map(e=>({id:e.id,text:e.title,depth:2})),children:[(0,P.jsx)(`h1`,{className:`text-3xl font-semibold tracking-tight`,children:J(`reference.title`)}),(0,P.jsx)(`p`,{className:`mt-3 text-lg text-muted-foreground`,children:J(`reference.description`,{types:e.types.length,members:o})}),(0,P.jsxs)(`div`,{className:`relative mt-6 max-w-md`,children:[(0,P.jsx)(na,{className:`pointer-events-none absolute top-2.5 left-2.5 size-4 text-muted-foreground`}),(0,P.jsx)(af,{"aria-label":J(`reference.filter`),value:n,onChange:e=>r(e.target.value),placeholder:J(`reference.filter`),className:`pl-8`})]}),a.length===0&&(0,P.jsx)(`p`,{className:`mt-8 text-sm text-muted-foreground`,children:J(`reference.noMatches`,{query:n})}),a.map(e=>(0,P.jsxs)(`section`,{id:e.id,className:`mt-12 scroll-mt-20`,children:[(0,P.jsx)(`h2`,{className:`border-b pb-2 text-2xl font-semibold tracking-tight`,children:e.title}),e.areas.map(e=>(0,P.jsxs)(`div`,{className:`mt-6`,children:[e.title&&(0,P.jsx)(`h3`,{className:`mb-3 text-sm font-medium tracking-wide text-muted-foreground uppercase`,children:e.title}),(0,P.jsx)(`div`,{className:`grid gap-3 sm:grid-cols-2`,children:e.types.map(e=>(0,P.jsxs)(F,{to:`/api/$typeId`,params:{typeId:e.id},className:`group flex min-w-0 flex-col gap-1.5 rounded-lg border p-3 transition-colors hover:border-foreground/20 hover:bg-accent/50`,children:[(0,P.jsxs)(`span`,{className:`flex items-center gap-2`,children:[(0,P.jsx)(bp,{kind:e.kind}),(0,P.jsx)(`span`,{className:`min-w-0 break-all font-mono text-sm font-medium`,children:e.name}),e.members?(0,P.jsx)(`span`,{className:`ml-auto shrink-0 text-xs text-muted-foreground`,children:J(`reference.members`,{count:e.members})}):null]}),e.summary&&(0,P.jsx)(`span`,{className:`line-clamp-2 wrap-anywhere text-sm text-muted-foreground`,children:e.summary})]},e.id))})]},e.id))]},e.id))]})}var QE=`inline-flex items-center rounded-md border bg-background px-2 py-0.5 font-mono text-xs transition-colors`;function $E({links:e}){return(0,P.jsx)(`div`,{className:`flex flex-wrap gap-1.5`,children:e.map(e=>e.ref?(0,P.jsx)(DE,{link:OE(e.ref),className:`${QE} hover:border-foreground/30 hover:bg-accent`,children:e.text},e.text+e.ref):(0,P.jsx)(`span`,{className:`${QE} text-muted-foreground`,children:e.text},e.text))})}var eD=e=>e.map(([,e])=>e).join(``);function tD({tokens:e,className:t}){return(0,P.jsx)(`code`,{className:q(`font-mono`,t),children:e.map(([e,t,n],r)=>n?(0,P.jsx)(DE,{link:OE(n),className:q(`sx-${e}`,`underline-offset-2 hover:underline`),children:t},r):(0,P.jsx)(`span`,{className:`sx-${e}`,children:t},r))})}function nD({tokens:e,className:t}){return(0,P.jsxs)(`div`,{className:q(`group relative rounded-lg border bg-code`,t),children:[(0,P.jsx)(`pre`,{className:`overflow-x-auto py-3 pr-11 pl-4 text-[13px] leading-relaxed whitespace-pre-wrap break-words scrollbar-thin`,children:(0,P.jsx)(tD,{tokens:e})}),(0,P.jsx)(yE,{text:eD(e),label:J(`reference.copy`),copiedLabel:J(`reference.copied`),className:`absolute top-2 right-2 opacity-60 group-hover:opacity-100`})]})}function rD({parameters:e,title:t=J(`reference.parameters`)}){return(0,P.jsxs)(`div`,{className:`space-y-2`,children:[(0,P.jsx)(`h4`,{className:`text-xs font-medium tracking-wide text-muted-foreground uppercase`,children:t}),(0,P.jsx)(`dl`,{className:`divide-y rounded-md border`,children:e.map(e=>{let t=`type`in e?e:void 0;return(0,P.jsxs)(`div`,{className:`grid gap-1 px-3 py-2 text-sm sm:grid-cols-[minmax(8rem,auto)_1fr] sm:gap-4`,children:[(0,P.jsxs)(`dt`,{className:`flex flex-wrap items-baseline gap-x-2 font-mono`,children:[(0,P.jsx)(`span`,{className:`font-medium`,children:e.name}),t?.modifier&&(0,P.jsx)(`span`,{className:`sx-k text-xs`,children:t.modifier}),t?.type&&(0,P.jsx)(tD,{tokens:t.type,className:`text-xs`})]}),(0,P.jsxs)(`dd`,{className:`min-w-0 text-muted-foreground`,children:[e.description&&(0,P.jsx)(jE,{source:e.description,variant:`compact`}),t?.defaultValue&&(0,P.jsx)(`p`,{className:`mt-0.5 text-xs`,children:J(`reference.default`,{value:t.defaultValue})})]})]},e.name)})})]})}function iD({meta:e,source:t,className:n}){let r=Ym(e,t),i=`${t.path.split(`/`).pop()}:${t.line}`;return(0,P.jsxs)(`span`,{className:q(`inline-flex items-center gap-2 text-xs text-muted-foreground`,n),children:[r?(0,P.jsxs)(`a`,{href:r,target:`_blank`,rel:`noreferrer`,title:t.path,className:`inline-flex items-center gap-1.5 font-mono hover:text-foreground`,children:[(0,P.jsx)(ch,{className:`size-3.5`}),i]}):(0,P.jsx)(`span`,{className:`font-mono`,title:t.path,children:i}),void 0]})}function aD({anchor:e,overloads:t,meta:n}){let r=t[0];return(0,P.jsxs)(`div`,{id:e,className:`group/member scroll-mt-28 border-b py-6 last:border-b-0`,children:[(0,P.jsxs)(`h3`,{className:`flex flex-wrap items-center gap-2`,children:[(0,P.jsx)(bp,{kind:r.kind}),(0,P.jsx)(`a`,{href:`#${e}`,className:`font-mono text-[15px] font-semibold break-all hover:underline`,children:r.name}),(0,P.jsx)(ea,{className:`size-3.5 text-muted-foreground opacity-0 transition-opacity group-hover/member:opacity-100`}),r.modifiers?.map(e=>(0,P.jsx)(vp,{variant:`secondary`,className:`font-mono text-[11px]`,children:e},e)),t.length>1&&(0,P.jsx)(vp,{variant:`outline`,className:`text-[11px]`,children:J(`reference.overloads`,{count:t.length})})]}),(0,P.jsx)(`div`,{className:`mt-3 space-y-6`,children:t.map(e=>(0,P.jsx)(oD,{member:e,meta:n,anchored:t.length>1},e.id))})]})}function oD({member:e,meta:t,anchored:n}){return(0,P.jsxs)(`div`,{id:n?e.id:void 0,className:`scroll-mt-28 space-y-3`,children:[(0,P.jsx)(nD,{tokens:e.signature}),e.obsolete&&(0,P.jsxs)(`p`,{className:`text-sm text-destructive`,children:[(0,P.jsx)(vp,{variant:`destructive`,className:`mr-2`,children:J(`reference.obsolete`)}),e.obsolete]}),e.summary&&(0,P.jsx)(jE,{source:e.summary,variant:`compact`}),e.parameters?.some(e=>e.description)?(0,P.jsx)(rD,{parameters:e.parameters}):null,e.typeParameters?.length?(0,P.jsx)(rD,{title:J(`reference.typeParameters`),parameters:e.typeParameters}):null,e.returns&&(0,P.jsxs)(`div`,{className:`space-y-1`,children:[(0,P.jsx)(`h4`,{className:`text-xs font-medium tracking-wide text-muted-foreground uppercase`,children:J(`reference.returns`)}),(0,P.jsxs)(`div`,{className:`flex flex-wrap items-baseline gap-x-2 text-sm`,children:[e.returnType&&(0,P.jsx)(tD,{tokens:e.returnType,className:`text-xs`}),(0,P.jsx)(jE,{source:e.returns,variant:`compact`,className:`text-muted-foreground`})]})]}),e.value&&(0,P.jsx)(sD,{title:J(`reference.value`),markdown:e.value}),e.remarks&&(0,P.jsx)(sD,{title:J(`reference.remarks`),markdown:e.remarks}),e.exceptions?.length?(0,P.jsxs)(`div`,{className:`space-y-1`,children:[(0,P.jsx)(`h4`,{className:`text-xs font-medium tracking-wide text-muted-foreground uppercase`,children:J(`reference.exceptions`)}),(0,P.jsx)(`ul`,{className:`space-y-1 text-sm`,children:e.exceptions.map((e,t)=>(0,P.jsxs)(`li`,{className:`flex flex-wrap gap-2`,children:[e.type&&(0,P.jsx)(cD,{link:e.type}),e.description&&(0,P.jsx)(jE,{source:e.description,variant:`compact`,className:`text-muted-foreground`})]},t))})]}):null,e.examples?.map((e,t)=>(0,P.jsx)(sD,{title:J(`reference.example`),markdown:e},t)),(0,P.jsxs)(`div`,{className:`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground`,children:[e.overrides&&(0,P.jsxs)(`span`,{children:[J(`reference.overrides`),` `,(0,P.jsx)(cD,{link:e.overrides})]}),e.implements?.map(e=>(0,P.jsxs)(`span`,{children:[J(`reference.implementsMember`),` `,(0,P.jsx)(cD,{link:e})]},e.text)),e.source&&(0,P.jsx)(iD,{meta:t,source:e.source,className:`ml-auto`})]})]})}function sD({title:e,markdown:t}){return(0,P.jsxs)(`div`,{className:`space-y-1`,children:[(0,P.jsx)(`h4`,{className:`text-xs font-medium tracking-wide text-muted-foreground uppercase`,children:e}),(0,P.jsx)(jE,{source:t,variant:`compact`})]})}function cD({link:e}){return e.ref?(0,P.jsx)(DE,{link:OE(e.ref),className:`font-mono text-foreground underline-offset-2 hover:underline`,children:e.text}):(0,P.jsx)(`code`,{className:`font-mono`,children:e.text})}var lD=qr(`/docs/api/$typeId`),uD=[{id:`values`,title:`reference.sections.values`,kinds:[`value`]},{id:`constructors`,title:`reference.sections.constructors`,kinds:[`constructor`]},{id:`fields`,title:`reference.sections.fields`,kinds:[`constant`,`field`]},{id:`properties`,title:`reference.sections.properties`,kinds:[`property`,`indexer`]},{id:`events`,title:`reference.sections.events`,kinds:[`event`]},{id:`methods`,title:`reference.sections.methods`,kinds:[`method`]},{id:`operators`,title:`reference.sections.operators`,kinds:[`operator`]}];function dD(e){let t=new Map;for(let n of e)t.set(n.group,[...t.get(n.group)??[],n]);return[...t.entries()].map(([e,t])=>({anchor:e,overloads:t}))}function fD(){let e=lD.useLoaderData(),{typeId:t}=lD.useParams(),n=Cp();return e?(0,P.jsx)(pD,{type:e,index:n},e.id):(0,P.jsx)(Rh,{toc:[],children:(0,P.jsx)(`p`,{className:`text-muted-foreground`,children:J(`reference.notFound`,{id:t})})})}function pD({type:e,index:t}){let[n,r]=(0,v.useState)(``),i=n.trim().toLowerCase(),a=(0,v.useMemo)(()=>{let t=(e.members??[]).filter(e=>!i||e.name.toLowerCase().includes(i)||e.summaryText?.toLowerCase().includes(i));return uD.map(e=>({...e,groups:dD(t.filter(t=>e.kinds.includes(t.kind)))})).filter(e=>e.groups.length>0)},[e,i]),o=[{id:`overview`,text:J(`reference.sections.overview`),depth:2},...a.flatMap(e=>[{id:`section-${e.id}`,text:J(e.title),depth:2},...e.id===`values`?[]:e.groups.map(e=>({id:e.anchor,text:e.overloads[0].name,depth:3}))]),...e.inherited?.length?[{id:`inherited`,text:J(`reference.inheritedMembers`),depth:2}]:[]],s=t?.groups.find(t=>t.areas.some(t=>t.id===e.area)),c=s?.areas.find(t=>t.id===e.area),l=e.members?.length??0,u=[{title:`reference.inheritance`,links:e.baseTypes?.slice().reverse()},{title:`reference.implements`,links:e.interfaces},{title:`reference.derived`,links:e.derived},{title:`reference.implementations`,links:e.implementations},{title:`reference.nested`,links:e.nested},{title:`reference.containingType`,links:e.containingType?[e.containingType]:void 0},{title:`reference.extensions`,links:e.extensions}];return(0,P.jsxs)(Rh,{toc:o,children:[(0,P.jsxs)(`nav`,{className:`mb-4 flex items-center gap-1 text-sm text-muted-foreground`,children:[(0,P.jsx)(F,{to:`/api`,className:`hover:text-foreground`,children:J(`nav.api`)}),s&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Wi,{className:`size-3.5`}),(0,P.jsx)(`span`,{children:s.title})]}),c?.title&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Wi,{className:`size-3.5`}),(0,P.jsx)(`span`,{children:c.title})]})]}),(0,P.jsxs)(`header`,{id:`overview`,className:`scroll-mt-20 space-y-4`,children:[(0,P.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,P.jsx)(`h1`,{className:`font-mono text-3xl font-semibold tracking-tight break-all`,children:e.name}),(0,P.jsx)(xp,{kind:e.kind}),e.modifiers?.map(e=>(0,P.jsx)(vp,{variant:`secondary`,className:`font-mono`,children:e},e)),e.obsolete&&(0,P.jsx)(vp,{variant:`destructive`,title:e.obsolete,children:J(`reference.obsolete`)})]}),e.summary?(0,P.jsx)(jE,{source:e.summary,variant:`compact`,className:`prose-base text-foreground/90`}):(0,P.jsx)(`p`,{className:`text-muted-foreground`,children:J(`reference.noSummary`)}),(0,P.jsxs)(`div`,{className:`flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground`,children:[(0,P.jsxs)(`span`,{children:[J(`reference.namespace`),` `,(0,P.jsx)(`code`,{className:`font-mono text-foreground`,children:e.namespace})]}),e.sources?.map(e=>(0,P.jsx)(iD,{meta:t?.meta,source:e},`${e.path}:${e.line}`)),l>0&&(0,P.jsx)(`span`,{children:J(`reference.members`,{count:l})})]})]}),(0,P.jsx)(nD,{tokens:e.declaration,className:`mt-6`}),e.obsolete&&(0,P.jsx)(`p`,{className:`mt-3 text-sm text-destructive`,children:e.obsolete}),u.some(e=>e.links?.length)&&(0,P.jsx)(`dl`,{className:`mt-6 grid gap-4 rounded-lg border p-4 sm:grid-cols-2`,children:u.map(e=>e.links?.length?(0,P.jsxs)(`div`,{className:`space-y-2`,children:[(0,P.jsx)(`dt`,{className:`text-xs font-medium tracking-wide text-muted-foreground uppercase`,children:J(e.title)}),(0,P.jsx)(`dd`,{children:(0,P.jsx)($E,{links:e.links})})]},e.title):null)}),e.kind===`delegate`&&e.parameters?.some(e=>e.description)?(0,P.jsx)(`div`,{className:`mt-6`,children:(0,P.jsx)(rD,{parameters:e.parameters})}):null,e.kind===`delegate`&&e.returns&&(0,P.jsxs)(`div`,{className:`mt-6 space-y-1`,children:[(0,P.jsx)(`h4`,{className:`text-xs font-medium tracking-wide text-muted-foreground uppercase`,children:J(`reference.returns`)}),(0,P.jsx)(jE,{source:e.returns,variant:`compact`})]}),e.typeParameters?.length?(0,P.jsx)(`div`,{className:`mt-6`,children:(0,P.jsx)(rD,{title:J(`reference.typeParameters`),parameters:e.typeParameters})}):null,e.remarks&&(0,P.jsxs)(`section`,{className:`mt-8`,children:[(0,P.jsx)(`h2`,{className:`mb-2 text-lg font-semibold`,children:J(`reference.remarks`)}),(0,P.jsx)(jE,{source:e.remarks,variant:`compact`})]}),e.examples?.length?(0,P.jsxs)(`section`,{className:`mt-8`,children:[(0,P.jsx)(`h2`,{className:`mb-2 text-lg font-semibold`,children:J(`reference.examples`)}),e.examples.map((e,t)=>(0,P.jsx)(jE,{source:e,variant:`compact`},t))]}):null,l>0&&(0,P.jsx)(`div`,{className:`mt-10 flex items-center gap-2`,children:(0,P.jsxs)(`div`,{className:`relative w-full max-w-xs`,children:[(0,P.jsx)(na,{className:`pointer-events-none absolute top-2.5 left-2.5 size-4 text-muted-foreground`}),(0,P.jsx)(af,{value:n,onChange:e=>r(e.target.value),placeholder:J(`reference.filterMembers`),className:`h-9 pl-8`})]})}),i&&a.length===0&&(0,P.jsx)(`p`,{className:`mt-6 text-sm text-muted-foreground`,children:J(`reference.noMemberMatches`,{query:n})}),a.map(e=>(0,P.jsxs)(`section`,{id:`section-${e.id}`,className:`mt-10 scroll-mt-28`,children:[(0,P.jsx)(`h2`,{className:`border-b pb-2 text-2xl font-semibold tracking-tight`,children:J(e.title)}),e.id===`values`?(0,P.jsx)(mD,{members:e.groups.flatMap(e=>e.overloads)}):e.groups.map(e=>(0,P.jsx)(aD,{anchor:e.anchor,overloads:e.overloads,meta:t?.meta},e.anchor))]},e.id)),e.inherited?.length?(0,P.jsxs)(`section`,{id:`inherited`,className:`mt-12 scroll-mt-28 space-y-4`,children:[(0,P.jsx)(`h2`,{className:`border-b pb-2 text-2xl font-semibold tracking-tight`,children:J(`reference.inheritedMembers`)}),e.inherited.map(e=>(0,P.jsxs)(`div`,{className:`space-y-2`,children:[(0,P.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:J(`reference.inherited`,{type:e.from.text})}),(0,P.jsx)($E,{links:e.members})]},e.from.text))]}):null]})}function mD({members:e}){return(0,P.jsx)(`div`,{className:`mt-4 overflow-x-auto rounded-lg border`,children:(0,P.jsxs)(`table`,{className:`w-full text-sm`,children:[(0,P.jsx)(`thead`,{className:`bg-muted/50 text-left`,children:(0,P.jsxs)(`tr`,{children:[(0,P.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:J(`reference.name`)}),(0,P.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:J(`reference.valueColumn`)}),(0,P.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:J(`reference.description.column`)})]})}),(0,P.jsx)(`tbody`,{children:[...e].sort((e,t)=>Number(e.constantValue)-Number(t.constantValue)).map(e=>(0,P.jsxs)(`tr`,{id:e.id,className:`scroll-mt-28 border-t align-top`,children:[(0,P.jsx)(`td`,{className:`px-3 py-2 font-mono font-medium`,children:e.name}),(0,P.jsx)(`td`,{className:`px-3 py-2 font-mono text-muted-foreground`,children:e.constantValue}),(0,P.jsx)(`td`,{className:`px-3 py-2`,children:e.summary&&(0,P.jsx)(jE,{source:e.summary,variant:`compact`})})]},e.id))})]})})}var hD=Qr({loader:Km,component:Fh,notFoundComponent:Np}),gD=Xr({getParentRoute:()=>hD,path:`/`,component:UE}),_D=Xr({getParentRoute:()=>hD,path:`/pricing`,component:WE}),vD=Xr({getParentRoute:()=>hD,path:`/solutions`,component:KE}),yD=Xr({getParentRoute:()=>hD,path:`/game-hub`,component:qE}),bD=Xr({getParentRoute:()=>hD,path:`/sign-in`,component:()=>(0,P.jsx)(JE,{mode:`sign-in`})}),xD=Xr({getParentRoute:()=>hD,path:`/sign-up`,component:()=>(0,P.jsx)(JE,{mode:`sign-up`})}),SD=Xr({getParentRoute:()=>hD,id:`docs`,component:Ap}),CD=Xr({getParentRoute:()=>SD,path:`guides/$slug`,component:NE}),wD=Xr({getParentRoute:()=>SD,path:`api`,component:ZE}),TD=Xr({getParentRoute:()=>SD,path:`api/$typeId`,loader:({params:e})=>qm(e.typeId),component:fD}),ED=mi({routeTree:hD.addChildren([gD,_D,vD,yD,bD,xD,SD.addChildren([CD,wD,TD])]),basepath:`/radiant-ecs/`,defaultPreload:`intent`,defaultPreloadStaleTime:0,scrollRestoration:!0});(0,ya.createRoot)(document.getElementById(`root`)).render((0,P.jsx)(v.StrictMode,{children:(0,P.jsx)(_i,{router:ED})}));export{Tg as a,zh as c,wg as i,JS as n,xg as o,Eg as r,Gh as s,TE as t};