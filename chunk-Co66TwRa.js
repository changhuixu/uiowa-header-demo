import{$t as l,A as Mm,Bt as tE,C as I,E as Jv,Et as nu,M as OE,Pt as rl,Q as Yv,Qt as k,R as RE,W as TI,Xt as zE,Y as Wn$1,Zt as zf,bt as kL,h as $f,k as LL,l as wt$1,ot as ce$1,wt as ng}from"./main-KHCRADIP.js";function Ae(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function fa(e){if(Array.isArray(e))return e}function ua(e){if(Array.isArray(e))return Ae(e)}function ca(e,t){if(!(e instanceof t))throw new TypeError(`Cannot call a class as a function`)}function vn(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,`value`in a&&(a.writable=!0),Object.defineProperty(e,Bn(a.key),a)}}function da(e,t,n){return t&&vn(e.prototype,t),n&&vn(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function re(e,t){var n=typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(!n){if(Array.isArray(e)||(n=We(e))||t&&e&&typeof e.length==`number`){n&&(e=n);var a=0,i=function(){};return{s:i,n:function(){return a>=e.length?{done:!0}:{done:!1,value:e[a++]}},e:function(l){throw l},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var r,o=!0,s=!1;return{s:function(){n=n.call(e)},n:function(){var l=n.next();return o=l.done,l},e:function(l){s=!0,r=l},f:function(){try{o||n.return==null||n.return()}finally{if(s)throw r}}}}function g(e,t,n){return(t=Bn(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ma(e){if(typeof Symbol<`u`&&e[Symbol.iterator]!=null||e[`@@iterator`]!=null)return Array.from(e)}function ga(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(n!=null){var a,i,r,o,s=[],l=!0,u=!1;try{if(r=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;l=!1}else for(;!(l=(a=r.call(n)).done)&&(s.push(a.value),s.length!==t);l=!0);}catch(d){u=!0,i=d}finally{try{if(!l&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(u)throw i}}return s}}function pa(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function va(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function hn(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),n.push.apply(n,a)}return n}function f(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?hn(Object(n),!0).forEach(function(a){g(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):hn(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function ce(e,t){return fa(e)||ga(e,t)||We(e,t)||pa()}function F(e){return ua(e)||ma(e)||We(e)||va()}function ha(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t||`default`);if(typeof a!=`object`)return a;throw new TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function Bn(e){var t=ha(e,`string`);return typeof t==`symbol`?t:t+``}function le(e){"@babel/helpers - typeof";return le=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(t){return typeof t}:function(t){return t&&typeof Symbol==`function`&&t.constructor===Symbol&&t!==Symbol.prototype?`symbol`:typeof t},le(e)}function We(e,t){if(e){if(typeof e==`string`)return Ae(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Ae(e,t):void 0}}var bn=function(){};var He={};var Gn={};var Kn=null;var Jn={mark:bn,measure:bn};try{typeof window<`u`&&(He=window),typeof document<`u`&&(Gn=document),typeof MutationObserver<`u`&&(Kn=MutationObserver),typeof performance<`u`&&(Jn=performance)}catch{}var yn=(He.navigator||{}).userAgent;var xn=yn===void 0?``:yn;var j=He;var h=Gn;var Sn=Kn;var ne=Jn;j.document;var M=!!h.documentElement&&!!h.head&&typeof h.addEventListener==`function`&&typeof h.createElement==`function`;var Qn=~xn.indexOf(`MSIE`)||~xn.indexOf(`Trident/`);var te;var ya=/fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt|sldr|slpdr|pr|ms|vs)?[\-\ ]/;var xa=/Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Slab Duo|Slab Press Duo|Pixel|Mosaic|Vellum|Whiteboard)?.*/i;var Zn={classic:{fa:`solid`,fas:`solid`,"fa-solid":`solid`,far:`regular`,"fa-regular":`regular`,fal:`light`,"fa-light":`light`,fat:`thin`,"fa-thin":`thin`,fab:`brands`,"fa-brands":`brands`},duotone:{fa:`solid`,fad:`solid`,"fa-solid":`solid`,"fa-duotone":`solid`,fadr:`regular`,"fa-regular":`regular`,fadl:`light`,"fa-light":`light`,fadt:`thin`,"fa-thin":`thin`},sharp:{fa:`solid`,fass:`solid`,"fa-solid":`solid`,fasr:`regular`,"fa-regular":`regular`,fasl:`light`,"fa-light":`light`,fast:`thin`,"fa-thin":`thin`},"sharp-duotone":{fa:`solid`,fasds:`solid`,"fa-solid":`solid`,fasdr:`regular`,"fa-regular":`regular`,fasdl:`light`,"fa-light":`light`,fasdt:`thin`,"fa-thin":`thin`},slab:{"fa-regular":`regular`,faslr:`regular`},"slab-press":{"fa-regular":`regular`,faslpr:`regular`},"slab-duo":{"fa-regular":`regular`,fasldr:`regular`},"slab-press-duo":{"fa-regular":`regular`,faslpdr:`regular`},thumbprint:{"fa-light":`light`,fatl:`light`},vellum:{"fa-solid":`solid`,favs:`solid`},pixel:{"fa-regular":`regular`,fapr:`regular`},mosaic:{"fa-solid":`solid`,fams:`solid`},whiteboard:{"fa-semibold":`semibold`,fawsb:`semibold`},notdog:{"fa-solid":`solid`,fans:`solid`},"notdog-duo":{"fa-solid":`solid`,fands:`solid`},etch:{"fa-solid":`solid`,faes:`solid`},graphite:{"fa-thin":`thin`,fagt:`thin`},jelly:{"fa-regular":`regular`,fajr:`regular`},"jelly-fill":{"fa-regular":`regular`,fajfr:`regular`},"jelly-duo":{"fa-regular":`regular`,fajdr:`regular`},chisel:{"fa-regular":`regular`,facr:`regular`},utility:{"fa-semibold":`semibold`,fausb:`semibold`},"utility-duo":{"fa-semibold":`semibold`,faudsb:`semibold`},"utility-fill":{"fa-semibold":`semibold`,faufsb:`semibold`}};var Sa={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`};var et=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`,`fa-thumbprint`,`fa-whiteboard`,`fa-notdog`,`fa-notdog-duo`,`fa-chisel`,`fa-etch`,`fa-graphite`,`fa-jelly`,`fa-jelly-fill`,`fa-jelly-duo`,`fa-slab`,`fa-slab-press`,`fa-slab-press-duo`,`fa-slab-duo`,`fa-mosaic`,`fa-pixel`,`fa-vellum`,`fa-utility`,`fa-utility-duo`,`fa-utility-fill`];var S=`classic`;var J=`duotone`;var nt=`sharp`;var tt=`sharp-duotone`;var at=`chisel`;var it=`etch`;var rt=`graphite`;var ot=`jelly`;var st=`jelly-duo`;var lt=`jelly-fill`;var ft=`mosaic`;var ut=`notdog`;var ct=`notdog-duo`;var dt=`pixel`;var mt=`slab`;var gt=`slab-duo`;var pt=`slab-press`;var vt=`slab-press-duo`;var ht=`thumbprint`;var bt=`utility`;var yt=`utility-duo`;var xt=`utility-fill`;var St=`vellum`;var wt=`whiteboard`;var wa=`Classic`;var Ia=`Duotone`;var ka=`Sharp`;var Ca=`Sharp Duotone`;var Aa=`Chisel`;var za=`Etch`;var Fa=`Graphite`;var Pa=`Jelly`;var Na=`Jelly Duo`;var Oa=`Jelly Fill`;var Da=`Mosaic`;var Ma=`Notdog`;var Ea=`Notdog Duo`;var Ta=`Pixel`;var ja=`Slab`;var La=`Slab Duo`;var _a=`Slab Press`;var $a=`Slab Press Duo`;var Ra=`Thumbprint`;var Wa=`Utility`;var Ha=`Utility Duo`;var qa=`Utility Fill`;var Ua=`Vellum`;var Ya=`Whiteboard`;var It=[S,J,nt,tt,at,it,rt,ot,st,lt,ft,ut,ct,dt,mt,gt,pt,vt,ht,bt,yt,xt,St,wt];te={},g(g(g(g(g(g(g(g(g(g(te,S,wa),J,Ia),nt,ka),tt,Ca),at,Aa),it,za),rt,Fa),ot,Pa),st,Na),lt,Oa),g(g(g(g(g(g(g(g(g(g(te,ft,Da),ut,Ma),ct,Ea),dt,Ta),mt,ja),gt,La),pt,_a),vt,$a),ht,Ra),bt,Wa),g(g(g(g(te,yt,Ha),xt,qa),St,Ua),wt,Ya);var Xa={classic:{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},duotone:{900:`fad`,400:`fadr`,300:`fadl`,100:`fadt`},sharp:{900:`fass`,400:`fasr`,300:`fasl`,100:`fast`},"sharp-duotone":{900:`fasds`,400:`fasdr`,300:`fasdl`,100:`fasdt`},slab:{400:`faslr`},"slab-press":{400:`faslpr`},"slab-duo":{400:`fasldr`},"slab-press-duo":{400:`faslpdr`},vellum:{900:`favs`},mosaic:{900:`fams`},pixel:{400:`fapr`},whiteboard:{600:`fawsb`},thumbprint:{300:`fatl`},notdog:{900:`fans`},"notdog-duo":{900:`fands`},etch:{900:`faes`},graphite:{100:`fagt`},chisel:{400:`facr`},jelly:{400:`fajr`},"jelly-fill":{400:`fajfr`},"jelly-duo":{400:`fajdr`},utility:{600:`fausb`},"utility-duo":{600:`faudsb`},"utility-fill":{600:`faufsb`}};var Va={"Font Awesome 7 Free":{900:`fas`,400:`far`},"Font Awesome 7 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},"Font Awesome 7 Brands":{400:`fab`,normal:`fab`},"Font Awesome 7 Duotone":{900:`fad`,400:`fadr`,normal:`fadr`,300:`fadl`,100:`fadt`},"Font Awesome 7 Sharp":{900:`fass`,400:`fasr`,normal:`fasr`,300:`fasl`,100:`fast`},"Font Awesome 7 Sharp Duotone":{900:`fasds`,400:`fasdr`,normal:`fasdr`,300:`fasdl`,100:`fasdt`},"Font Awesome 7 Jelly":{400:`fajr`,normal:`fajr`},"Font Awesome 7 Jelly Fill":{400:`fajfr`,normal:`fajfr`},"Font Awesome 7 Jelly Duo":{400:`fajdr`,normal:`fajdr`},"Font Awesome 7 Slab":{400:`faslr`,normal:`faslr`},"Font Awesome 7 Slab Press":{400:`faslpr`,normal:`faslpr`},"Font Awesome 7 Slab Duo":{400:`fasldr`,normal:`fasldr`},"Font Awesome 7 Slab Press Duo":{400:`faslpdr`,normal:`faslpdr`},"Font Awesome 7 Pixel":{400:`fapr`,normal:`fapr`},"Font Awesome 7 Mosaic":{900:`fams`,normal:`fams`},"Font Awesome 7 Vellum":{900:`favs`,normal:`favs`},"Font Awesome 7 Thumbprint":{300:`fatl`,normal:`fatl`},"Font Awesome 7 Notdog":{900:`fans`,normal:`fans`},"Font Awesome 7 Notdog Duo":{900:`fands`,normal:`fands`},"Font Awesome 7 Etch":{900:`faes`,normal:`faes`},"Font Awesome 7 Graphite":{100:`fagt`,normal:`fagt`},"Font Awesome 7 Chisel":{400:`facr`,normal:`facr`},"Font Awesome 7 Whiteboard":{600:`fawsb`,normal:`fawsb`},"Font Awesome 7 Utility":{600:`fausb`,normal:`fausb`},"Font Awesome 7 Utility Duo":{600:`faudsb`,normal:`faudsb`},"Font Awesome 7 Utility Fill":{600:`faufsb`,normal:`faufsb`}};var Ba=/* @__PURE__ */ new Map([[`classic`,{defaultShortPrefixId:`fas`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`,`brands`],futureStyleIds:[],defaultFontWeight:900}],[`duotone`,{defaultShortPrefixId:`fad`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp`,{defaultShortPrefixId:`fass`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp-duotone`,{defaultShortPrefixId:`fasds`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`chisel`,{defaultShortPrefixId:`facr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`etch`,{defaultShortPrefixId:`faes`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`graphite`,{defaultShortPrefixId:`fagt`,defaultStyleId:`thin`,styleIds:[`thin`],futureStyleIds:[],defaultFontWeight:100}],[`jelly`,{defaultShortPrefixId:`fajr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`jelly-duo`,{defaultShortPrefixId:`fajdr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`jelly-fill`,{defaultShortPrefixId:`fajfr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`mosaic`,{defaultShortPrefixId:`fams`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`notdog`,{defaultShortPrefixId:`fans`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`notdog-duo`,{defaultShortPrefixId:`fands`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`pixel`,{defaultShortPrefixId:`fapr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab`,{defaultShortPrefixId:`faslr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-duo`,{defaultShortPrefixId:`fasldr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-press`,{defaultShortPrefixId:`faslpr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-press-duo`,{defaultShortPrefixId:`faslpdr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`thumbprint`,{defaultShortPrefixId:`fatl`,defaultStyleId:`light`,styleIds:[`light`],futureStyleIds:[],defaultFontWeight:300}],[`utility`,{defaultShortPrefixId:`fausb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`utility-duo`,{defaultShortPrefixId:`faudsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`utility-fill`,{defaultShortPrefixId:`faufsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`vellum`,{defaultShortPrefixId:`favs`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`whiteboard`,{defaultShortPrefixId:`fawsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}]]);var Ga={chisel:{regular:`facr`},classic:{brands:`fab`,light:`fal`,regular:`far`,solid:`fas`,thin:`fat`},duotone:{light:`fadl`,regular:`fadr`,solid:`fad`,thin:`fadt`},etch:{solid:`faes`},graphite:{thin:`fagt`},jelly:{regular:`fajr`},"jelly-duo":{regular:`fajdr`},"jelly-fill":{regular:`fajfr`},mosaic:{solid:`fams`},notdog:{solid:`fans`},"notdog-duo":{solid:`fands`},pixel:{regular:`fapr`},sharp:{light:`fasl`,regular:`fasr`,solid:`fass`,thin:`fast`},"sharp-duotone":{light:`fasdl`,regular:`fasdr`,solid:`fasds`,thin:`fasdt`},slab:{regular:`faslr`},"slab-duo":{regular:`fasldr`},"slab-press":{regular:`faslpr`},"slab-press-duo":{regular:`faslpdr`},thumbprint:{light:`fatl`},utility:{semibold:`fausb`},"utility-duo":{semibold:`faudsb`},"utility-fill":{semibold:`faufsb`},vellum:{solid:`favs`},whiteboard:{semibold:`fawsb`}};var kt=[`fak`,`fa-kit`,`fakd`,`fa-kit-duotone`];var wn={kit:{fak:`kit`,"fa-kit":`kit`},"kit-duotone":{fakd:`kit-duotone`,"fa-kit-duotone":`kit-duotone`}};var Ka=[`kit`];g(g({},`kit`,`Kit`),`kit-duotone`,`Kit Duotone`);var ni={kit:{"fa-kit":`fak`},"kit-duotone":{"fa-kit-duotone":`fakd`}};var ti={"Font Awesome Kit":{400:`fak`,normal:`fak`},"Font Awesome Kit Duotone":{400:`fakd`,normal:`fakd`}};var ai={kit:{fak:`fa-kit`},"kit-duotone":{fakd:`fa-kit-duotone`}};var In={kit:{kit:`fak`},"kit-duotone":{"kit-duotone":`fakd`}};var ae;var ie={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`};var ii=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`,`fa-thumbprint`,`fa-whiteboard`,`fa-notdog`,`fa-notdog-duo`,`fa-chisel`,`fa-etch`,`fa-graphite`,`fa-jelly`,`fa-jelly-fill`,`fa-jelly-duo`,`fa-slab`,`fa-slab-press`,`fa-slab-press-duo`,`fa-slab-duo`,`fa-mosaic`,`fa-pixel`,`fa-vellum`,`fa-utility`,`fa-utility-duo`,`fa-utility-fill`];ae={},g(g(g(g(g(g(g(g(g(g(ae,`classic`,`Classic`),`duotone`,`Duotone`),`sharp`,`Sharp`),`sharp-duotone`,`Sharp Duotone`),`chisel`,`Chisel`),`etch`,`Etch`),`graphite`,`Graphite`),`jelly`,`Jelly`),`jelly-duo`,`Jelly Duo`),`jelly-fill`,`Jelly Fill`),g(g(g(g(g(g(g(g(g(g(ae,`mosaic`,`Mosaic`),`notdog`,`Notdog`),`notdog-duo`,`Notdog Duo`),`pixel`,`Pixel`),`slab`,`Slab`),`slab-duo`,`Slab Duo`),`slab-press`,`Slab Press`),`slab-press-duo`,`Slab Press Duo`),`thumbprint`,`Thumbprint`),`utility`,`Utility`),g(g(g(g(ae,`utility-duo`,`Utility Duo`),`utility-fill`,`Utility Fill`),`vellum`,`Vellum`),`whiteboard`,`Whiteboard`);g(g({},`kit`,`Kit`),`kit-duotone`,`Kit Duotone`);var ar={classic:{"fa-brands":`fab`,"fa-duotone":`fad`,"fa-light":`fal`,"fa-regular":`far`,"fa-solid":`fas`,"fa-thin":`fat`},duotone:{"fa-regular":`fadr`,"fa-light":`fadl`,"fa-thin":`fadt`},sharp:{"fa-solid":`fass`,"fa-regular":`fasr`,"fa-light":`fasl`,"fa-thin":`fast`},"sharp-duotone":{"fa-solid":`fasds`,"fa-regular":`fasdr`,"fa-light":`fasdl`,"fa-thin":`fasdt`},slab:{"fa-regular":`faslr`},"slab-press":{"fa-regular":`faslpr`},"slab-duo":{"fa-regular":`fasldr`},"slab-press-duo":{"fa-regular":`faslpdr`},pixel:{"fa-regular":`fapr`},mosaic:{"fa-solid":`fams`},vellum:{"fa-solid":`favs`},whiteboard:{"fa-semibold":`fawsb`},thumbprint:{"fa-light":`fatl`},notdog:{"fa-solid":`fans`},"notdog-duo":{"fa-solid":`fands`},etch:{"fa-solid":`faes`},graphite:{"fa-thin":`fagt`},jelly:{"fa-regular":`fajr`},"jelly-fill":{"fa-regular":`fajfr`},"jelly-duo":{"fa-regular":`fajdr`},chisel:{"fa-regular":`facr`},utility:{"fa-semibold":`fausb`},"utility-duo":{"fa-semibold":`faudsb`},"utility-fill":{"fa-semibold":`faufsb`}};var ir={classic:[`fas`,`far`,`fal`,`fat`,`fad`],duotone:[`fadr`,`fadl`,`fadt`],sharp:[`fass`,`fasr`,`fasl`,`fast`],"sharp-duotone":[`fasds`,`fasdr`,`fasdl`,`fasdt`],slab:[`faslr`],"slab-press":[`faslpr`],"slab-duo":[`fasldr`],"slab-press-duo":[`faslpdr`],pixel:[`fapr`],mosaic:[`fams`],vellum:[`favs`],whiteboard:[`fawsb`],thumbprint:[`fatl`],notdog:[`fans`],"notdog-duo":[`fands`],etch:[`faes`],graphite:[`fagt`],jelly:[`fajr`],"jelly-fill":[`fajfr`],"jelly-duo":[`fajdr`],chisel:[`facr`],utility:[`fausb`],"utility-duo":[`faudsb`],"utility-fill":[`faufsb`]};var ze={classic:{fab:`fa-brands`,fad:`fa-duotone`,fal:`fa-light`,far:`fa-regular`,fas:`fa-solid`,fat:`fa-thin`},duotone:{fadr:`fa-regular`,fadl:`fa-light`,fadt:`fa-thin`},sharp:{fass:`fa-solid`,fasr:`fa-regular`,fasl:`fa-light`,fast:`fa-thin`},"sharp-duotone":{fasds:`fa-solid`,fasdr:`fa-regular`,fasdl:`fa-light`,fasdt:`fa-thin`},slab:{faslr:`fa-regular`},"slab-press":{faslpr:`fa-regular`},"slab-duo":{fasldr:`fa-regular`},"slab-press-duo":{faslpdr:`fa-regular`},pixel:{fapr:`fa-regular`},mosaic:{fams:`fa-solid`},vellum:{favs:`fa-solid`},whiteboard:{fawsb:`fa-semibold`},thumbprint:{fatl:`fa-light`},notdog:{fans:`fa-solid`},"notdog-duo":{fands:`fa-solid`},etch:{faes:`fa-solid`},graphite:{fagt:`fa-thin`},jelly:{fajr:`fa-regular`},"jelly-fill":{fajfr:`fa-regular`},"jelly-duo":{fajdr:`fa-regular`},chisel:{facr:`fa-regular`},utility:{fausb:`fa-semibold`},"utility-duo":{faudsb:`fa-semibold`},"utility-fill":{faufsb:`fa-semibold`}};var Ct=[`fa`,`fas`,`far`,`fal`,`fat`,`fad`,`fadr`,`fadl`,`fadt`,`fab`,`fass`,`fasr`,`fasl`,`fast`,`fasds`,`fasdr`,`fasdl`,`fasdt`,`faslr`,`faslpr`,`fasldr`,`faslpdr`,`fapr`,`fams`,`favs`,`fawsb`,`fatl`,`fans`,`fands`,`faes`,`fagt`,`fajr`,`fajfr`,`fajdr`,`facr`,`fausb`,`faudsb`,`faufsb`].concat(ii,[`fa-solid`,`fa-regular`,`fa-light`,`fa-thin`,`fa-duotone`,`fa-brands`,`fa-semibold`]);var or=[`solid`,`regular`,`light`,`thin`,`duotone`,`brands`,`semibold`];var At=[1,2,3,4,5,6,7,8,9,10];var sr=At.concat([11,12,13,14,15,16,17,18,19,20]);var fr=[].concat(F(Object.keys(ir)),or,[`aw`,`fw`,`pull-left`,`pull-right`],[`2xs`,`xs`,`sm`,`lg`,`xl`,`2xl`,`beat`,`beat-fade`,`border`,`bounce`,`buzz`,`canvas-square`,`canvas-roomy`,`fade`,`flip-360`,`flip-both`,`flip-horizontal`,`flip-vertical`,`flip`,`float`,`inverse`,`jello`,`layers`,`layers-bottom-left`,`layers-bottom-right`,`layers-counter`,`layers-text`,`layers-top-left`,`layers-top-right`,`li`,`pull-end`,`pull-start`,`pulse`,`rotate-180`,`rotate-270`,`rotate-90`,`rotate-by`,`shake`,`spin-pulse`,`spin-reverse`,`spin`,`spin-snap`,`spin-snap-4`,`spin-snap-8`,`stack-1x`,`stack-2x`,`stack`,`swing`,`ul`,`wag`,`width-auto`,`width-fixed`,ie.GROUP,ie.SWAP_OPACITY,ie.PRIMARY,ie.SECONDARY]).concat(At.map(function(e){return``.concat(e,`x`)})).concat(sr.map(function(e){return`w-`.concat(e)}));var ur={"Font Awesome 5 Free":{900:`fas`,400:`far`},"Font Awesome 5 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`},"Font Awesome 5 Brands":{400:`fab`,normal:`fab`},"Font Awesome 5 Duotone":{900:`fad`}};var O=`___FONT_AWESOME___`;var Fe=16;var zt=`fa`;var Ft=`svg-inline--fa`;var R=`data-fa-i2svg`;var Pe=`data-fa-pseudo-element`;var cr=`data-fa-pseudo-element-pending`;var qe=`data-prefix`;var Ue=`data-icon`;var kn=`fontawesome-i2svg`;var dr=`async`;var mr=[`HTML`,`HEAD`,`STYLE`,`SCRIPT`];var Pt=[`::before`,`::after`,`:before`,`:after`];var Nt=(function(){try{return!0}catch{return!1}})();function Q(e){return new Proxy(e,{get:function(n,a){return a in n?n[a]:n[S]}})}var Ot=f({},Zn);Ot[S]=f(f(f(f({},{"fa-duotone":`duotone`}),Zn[S]),wn.kit),wn[`kit-duotone`]);var gr=Q(Ot);var Ne=f({},Ga);Ne[S]=f(f(f(f({},{duotone:`fad`}),Ne[S]),In.kit),In[`kit-duotone`]);var Cn=Q(Ne);var Oe=f({},ze);Oe[S]=f(f({},Oe[S]),ai.kit);var Ye=Q(Oe);var De=f({},ar);De[S]=f(f({},De[S]),ni.kit);Q(De);var pr=ya;var Dt=`fa-layers-text`;var vr=xa;Q(f({},Xa));var br=[`class`,`data-prefix`,`data-icon`,`data-fa-transform`,`data-fa-mask`];var Se=Sa;var yr=[].concat(F(Ka),F(fr));var B=j.FontAwesomeConfig||{};function xr(e){var t=h.querySelector(`script[`+e+`]`);if(t)return t.getAttribute(e)}function Sr(e){return e===``?!0:e===`false`?!1:e===`true`?!0:e}h&&typeof h.querySelector==`function`&&(An=[[`data-family-prefix`,`familyPrefix`],[`data-css-prefix`,`cssPrefix`],[`data-family-default`,`familyDefault`],[`data-style-default`,`styleDefault`],[`data-replacement-class`,`replacementClass`],[`data-auto-replace-svg`,`autoReplaceSvg`],[`data-auto-add-css`,`autoAddCss`],[`data-search-pseudo-elements`,`searchPseudoElements`],[`data-search-pseudo-elements-warnings`,`searchPseudoElementsWarnings`],[`data-search-pseudo-elements-full-scan`,`searchPseudoElementsFullScan`],[`data-observe-mutations`,`observeMutations`],[`data-mutate-approach`,`mutateApproach`],[`data-keep-original-source`,`keepOriginalSource`],[`data-measure-performance`,`measurePerformance`],[`data-show-missing-icons`,`showMissingIcons`]],An.forEach(function(e){var t=ce(e,2),n=t[0],a=t[1],i=Sr(xr(n));i!=null&&(B[a]=i)}));var An;var Mt={styleDefault:`solid`,familyDefault:S,cssPrefix:zt,replacementClass:Ft,autoReplaceSvg:!0,autoAddCss:!0,searchPseudoElements:!1,searchPseudoElementsWarnings:!0,searchPseudoElementsFullScan:!1,observeMutations:!0,mutateApproach:`async`,keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};B.familyPrefix&&(B.cssPrefix=B.familyPrefix);var Y=f(f({},Mt),B);Y.autoReplaceSvg||(Y.observeMutations=!1);var m={};Object.keys(Mt).forEach(function(e){Object.defineProperty(m,e,{enumerable:!0,set:function(n){Y[e]=n,G.forEach(function(a){return a(m)})},get:function(){return Y[e]}})});Object.defineProperty(m,"familyPrefix",{enumerable:!0,set:function(t){Y.cssPrefix=t,G.forEach(function(n){return n(m)})},get:function(){return Y.cssPrefix}});j.FontAwesomeConfig=m;var G=[];function wr(e){return G.push(e),function(){G.splice(G.indexOf(e),1)}}var T=Fe;var P={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function Ir(e){if(!(!e||!M)){var t=h.createElement(`style`);t.setAttribute(`type`,`text/css`),t.innerHTML=e;for(var n=h.head.childNodes,a=null,i=n.length-1;i>-1;i--){var r=n[i],o=(r.tagName||``).toUpperCase();[`STYLE`,`LINK`].indexOf(o)>-1&&(a=r)}return h.head.insertBefore(t,a),e}}var kr=`0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`;function zn(){for(var e=12,t=``;e-->0;)t+=kr[Math.random()*62|0];return t}function X(e){for(var t=[],n=(e||[]).length>>>0;n--;)t[n]=e[n];return t}function Xe(e){return e.classList?X(e.classList):(e.getAttribute(`class`)||``).split(` `).filter(function(t){return t})}function Et(e){return``.concat(e).replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Cr(e){return Object.keys(e||{}).reduce(function(t,n){return t+``.concat(n,`="`).concat(Et(e[n]),`" `)},``).trim()}function de(e){return Object.keys(e||{}).reduce(function(t,n){return t+``.concat(n,`: `).concat(e[n].trim(),`;`)},``)}function Ve(e){return e.size!==P.size||e.x!==P.x||e.y!==P.y||e.rotate!==P.rotate||e.flipX||e.flipY}function Ar(e){var t=e.transform,n=e.containerWidth,a=e.iconWidth,i={transform:`translate(`.concat(n/2,` 256)`)},r=`translate(`.concat(t.x*32,`, `).concat(t.y*32,`) `),o=`scale(`.concat(t.size/16*(t.flipX?-1:1),`, `).concat(t.size/16*(t.flipY?-1:1),`) `),s=`rotate(`.concat(t.rotate,` 0 0)`);return{outer:i,inner:{transform:``.concat(r,` `).concat(o,` `).concat(s)},path:{transform:`translate(`.concat(a/2*-1,` -256)`)}}}function zr(e){var t=e.transform,n=e.width,a=n===void 0?Fe:n,i=e.height,r=i===void 0?Fe:i,o=e.startCentered,s=o===void 0?!1:o,l=``;return s&&Qn?l+=`translate(`.concat(t.x/T-a/2,`em, `).concat(t.y/T-r/2,`em) `):s?l+=`translate(calc(-50% + `.concat(t.x/T,`em), calc(-50% + `).concat(t.y/T,`em)) `):l+=`translate(`.concat(t.x/T,`em, `).concat(t.y/T,`em) `),l+=`scale(`.concat(t.size/T*(t.flipX?-1:1),`, `).concat(t.size/T*(t.flipY?-1:1),`) `),l+=`rotate(`.concat(t.rotate,`deg) `),l}var Fr=`:root, :host {
  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';
  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';
  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';
  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';
  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';
  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';
  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';
  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';
  --fa-font-slab-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Duo';
  --fa-font-slab-press-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Press Duo';
  --fa-font-pixel-regular: normal 400 1em/1 'Font Awesome 7 Pixel';
  --fa-font-mosaic-solid: normal 900 1em/1 'Font Awesome 7 Mosaic';
  --fa-font-vellum-solid: normal 900 1em/1 'Font Awesome 7 Vellum';
  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';
  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';
  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';
  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';
  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';
  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';
  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';
  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';
  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';
  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';
  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';
  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';
  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';
}

.svg-inline--fa {
  box-sizing: content-box;
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285714em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left,
.svg-inline--fa .fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-pull-right,
.svg-inline--fa .fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.fa-layers .svg-inline--fa {
  inset: 0;
  margin: auto;
  position: absolute;
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xs {
  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-sm {
  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-lg {
  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xl {
  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-2xl {
  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-width-auto {
  --fa-width: auto;
}

.fa-fw,
.fa-width-fixed {
  --fa-width: 1.25em;
}

.fa-canvas-square {
  padding-block: 0.125em;
  margin-block-end: -0.125em;
}

.fa-canvas-roomy {
  padding-block: 0.25em;
  padding-inline: 0.125em;
  margin-block-end: -0.25em;
  box-sizing: content-box;
}

.fa-ul {
  list-style-type: none;
  margin-inline-start: var(--fa-li-margin, 2.5em);
  padding-inline-start: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

/* Heads Up: Bordered Icons will not be supported in the future!
  - This feature will be deprecated in the next major release of Font Awesome (v8)!
  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.
*/
/* Notes:
* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)
* --@{v.$css-prefix}-border-padding =
  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)
  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)
*/
.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.0625em);
  box-sizing: var(--fa-border-box-sizing, content-box);
  padding: var(--fa-border-padding, 0.1875em 0.25em);
}

.fa-pull-left,
.fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right,
.fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.5s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip-360 {
  animation-name: fa-flip-360;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.75s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

.fa-spin-snap {
  animation-name: fa-spin-snap;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-4 {
  animation-name: fa-spin-snap-4;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2.4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-8 {
  animation-name: fa-spin-snap-8;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-buzz {
  animation-name: fa-buzz;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.6s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-wag {
  animation-name: fa-wag;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: bottom center;
}

.fa-float {
  animation-name: fa-float;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
  will-change: transform;
}

.fa-swing {
  animation-name: fa-swing;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: top center;
}

.fa-jello {
  animation-name: fa-jello;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
  .fa-bounce,
  .fa-fade,
  .fa-beat-fade,
  .fa-flip,
  .fa-flip-360,
  .fa-pulse,
  .fa-shake,
  .fa-spin,
  .fa-spin-pulse,
  .fa-buzz,
  .fa-float,
  .fa-jello,
  .fa-spin-snap,
  .fa-spin-snap-4,
  .fa-spin-snap-8,
  .fa-swing,
  .fa-wag {
    animation: none !important;
    transition: none !important;
  }
}
@keyframes fa-beat {
  0% {
    transform: scale(1);
  }
  25% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  45% {
    transform: scale(calc(1.22 * var(--fa-beat-scale, 1.22)));
  }
  65% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  90% {
    transform: scale(1);
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
    animation-timing-function: var(--fa-animation-timing);
  }
  14% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.06), var(--fa-bounce-start-scale-y, 0.94)) translateY(var(--fa-bounce-anticipation, 3px));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  32% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.94), var(--fa-bounce-jump-scale-y, 1.12)) translateY(calc(-1 * var(--fa-bounce-height, 0.5em)));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  52% {
    transform: scale(1, 1) translateY(calc(-1 * var(--fa-bounce-height, 0.5em) * 1.1));
    animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
  }
  70% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.06), var(--fa-bounce-land-scale-y, 0.92)) translateY(0);
    animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
  }
  85% {
    transform: scale(0.98, 1.04) translateY(calc(-2px * var(--fa-bounce-rebound, 1)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  0% {
    opacity: 1;
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  40% {
    opacity: var(--fa-fade-opacity, 0.4);
    transform: scale(0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes fa-beat-fade {
  0% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  25% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  45% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  65% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
}
@keyframes fa-flip {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  35% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: linear;
  }
  65% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.5));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  92% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-flip-360 {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  50% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  80% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(35deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  20% {
    transform: rotate(-22deg) translateX(-1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  35% {
    transform: rotate(15deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  50% {
    transform: rotate(-9deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  65% {
    transform: rotate(5deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  78% {
    transform: rotate(-3deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  90% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  12% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  16.67% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  28.67% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  33.33% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  45.33% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  62% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  66.67% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  78.67% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  83.33% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  95.33% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-4 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  15% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  40% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  65% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  90% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-8 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  9% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  12.5% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  21.5% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  34% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  37.5% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  46.5% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  59% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  62.5% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  71.5% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  84% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  87.5% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  96.5% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-buzz {
  0% {
    transform: translateX(0) rotate(0deg);
    animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
  }
  5% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.5deg);
  }
  10% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.5deg);
  }
  15% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.3deg);
  }
  20% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.3deg);
  }
  25% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.7)) rotate(0.2deg);
  }
  30% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
  }
  35% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.4)) rotate(0.1deg);
  }
  40% {
    transform: translateX(0) rotate(0deg);
  }
  100% {
    transform: translateX(0) rotate(0deg);
  }
}
@keyframes fa-wag {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  12% {
    transform: rotate(var(--fa-wag-angle, 12deg));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  24% {
    transform: rotate(2deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  36% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.85));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  48% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  58% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.6));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-float {
  0% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  15% {
    transform: translateY(calc(-0.4 * var(--fa-float-height, 6px))) translateX(var(--fa-float-drift, 1px)) rotate(var(--fa-float-tilt, 1deg)) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  35% {
    transform: translateY(calc(-1 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-stretch-x, 0.98), var(--fa-float-stretch-y, 1.03));
    animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
  }
  50% {
    transform: translateY(calc(-0.92 * var(--fa-float-height, 6px))) translateX(calc(-0.5 * var(--fa-float-drift, 1px))) rotate(calc(-0.5 * var(--fa-float-tilt, 1deg))) scale(0.995, 1.01);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  70% {
    transform: translateY(calc(-0.3 * var(--fa-float-height, 6px))) translateX(calc(-1 * var(--fa-float-drift, 1px))) rotate(calc(-1 * var(--fa-float-tilt, 1deg))) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  90% {
    transform: translateY(calc(0.05 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
  }
}
@keyframes fa-swing {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(var(--fa-swing-angle, 22deg));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  18% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.85));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  28% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.65));
    animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
  }
  38% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.45));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  56% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.1));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  64% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-jello {
  0% {
    transform: scale(1, 1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  12% {
    transform: scale(var(--fa-jello-scale-x, 1.15), calc(2 - var(--fa-jello-scale-x, 1.15)));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  24% {
    transform: scale(calc(2 - var(--fa-jello-scale-y, 1.12)), var(--fa-jello-scale-y, 1.12));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  36% {
    transform: scale(calc(1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5), calc(2 - (1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5)));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: scale(calc(2 - (1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3)), calc(1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  58% {
    transform: scale(1.02, 0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: scale(1, 1);
  }
  100% {
    transform: scale(1, 1);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}

.svg-inline--fa.fa-inverse {
  fill: var(--fa-inverse, #fff);
}

.fa-stack {
  display: inline-block;
  height: 2em;
  line-height: 2em;
  position: relative;
  vertical-align: middle;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.svg-inline--fa.fa-stack-1x {
  --fa-width: 1.25em;
  height: 1em;
  width: var(--fa-width);
}
.svg-inline--fa.fa-stack-2x {
  --fa-width: 2.5em;
  height: 2em;
  width: var(--fa-width);
}

.fa-stack-1x,
.fa-stack-2x {
  inset: 0;
  margin: auto;
  position: absolute;
  z-index: var(--fa-stack-z-index, auto);
}`;function Tt(){var e=zt,t=Ft,n=m.cssPrefix,a=m.replacementClass,i=Fr;if(n!==e||a!==t){var r=new RegExp(`\\.`.concat(e,`\\-`),`g`),o=new RegExp(`\\--`.concat(e,`\\-`),`g`),s=new RegExp(`\\.`.concat(t),`g`);i=i.replace(r,`.`.concat(n,`-`)).replace(o,`--`.concat(n,`-`)).replace(s,`.`.concat(a))}return i}var Fn=!1;function we(){m.autoAddCss&&!Fn&&(Ir(Tt()),Fn=!0)}var Pr={mixout:function(){return{dom:{css:Tt,insertCss:we}}},hooks:function(){return{beforeDOMElementCreation:function(){we()},beforeI2svg:function(){we()}}}};var D=j||{};D[O]||(D[O]={});D[O].styles||(D[O].styles={});D[O].hooks||(D[O].hooks={});D[O].shims||(D[O].shims=[]);var z=D[O];var jt=[];var Lt=function(){h.removeEventListener(`DOMContentLoaded`,Lt),fe=1,jt.map(function(t){return t()})};var fe=!1;M&&(fe=(h.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(h.readyState),fe||h.addEventListener(`DOMContentLoaded`,Lt));function Nr(e){M&&(fe?setTimeout(e,0):jt.push(e))}function Z(e){var t=e.tag,n=e.attributes,a=n===void 0?{}:n,i=e.children,r=i===void 0?[]:i;return typeof e==`string`?Et(e):`<`.concat(t,` `).concat(Cr(a),`>`).concat(r.map(Z).join(``),`</`).concat(t,`>`)}function Pn(e,t,n){if(e&&e[t]&&e[t][n])return{prefix:t,iconName:n,icon:e[t][n]}}var Or=function(t,n){return function(a,i,r,o){return t.call(n,a,i,r,o)}};var Ie=function(t,n,a,i){var r=Object.keys(t),o=r.length,s=i!==void 0?Or(n,i):n,l,u,d;for(a===void 0?(l=1,d=t[r[0]]):(l=0,d=a);l<o;l++)u=r[l],d=s(d,t[u],u,t);return d};function _t(e){return F(e).length!==1?null:e.codePointAt(0).toString(16)}function Nn(e){return Object.keys(e).reduce(function(t,n){var a=e[n];return!!a.icon?t[a.iconName]=a.icon:t[n]=a,t},{})}function Me(e,t){var a=(arguments.length>2&&arguments[2]!==void 0?arguments[2]:{}).skipHooks,i=a===void 0?!1:a,r=Nn(t);typeof z.hooks.addPack==`function`&&!i?z.hooks.addPack(e,Nn(t)):z.styles[e]=f(f({},z.styles[e]||{}),r),e===`fas`&&Me(`fa`,t)}var K=z.styles;var Dr=z.shims;var $t=Object.keys(Ye);var Mr=$t.reduce(function(e,t){return e[t]=Object.keys(Ye[t]),e},{});var Be=null;var Rt={};var Wt={};var Ht={};var qt={};var Ut={};function Er(e){return~yr.indexOf(e)}function Tr(e,t){var n=t.split(`-`),a=n[0],i=n.slice(1).join(`-`);return a===e&&i!==``&&!Er(i)?i:null}var Yt=function(){var t=function(r){return Ie(K,function(o,s,l){return o[l]=Ie(s,r,{}),o},{})};Rt=t(function(i,r,o){if(r[3]&&(i[r[3]]=o),r[2])r[2].filter(function(l){return typeof l==`number`}).forEach(function(l){i[l.toString(16)]=o});return i}),Wt=t(function(i,r,o){if(i[o]=o,r[2])r[2].filter(function(l){return typeof l==`string`}).forEach(function(l){i[l]=o});return i}),Ut=t(function(i,r,o){var s=r[2];return i[o]=o,s.forEach(function(l){i[l]=o}),i});var n=`far`in K||m.autoFetchSvg,a=Ie(Dr,function(i,r){var o=r[0],s=r[1],l=r[2];return s===`far`&&!n&&(s=`fas`),typeof o==`string`&&(i.names[o]={prefix:s,iconName:l}),typeof o==`number`&&(i.unicodes[o.toString(16)]={prefix:s,iconName:l}),i},{names:{},unicodes:{}});Ht=a.names,qt=a.unicodes,Be=me(m.styleDefault,{family:m.familyDefault})};wr(function(e){Be=me(e.styleDefault,{family:m.familyDefault})});Yt();function Ge(e,t){return(Rt[e]||{})[t]}function jr(e,t){return(Wt[e]||{})[t]}function $(e,t){return(Ut[e]||{})[t]}function Xt(e){return Ht[e]||{prefix:null,iconName:null}}function Lr(e){var t=qt[e],n=Ge(`fas`,e);return t||(n?{prefix:`fas`,iconName:n}:null)||{prefix:null,iconName:null}}function L(){return Be}var Vt=function(){return{prefix:null,iconName:null,rest:[]}};function _r(e){var t=S,n=$t.reduce(function(a,i){return a[i]=``.concat(m.cssPrefix,`-`).concat(i),a},{});return It.forEach(function(a){(e.includes(n[a])||e.some(function(i){return Mr[a].includes(i)}))&&(t=a)}),t}function me(e){var n=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).family,a=n===void 0?S:n,i=gr[a][e];if(a===J&&!e)return`fad`;var r=Cn[a][e]||Cn[a][i],o=e in z.styles?e:null;return r||o||null}function $r(e){var t=[],n=null;return e.forEach(function(a){var i=Tr(m.cssPrefix,a);i?n=i:a&&t.push(a)}),{iconName:n,rest:t}}function On(e){return e.sort().filter(function(t,n,a){return a.indexOf(t)===n})}var Dn=Ct.concat(kt);function ge(e){var n=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).skipLookups,a=n===void 0?!1:n,i=null,r=On(e.filter(function(p){return Dn.includes(p)})),o=On(e.filter(function(p){return!Dn.includes(p)})),u=ce(r.filter(function(p){return i=p,!et.includes(p)}),1)[0],d=u===void 0?null:u,c=_r(r),v=f(f({},$r(o)),{},{prefix:me(d,{family:c})});return f(f(f({},v),qr({values:e,family:c,styles:K,config:m,canonical:v,givenPrefix:i})),Rr(a,i,v))}function Rr(e,t,n){var a=n.prefix,i=n.iconName;if(e||!a||!i)return{prefix:a,iconName:i};var r=t===`fa`?Xt(i):{},o=$(a,i);return i=r.iconName||o||i,a=r.prefix||a,a===`far`&&!K.far&&K.fas&&!m.autoFetchSvg&&(a=`fas`),{prefix:a,iconName:i}}var Wr=It.filter(function(e){return e!==S||e!==J});var Hr=Object.keys(ze).filter(function(e){return e!==S}).map(function(e){return Object.keys(ze[e])}).flat();function qr(e){var t=e.values,n=e.family,a=e.canonical,i=e.givenPrefix,r=i===void 0?``:i,o=e.styles,s=o===void 0?{}:o,l=e.config,u=l===void 0?{}:l,d=n===J,c=t.includes(`fa-duotone`)||t.includes(`fad`),v=u.familyDefault===`duotone`,p=a.prefix===`fad`||a.prefix===`fa-duotone`;if(!d&&(c||v||p)&&(a.prefix=`fad`),(t.includes(`fa-brands`)||t.includes(`fab`))&&(a.prefix=`fab`),!a.prefix&&Wr.includes(n)){if(Object.keys(s).find(function(w){return Hr.includes(w)})||u.autoFetchSvg)a.prefix=Ba.get(n).defaultShortPrefixId,a.iconName=$(a.prefix,a.iconName)||a.iconName}return(a.prefix===`fa`||r===`fa`)&&(a.prefix=L()||`fas`),a}var Ur=(function(){function e(){ca(this,e),this.definitions={}}return da(e,[{key:`add`,value:function(){for(var n=this,a=arguments.length,i=new Array(a),r=0;r<a;r++)i[r]=arguments[r];var o=i.reduce(this._pullDefinitions,{});Object.keys(o).forEach(function(s){n.definitions[s]=f(f({},n.definitions[s]||{}),o[s]),Me(s,o[s]);var l=Ye[S][s];l&&Me(l,o[s]),Yt()})}},{key:`reset`,value:function(){this.definitions={}}},{key:`_pullDefinitions`,value:function(n,a){var i=a.prefix&&a.iconName&&a.icon?{0:a}:a;return Object.keys(i).map(function(r){var o=i[r],s=o.prefix,l=o.iconName,u=o.icon,d=u[2];n[s]||(n[s]={}),d.length>0&&d.forEach(function(c){typeof c==`string`&&(n[s][c]=u)}),n[s][l]=u}),n}}])})();var Mn=[];var q={};var U={};var Yr=Object.keys(U);function Xr(e,t){var n=t.mixoutsTo;return Mn=e,q={},Object.keys(U).forEach(function(a){Yr.indexOf(a)===-1&&delete U[a]}),Mn.forEach(function(a){var i=a.mixout?a.mixout():{};if(Object.keys(i).forEach(function(o){typeof i[o]==`function`&&(n[o]=i[o]),le(i[o])===`object`&&Object.keys(i[o]).forEach(function(s){n[o]||(n[o]={}),n[o][s]=i[o][s]})}),a.hooks){var r=a.hooks();Object.keys(r).forEach(function(o){q[o]||(q[o]=[]),q[o].push(r[o])})}a.provides&&a.provides(U)}),n}function Ee(e,t){for(var n=arguments.length,a=new Array(n>2?n-2:0),i=2;i<n;i++)a[i-2]=arguments[i];return(q[e]||[]).forEach(function(o){t=o.apply(null,[t].concat(a))}),t}function W(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),a=1;a<t;a++)n[a-1]=arguments[a];(q[e]||[]).forEach(function(r){r.apply(null,n)})}function _(){var e=arguments[0],t=Array.prototype.slice.call(arguments,1);return U[e]?U[e].apply(null,t):void 0}function Te(e){e.prefix===`fa`&&(e.prefix=`fas`);var t=e.iconName,n=e.prefix||L();if(t)return t=$(n,t)||t,Pn(Bt.definitions,n,t)||Pn(z.styles,n,t)}var Bt=new Ur;var Vr=function(){m.autoReplaceSvg=!1,m.observeMutations=!1,W(`noAuto`)};var C={noAuto:Vr,config:m,dom:{i2svg:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return M?(W(`beforeI2svg`,t),_(`pseudoElements2svg`,t),_(`i2svg`,t)):Promise.reject(/* @__PURE__ */ new Error(`Operation requires a DOM of some kind.`))},watch:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=t.autoReplaceSvgRoot;m.autoReplaceSvg===!1&&(m.autoReplaceSvg=!0),m.observeMutations=!0,Nr(function(){Kr({autoReplaceSvgRoot:n}),W(`watch`,t)})}},parse:{icon:function(t){if(t===null)return null;if(le(t)===`object`&&t.prefix&&t.iconName)return{prefix:t.prefix,iconName:$(t.prefix,t.iconName)||t.iconName};if(Array.isArray(t)&&t.length===2){var n=t[1].indexOf(`fa-`)===0?t[1].slice(3):t[1],a=me(t[0]);return{prefix:a,iconName:$(a,n)||n}}if(typeof t==`string`&&(t.indexOf(``.concat(m.cssPrefix,`-`))>-1||t.match(pr))){var i=ge(t.split(` `),{skipLookups:!0});return{prefix:i.prefix||L(),iconName:$(i.prefix,i.iconName)||i.iconName}}if(typeof t==`string`){var r=L();return{prefix:r,iconName:$(r,t)||t}}}},library:Bt,findIconDefinition:Te,toHtml:Z};var Kr=function(){var n=(arguments.length>0&&arguments[0]!==void 0?arguments[0]:{}).autoReplaceSvgRoot,a=n===void 0?h:n;(Object.keys(z.styles).length>0||m.autoFetchSvg)&&M&&m.autoReplaceSvg&&C.dom.i2svg({node:a})};function pe(e,t){return Object.defineProperty(e,"abstract",{get:t}),Object.defineProperty(e,"html",{get:function(){return e.abstract.map(function(a){return Z(a)})}}),Object.defineProperty(e,"node",{get:function(){if(M){var a=h.createElement(`div`);return a.innerHTML=e.html,a.children}}}),e}function Jr(e){var t=e.children,n=e.main,a=e.mask,i=e.attributes,r=e.styles,o=e.transform;if(Ve(o)&&n.found&&!a.found){var u={x:n.width/n.height/2,y:.5};i.style=de(f(f({},r),{},{"transform-origin":``.concat(u.x+o.x/16,`em `).concat(u.y+o.y/16,`em`)}))}return[{tag:`svg`,attributes:i,children:t}]}function Qr(e){var t=e.prefix,n=e.iconName,a=e.children,i=e.attributes,r=e.symbol,o=r===!0?``.concat(t,`-`).concat(m.cssPrefix,`-`).concat(n):r;return[{tag:`svg`,attributes:{style:`display: none;`},children:[{tag:`symbol`,attributes:f(f({},i),{},{id:o}),children:a}]}]}function Zr(e){return[`aria-label`,`aria-labelledby`,`title`,`role`].some(function(n){return n in e})}function Ke(e){var t=e.icons,n=t.main,a=t.mask,i=e.prefix,r=e.iconName,o=e.transform,s=e.symbol,l=e.maskId,u=e.extra,d=e.watchable,c=d===void 0?!1:d,v=a.found?a:n,p=v.width,y=v.height,b=[m.replacementClass,r?``.concat(m.cssPrefix,`-`).concat(r):``].filter(function(N){return u.classes.indexOf(N)===-1}).filter(function(N){return N!==``||!!N}).concat(u.classes).join(` `),w={children:[],attributes:f(f({},u.attributes),{},{"data-prefix":i,"data-icon":r,class:b,role:u.attributes.role||`img`,viewBox:`0 0 `.concat(p,` `).concat(y)})};!Zr(u.attributes)&&!u.attributes[`aria-hidden`]&&(w.attributes[`aria-hidden`]=`true`),c&&(w.attributes[R]=``);var x=f(f({},w),{},{prefix:i,iconName:r,main:n,mask:a,maskId:l,transform:o,symbol:s,styles:f({},u.styles)}),k=a.found&&n.found?_(`generateAbstractMask`,x)||{children:[],attributes:{}}:_(`generateAbstractIcon`,x)||{children:[],attributes:{}},A=k.children,H=k.attributes;return x.children=A,x.attributes=H,s?Qr(x):Jr(x)}function En(e){var t=e.content,n=e.width,a=e.height,i=e.transform,r=e.extra,o=e.watchable,s=o===void 0?!1:o,l=f(f({},r.attributes),{},{class:r.classes.join(` `)});s&&(l[R]=``);var u=f({},r.styles);Ve(i)&&(u.transform=zr({transform:i,startCentered:!0,width:n,height:a}),u[`-webkit-transform`]=u.transform);var d=de(u);d.length>0&&(l.style=d);var c=[];return c.push({tag:`span`,attributes:l,children:[t]}),c}function eo(e){var t=e.content,n=e.extra,a=f(f({},n.attributes),{},{class:n.classes.join(` `)}),i=de(n.styles);i.length>0&&(a.style=i);var r=[];return r.push({tag:`span`,attributes:a,children:[t]}),r}var ke=z.styles;function je(e){var t=e[0],n=e[1],r=ce(e.slice(4),1)[0],o=null;return Array.isArray(r)?o={tag:`g`,attributes:{class:``.concat(m.cssPrefix,`-`).concat(Se.GROUP)},children:[{tag:`path`,attributes:{class:``.concat(m.cssPrefix,`-`).concat(Se.SECONDARY),fill:`currentColor`,d:r[0]}},{tag:`path`,attributes:{class:``.concat(m.cssPrefix,`-`).concat(Se.PRIMARY),fill:`currentColor`,d:r[1]}}]}:o={tag:`path`,attributes:{fill:`currentColor`,d:r}},{found:!0,width:t,height:n,icon:o}}var no={found:!1,width:512,height:512};function to(e,t){!Nt&&!m.showMissingIcons&&e&&console.error(`Icon with name "`.concat(e,`" and prefix "`).concat(t,`" is missing.`))}function Le(e,t){var n=t;return t===`fa`&&m.styleDefault!==null&&(t=L()),new Promise(function(a,i){if(n===`fa`){var r=Xt(e)||{};e=r.iconName||e,t=r.prefix||t}if(e&&t&&ke[t]&&ke[t][e]){var o=ke[t][e];return a(je(o))}to(e,t),a(f(f({},no),{},{icon:m.showMissingIcons&&e?_(`missingIconAbstract`)||{}:{}}))})}var Tn=function(){};var _e=m.measurePerformance&&ne&&ne.mark&&ne.measure?ne:{mark:Tn,measure:Tn};var V=`FA "7.3.1"`;var ao=function(t){return _e.mark(``.concat(V,` `).concat(t,` begins`)),function(){return Gt(t)}};var Gt=function(t){_e.mark(``.concat(V,` `).concat(t,` ends`)),_e.measure(``.concat(V,` `).concat(t),``.concat(V,` `).concat(t,` begins`),``.concat(V,` `).concat(t,` ends`))};var Je={begin:ao,end:Gt};var oe=function(){};function jn(e){return typeof(e.getAttribute?e.getAttribute(R):null)==`string`}function io(e){var t=e.getAttribute?e.getAttribute(qe):null,n=e.getAttribute?e.getAttribute(Ue):null;return t&&n}function ro(e){return e&&e.classList&&e.classList.contains&&e.classList.contains(m.replacementClass)}function oo(){if(m.autoReplaceSvg===!0)return se.replace;return se[m.autoReplaceSvg]||se.replace}function so(e){return h.createElementNS(`http://www.w3.org/2000/svg`,e)}function lo(e){return h.createElement(e)}function Kt(e){var n=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).ceFn,a=n===void 0?e.tag===`svg`?so:lo:n;if(typeof e==`string`)return h.createTextNode(e);var i=a(e.tag);Object.keys(e.attributes||[]).forEach(function(o){i.setAttribute(o,e.attributes[o])});return(e.children||[]).forEach(function(o){i.appendChild(Kt(o,{ceFn:a}))}),i}function fo(e){var t=` `.concat(e.outerHTML,` `);return t=``.concat(t,`Font Awesome fontawesome.com `),t}var se={replace:function(t){var n=t[0];if(n.parentNode)if(t[1].forEach(function(i){n.parentNode.insertBefore(Kt(i),n)}),n.getAttribute(R)===null&&m.keepOriginalSource){var a=h.createComment(fo(n));n.parentNode.replaceChild(a,n)}else n.remove()},nest:function(t){var n=t[0],a=t[1];if(~Xe(n).indexOf(m.replacementClass))return se.replace(t);var i=new RegExp(``.concat(m.cssPrefix,`-.*`));if(delete a[0].attributes.id,a[0].attributes.class){var r=a[0].attributes.class.split(` `).reduce(function(s,l){return l===m.replacementClass||l.match(i)?s.toSvg.push(l):s.toNode.push(l),s},{toNode:[],toSvg:[]});a[0].attributes.class=r.toSvg.join(` `),r.toNode.length===0?n.removeAttribute(`class`):n.setAttribute(`class`,r.toNode.join(` `))}var o=a.map(function(s){return Z(s)}).join(`
`);n.setAttribute(R,``),n.innerHTML=o}};function Ln(e){e()}function Jt(e,t){var n=typeof t==`function`?t:oe;if(e.length===0)n();else{var a=Ln;m.mutateApproach===dr&&(a=j.requestAnimationFrame||Ln),a(function(){var i=oo(),r=Je.begin(`mutate`);e.map(i),r(),n()})}}var Qe=!1;function Qt(){Qe=!0}function $e(){Qe=!1}var ue=null;function _n(e){if(Sn&&m.observeMutations){var t=e.treeCallback,n=t===void 0?oe:t,a=e.nodeCallback,i=a===void 0?oe:a,r=e.pseudoElementsCallback,o=r===void 0?oe:r,s=e.observeMutationsRoot,l=s===void 0?h:s;ue=new Sn(function(u){if(!Qe){var d=L();X(u).forEach(function(c){if(c.type===`childList`&&c.addedNodes.length>0&&!jn(c.addedNodes[0])&&(m.searchPseudoElements&&o(c.target),n(c.target)),c.type===`attributes`&&c.target.parentNode&&m.searchPseudoElements&&o([c.target],!0),c.type===`attributes`&&jn(c.target)&&~br.indexOf(c.attributeName))if(c.attributeName===`class`&&io(c.target)){var v=ge(Xe(c.target)),p=v.prefix,y=v.iconName;c.target.setAttribute(qe,p||d),y&&c.target.setAttribute(Ue,y)}else ro(c.target)&&i(c.target)})}}),M&&ue.observe(l,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}}function uo(){ue&&ue.disconnect()}function co(e){var t=e.getAttribute(`style`),n=[];return t&&(n=t.split(`;`).reduce(function(a,i){var r=i.split(`:`),o=r[0],s=r.slice(1);return o&&s.length>0&&(a[o]=s.join(`:`).trim()),a},{})),n}function mo(e){var t=e.getAttribute(`data-prefix`),n=e.getAttribute(`data-icon`),a=e.innerText!==void 0?e.innerText.trim():``,i=ge(Xe(e));return i.prefix||(i.prefix=L()),t&&n&&(i.prefix=t,i.iconName=n),i.iconName&&i.prefix||(i.prefix&&a.length>0&&(i.iconName=jr(i.prefix,e.innerText)||Ge(i.prefix,_t(e.innerText))),!i.iconName&&m.autoFetchSvg&&e.firstChild&&e.firstChild.nodeType===Node.TEXT_NODE&&(i.iconName=e.firstChild.data)),i}function go(e){return X(e.attributes).reduce(function(n,a){return n.name!==`class`&&n.name!==`style`&&(n[a.name]=a.value),n},{})}function po(){return{iconName:null,prefix:null,transform:P,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function $n(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},n=mo(e),a=n.iconName,i=n.prefix,r=n.rest,o=go(e),s=Ee(`parseNodeAttributes`,{},e);return f({iconName:a,prefix:i,transform:P,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:r,styles:t.styleParser?co(e):[],attributes:o}},s)}var vo=z.styles;function Zt(e){var t=m.autoReplaceSvg===`nest`?$n(e,{styleParser:!1}):$n(e);return~t.extra.classes.indexOf(Dt)?_(`generateLayersText`,e,t):_(`generateSvgReplacementMutation`,e,t)}function ho(){return[].concat(F(kt),F(Ct))}function Rn(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!M)return Promise.resolve();var n=h.documentElement.classList,a=function(c){return n.add(``.concat(kn,`-`).concat(c))},i=function(c){return n.remove(``.concat(kn,`-`).concat(c))},r=m.autoFetchSvg?ho():et.concat(Object.keys(vo));r.includes(`fa`)||r.push(`fa`);var o=[`.`.concat(Dt,`:not([`).concat(R,`])`)].concat(r.map(function(d){return`.`.concat(d,`:not([`).concat(R,`])`)})).join(`, `);if(o.length===0)return Promise.resolve();var s=[];try{s=X(e.querySelectorAll(o))}catch{}if(s.length>0)a(`pending`),i(`complete`);else return Promise.resolve();var l=Je.begin(`onTree`),u=s.reduce(function(d,c){try{var v=Zt(c);v&&d.push(v)}catch(p){Nt||p.name===`MissingIcon`&&console.error(p)}return d},[]);return new Promise(function(d,c){Promise.all(u).then(function(v){Jt(v,function(){a(`active`),a(`complete`),i(`pending`),typeof t==`function`&&t(),l(),d()})}).catch(function(v){l(),c(v)})})}function bo(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;Zt(e).then(function(n){n&&Jt([n],t)})}function yo(e){return function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=(t||{}).icon?t:Te(t||{}),i=n.mask;return i&&(i=(i||{}).icon?i:Te(i||{})),e(a,f(f({},n),{},{mask:i}))}}var xo=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=n.transform,i=a===void 0?P:a,r=n.symbol,o=r===void 0?!1:r,s=n.mask,l=s===void 0?null:s,u=n.maskId,d=u===void 0?null:u,c=n.classes,v=c===void 0?[]:c,p=n.attributes,y=p===void 0?{}:p,b=n.styles,w=b===void 0?{}:b;if(t){var x=t.prefix,k=t.iconName,A=t.icon;return pe(f({type:`icon`},t),function(){return W(`beforeDOMElementCreation`,{iconDefinition:t,params:n}),Ke({icons:{main:je(A),mask:l?je(l.icon):{found:!1,width:null,height:null,icon:{}}},prefix:x,iconName:k,transform:f(f({},P),i),symbol:o,maskId:d,extra:{attributes:y,styles:w,classes:v}})})}};var So={mixout:function(){return{icon:yo(xo)}},hooks:function(){return{mutationObserverCallbacks:function(n){return n.treeCallback=Rn,n.nodeCallback=bo,n}}},provides:function(t){t.i2svg=function(n){var a=n.node,i=a===void 0?h:a,r=n.callback;return Rn(i,r===void 0?function(){}:r)},t.generateSvgReplacementMutation=function(n,a){var i=a.iconName,r=a.prefix,o=a.transform,s=a.symbol,l=a.mask,u=a.maskId,d=a.extra;return new Promise(function(c,v){Promise.all([Le(i,r),l.iconName?Le(l.iconName,l.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(function(p){var y=ce(p,2),b=y[0],w=y[1];c([n,Ke({icons:{main:b,mask:w},prefix:r,iconName:i,transform:o,symbol:s,maskId:u,extra:d,watchable:!0})])}).catch(v)})},t.generateAbstractIcon=function(n){var a=n.children,i=n.attributes,r=n.main,o=n.transform,s=n.styles,l=de(s);l.length>0&&(i.style=l);var u;return Ve(o)&&(u=_(`generateAbstractTransformGrouping`,{main:r,transform:o,containerWidth:r.width,iconWidth:r.width})),a.push(u||r.icon),{children:a,attributes:i}}}};var wo={mixout:function(){return{layer:function(n){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=a.classes,r=i===void 0?[]:i;return pe({type:`layer`},function(){W(`beforeDOMElementCreation`,{assembler:n,params:a});var o=[];return n(function(s){Array.isArray(s)?s.map(function(l){o=o.concat(l.abstract)}):o=o.concat(s.abstract)}),[{tag:`span`,attributes:{class:[``.concat(m.cssPrefix,`-layers`)].concat(F(r)).join(` `)},children:o}]})}}}};var Io={mixout:function(){return{counter:function(n){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=a.title,r=i===void 0?null:i,o=a.classes,s=o===void 0?[]:o,l=a.attributes,u=l===void 0?{}:l,d=a.styles,c=d===void 0?{}:d;return pe({type:`counter`,content:n},function(){return W(`beforeDOMElementCreation`,{content:n,params:a}),eo({content:n.toString(),title:r,extra:{attributes:u,styles:c,classes:[``.concat(m.cssPrefix,`-layers-counter`)].concat(F(s))}})})}}}};var ko={mixout:function(){return{text:function(n){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=a.transform,r=i===void 0?P:i,o=a.classes,s=o===void 0?[]:o,l=a.attributes,u=l===void 0?{}:l,d=a.styles,c=d===void 0?{}:d;return pe({type:`text`,content:n},function(){return W(`beforeDOMElementCreation`,{content:n,params:a}),En({content:n,transform:f(f({},P),r),extra:{attributes:u,styles:c,classes:[``.concat(m.cssPrefix,`-layers-text`)].concat(F(s))}})})}}},provides:function(t){t.generateLayersText=function(n,a){var i=a.transform,r=a.extra,o=null,s=null;if(Qn){var l=parseInt(getComputedStyle(n).fontSize,10),u=n.getBoundingClientRect();o=u.width/l,s=u.height/l}return Promise.resolve([n,En({content:n.innerHTML,width:o,height:s,transform:i,extra:r,watchable:!0})])}}};var ea=new RegExp(`"`,`ug`);var Wn=[1105920,1112319];var Hn=f(f(f(f({},{FontAwesome:{normal:`fas`,400:`fas`}}),Va),ur),ti);var Re=Object.keys(Hn).reduce(function(e,t){return e[t.toLowerCase()]=Hn[t],e},{});var Co=Object.keys(Re).reduce(function(e,t){var n=Re[t];return e[t]=n[900]||F(Object.entries(n))[0][1],e},{});function Ao(e){return _t(F(e.replace(ea,``))[0]||``)}function zo(e){var t=e.getPropertyValue(`font-feature-settings`).includes(`ss01`),a=e.getPropertyValue(`content`).replace(ea,``),i=a.codePointAt(0),r=i>=Wn[0]&&i<=Wn[1],o=a.length===2?a[0]===a[1]:!1;return r||o||t}function Fo(e,t){var n=e.replace(/^['"]|['"]$/g,``).toLowerCase(),a=parseInt(t),i=isNaN(a)?`normal`:a;return(Re[n]||{})[i]||Co[n]}function qn(e,t){var n=``.concat(cr).concat(t.replace(`:`,`-`));return new Promise(function(a,i){if(e.getAttribute(n)!==null)return a();var o=X(e.children).filter(function(ve){return ve.getAttribute(Pe)===t})[0],s=j.getComputedStyle(e,t),l=s.getPropertyValue(`font-family`),u=l.match(vr),d=s.getPropertyValue(`font-weight`),c=s.getPropertyValue(`content`);if(o&&!u)return e.removeChild(o),a();if(u&&c!==`none`&&c!==``){var v=s.getPropertyValue(`content`),p=Fo(l,d),y=Ao(v),b=u[0].startsWith(`FontAwesome`),w=zo(s),x=Ge(p,y),k=x;if(b){var A=Lr(y);A.iconName&&A.prefix&&(x=A.iconName,p=A.prefix)}if(x&&!w&&(!o||o.getAttribute(qe)!==p||o.getAttribute(Ue)!==k)){e.setAttribute(n,k),o&&e.removeChild(o);var H=po(),N=H.extra;N.attributes[Pe]=t,Le(x,p).then(function(ve){var sa=Ke(f(f({},H),{},{icons:{main:ve,mask:Vt()},prefix:p,iconName:k,extra:N,watchable:!0})),he=h.createElementNS(`http://www.w3.org/2000/svg`,`svg`);t===`::before`?e.insertBefore(he,e.firstChild):e.appendChild(he),he.outerHTML=sa.map(function(la){return Z(la)}).join(`
`),e.removeAttribute(n),a()}).catch(i)}else a()}else a()})}function Po(e){return Promise.all([qn(e,`::before`),qn(e,`::after`)])}function No(e){return e.parentNode!==document.head&&!~mr.indexOf(e.tagName.toUpperCase())&&!e.getAttribute(Pe)&&(!e.parentNode||e.parentNode.tagName!==`svg`)}var Oo=function(t){return!!t&&Pt.some(function(n){return t.includes(n)})};var Do=function(t){if(!t)return[];var n=/* @__PURE__ */ new Set,a=t.split(/,(?![^()]*\))/).map(function(l){return l.trim()});a=a.flatMap(function(l){return l.includes(`(`)?l:l.split(`,`).map(function(u){return u.trim()})});var i=re(a),r;try{for(i.s();!(r=i.n()).done;){var o=r.value;if(Oo(o)){var s=Pt.reduce(function(l,u){return l.replace(u,``)},o);s!==``&&s!==`*`&&n.add(s)}}}catch(l){i.e(l)}finally{i.f()}return n};function Un(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;if(M){var n;if(t)n=e;else if(m.searchPseudoElementsFullScan)n=e.querySelectorAll(`*`);else{var a=/* @__PURE__ */ new Set,i=re(document.styleSheets),r;try{for(i.s();!(r=i.n()).done;){var o=r.value;try{var s=re(o.cssRules),l;try{for(s.s();!(l=s.n()).done;){var u=l.value,c=re(Do(u.selectorText)),v;try{for(c.s();!(v=c.n()).done;){var p=v.value;a.add(p)}}catch(b){c.e(b)}finally{c.f()}}}catch(b){s.e(b)}finally{s.f()}}catch(b){m.searchPseudoElementsWarnings&&console.warn(`Font Awesome: cannot parse stylesheet: `.concat(o.href,` (`).concat(b.message,`)
If it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.`))}}}catch(b){i.e(b)}finally{i.f()}if(!a.size)return;var y=Array.from(a).join(`, `);try{n=e.querySelectorAll(y)}catch{}}return new Promise(function(b,w){var x=X(n).filter(No).map(Po),k=Je.begin(`searchPseudoElements`);Qt(),Promise.all(x).then(function(){k(),$e(),b()}).catch(function(){k(),$e(),w()})})}}var Mo={hooks:function(){return{mutationObserverCallbacks:function(n){return n.pseudoElementsCallback=Un,n}}},provides:function(t){t.pseudoElements2svg=function(n){var a=n.node,i=a===void 0?h:a;m.searchPseudoElements&&Un(i)}}};var Yn=!1;var Eo={mixout:function(){return{dom:{unwatch:function(){Qt(),Yn=!0}}}},hooks:function(){return{bootstrap:function(){_n(Ee(`mutationObserverCallbacks`,{}))},noAuto:function(){uo()},watch:function(n){var a=n.observeMutationsRoot;Yn?$e():_n(Ee(`mutationObserverCallbacks`,{observeMutationsRoot:a}))}}}};var Xn=function(t){return t.toLowerCase().split(` `).reduce(function(a,i){var r=i.toLowerCase().split(`-`),o=r[0],s=r.slice(1).join(`-`);if(o&&s===`h`)return a.flipX=!0,a;if(o&&s===`v`)return a.flipY=!0,a;if(s=parseFloat(s),isNaN(s))return a;switch(o){case`grow`:a.size=a.size+s;break;case`shrink`:a.size=a.size-s;break;case`left`:a.x=a.x-s;break;case`right`:a.x=a.x+s;break;case`up`:a.y=a.y-s;break;case`down`:a.y=a.y+s;break;case`rotate`:a.rotate=a.rotate+s}return a},{size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0})};var To={mixout:function(){return{parse:{transform:function(n){return Xn(n)}}}},hooks:function(){return{parseNodeAttributes:function(n,a){var i=a.getAttribute(`data-fa-transform`);return i&&(n.transform=Xn(i)),n}}},provides:function(t){t.generateAbstractTransformGrouping=function(n){var a=n.main,i=n.transform,r=n.containerWidth,o=n.iconWidth,s={transform:`translate(`.concat(r/2,` 256)`)},l=`translate(`.concat(i.x*32,`, `).concat(i.y*32,`) `),u=`scale(`.concat(i.size/16*(i.flipX?-1:1),`, `).concat(i.size/16*(i.flipY?-1:1),`) `),d=`rotate(`.concat(i.rotate,` 0 0)`),p={outer:s,inner:{transform:``.concat(l,` `).concat(u,` `).concat(d)},path:{transform:`translate(`.concat(o/2*-1,` -256)`)}};return{tag:`g`,attributes:f({},p.outer),children:[{tag:`g`,attributes:f({},p.inner),children:[{tag:a.icon.tag,children:a.icon.children,attributes:f(f({},a.icon.attributes),p.path)}]}]}}}};var Ce={x:0,y:0,width:`100%`,height:`100%`};function Vn(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return e.attributes&&(e.attributes.fill||t)&&(e.attributes.fill=`black`),e}function jo(e){return e.tag===`g`?e.children:[e]}Xr([Pr,So,wo,Io,ko,Mo,Eo,To,{hooks:function(){return{parseNodeAttributes:function(n,a){var i=a.getAttribute(`data-fa-mask`),r=i?ge(i.split(` `).map(function(o){return o.trim()})):Vt();return r.prefix||(r.prefix=L()),n.mask=r,n.maskId=a.getAttribute(`data-fa-mask-id`),n}}},provides:function(t){t.generateAbstractMask=function(n){var a=n.children,i=n.attributes,r=n.main,o=n.mask,s=n.maskId,l=n.transform,u=r.width,d=r.icon,c=o.width,v=o.icon,p=Ar({transform:l,containerWidth:c,iconWidth:u}),y={tag:`rect`,attributes:f(f({},Ce),{},{fill:`white`})},b=d.children?{children:d.children.map(Vn)}:{},w={tag:`g`,attributes:f({},p.inner),children:[Vn(f({tag:d.tag,attributes:f(f({},d.attributes),p.path)},b))]},x={tag:`g`,attributes:f({},p.outer),children:[w]},k=`mask-`.concat(s||zn()),A=`clip-`.concat(s||zn()),H={tag:`mask`,attributes:f(f({},Ce),{},{id:k,maskUnits:`userSpaceOnUse`,maskContentUnits:`userSpaceOnUse`}),children:[y,x]},N={tag:`defs`,children:[{tag:`clipPath`,attributes:{id:A},children:jo(v)},H]};return a.push(N,{tag:`rect`,attributes:f({fill:`currentColor`,"clip-path":`url(#`.concat(A,`)`),mask:`url(#`.concat(k,`)`)},Ce)}),{children:a,attributes:i}}}},{provides:function(t){var n=!1;j.matchMedia&&(n=j.matchMedia(`(prefers-reduced-motion: reduce)`).matches),t.missingIconAbstract=function(){var a=[],i={fill:`currentColor`},r={attributeType:`XML`,repeatCount:`indefinite`,dur:`2s`};a.push({tag:`path`,attributes:f(f({},i),{},{d:`M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z`})});var o=f(f({},r),{},{attributeName:`opacity`}),s={tag:`circle`,attributes:f(f({},i),{},{cx:`256`,cy:`364`,r:`28`}),children:[]};return n||s.children.push({tag:`animate`,attributes:f(f({},r),{},{attributeName:`r`,values:`28;14;28;28;14;28;`})},{tag:`animate`,attributes:f(f({},o),{},{values:`1;0;1;1;0;1;`})}),a.push(s),a.push({tag:`path`,attributes:f(f({},i),{},{opacity:`1`,d:`M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z`}),children:n?[]:[{tag:`animate`,attributes:f(f({},o),{},{values:`1;0;0;0;0;1;`})}]}),n||a.push({tag:`path`,attributes:f(f({},i),{},{opacity:`0`,d:`M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z`}),children:[{tag:`animate`,attributes:f(f({},o),{},{values:`0;0;1;1;0;0;`})}]}),{tag:`g`,attributes:{class:`missing`},children:a}}}},{hooks:function(){return{parseNodeAttributes:function(n,a){var i=a.getAttribute(`data-fa-symbol`);return n.symbol=i===null?!1:i===``?!0:i,n}}}}],{mixoutsTo:C});C.noAuto;var na=C.config;C.library;var ta=C.dom;var aa=C.parse;C.findIconDefinition;C.toHtml;var ia=C.icon;C.layer;C.text;C.counter;var qo=(()=>{class e{defaultPrefix=`fas`;fallbackIcon=null;fixedWidth;set autoAddCss(n){na.autoAddCss=n,this._autoAddCss=n}get autoAddCss(){return this._autoAddCss}_autoAddCss=!0;static ɵfac=function(a){return new(a||e)};static ɵprov=ce$1({token:e,factory:e.ɵfac,providedIn:`root`})}return e})();var Uo=(()=>{class e{definitions={};addIcons(...n){for(let a of n){a.prefix in this.definitions||(this.definitions[a.prefix]={}),this.definitions[a.prefix][a.iconName]=a;for(let i of a.icon[2])typeof i==`string`&&(this.definitions[a.prefix][i]=a)}}addIconPacks(...n){for(let a of n){let i=Object.keys(a).map(r=>a[r]);this.addIcons(...i)}}getIconDefinition(n,a){return n in this.definitions&&a in this.definitions[n]?this.definitions[n][a]:null}static ɵfac=function(a){return new(a||e)};static ɵprov=ce$1({token:e,factory:e.ɵfac,providedIn:`root`})}return e})();var Yo=e=>{throw new Error(`Could not find icon with iconName=${e.iconName} and prefix=${e.prefix} in the icon library.`)};var Xo=()=>{throw new Error("Property `icon` is required for `fa-icon`/`fa-duotone-icon` components.")};var oa=e=>e!=null&&(e===90||e===180||e===270||e===`90`||e===`180`||e===`270`);var Vo=e=>{let t=oa(e.rotate),n={[`fa-${e.animation}`]:e.animation!=null&&!e.animation.startsWith(`spin`),"fa-spin":e.animation===`spin`||e.animation===`spin-reverse`,"fa-spin-pulse":e.animation===`spin-pulse`||e.animation===`spin-pulse-reverse`,"fa-spin-reverse":e.animation===`spin-reverse`||e.animation===`spin-pulse-reverse`,"fa-pulse":e.animation===`spin-pulse`||e.animation===`spin-pulse-reverse`,"fa-fw":e.fixedWidth,"fa-border":e.border,"fa-inverse":e.inverse,"fa-layers-counter":e.counter,"fa-flip-horizontal":e.flip===`horizontal`||e.flip===`both`,"fa-flip-vertical":e.flip===`vertical`||e.flip===`both`,[`fa-${e.size}`]:e.size!=null,[`fa-rotate-${e.rotate}`]:t,"fa-rotate-by":e.rotate!=null&&!t,[`fa-pull-${e.pull}`]:e.pull!=null,[`fa-stack-${e.stackItemSize}`]:e.stackItemSize!=null};return Object.keys(n).map(a=>n[a]?a:null).filter(a=>a!=null)};var Ze=/* @__PURE__ */ new WeakSet;var ra=`fa-auto-css`;function Bo(e,t,n){if(!t.autoAddCss||Ze.has(e))return;if(e.getElementById(ra)!=null){t.autoAddCss=!1,Ze.add(e);return}let a=e.createElement(`style`);a.setAttribute(`type`,`text/css`),a.setAttribute(`id`,ra),n&&a.setAttribute(`nonce`,n),a.innerHTML=ta.css();let i=e.head.childNodes,r=null;for(let o=i.length-1;o>-1;o--){let s=i[o],l=s.nodeName.toUpperCase();[`STYLE`,`LINK`].indexOf(l)>-1&&(r=s)}e.head.insertBefore(a,r),t.autoAddCss=!1,Ze.add(e)}var Go=e=>e.prefix!==void 0&&e.iconName!==void 0;var Ko=(e,t)=>Go(e)?e:Array.isArray(e)&&e.length===2?{prefix:e[0],iconName:e[1]}:{prefix:t,iconName:e};var Jo=(()=>{class e{stackItemSize=kL(`1x`);size=kL();_effect=nu(()=>{if(this.size())throw new Error(`fa-icon is not allowed to customize size when used inside fa-stack. Set size on the enclosing fa-stack instead: <fa-stack size="4x">...</fa-stack>.`)});static ɵfac=function(a){return new(a||e)};static ɵdir=tE({type:e,selectors:[[`fa-icon`,`stackItemSize`,``],[`fa-duotone-icon`,`stackItemSize`,``]],inputs:{stackItemSize:[1,`stackItemSize`],size:[1,`size`]}})}return e})();var Qo=(()=>{class e{size=kL();classes=TI(()=>{let n=this.size(),a=n?{[`fa-${n}`]:!0}:{};return l(k({},a),{"fa-stack":!0})});static ɵfac=function(a){return new(a||e)};static ɵcmp=(function(){return Yv({type:e,selectors:[[`fa-stack`]],hostVars:2,hostBindings:function(i,r){i&2&&zE(r.classes())},inputs:{size:[1,`size`]},ngContentSelectors:[`*`],decls:1,vars:0,template:function(i,r){i&1&&(RE(),OE(0))},encapsulation:2})})()}return e})();var As=(()=>{class e{icon=LL();title=LL();animation=LL();mask=LL();flip=LL();size=LL();pull=LL();border=LL();inverse=LL();symbol=LL();rotate=LL();fixedWidth=LL();transform=LL();a11yRole=LL();renderedIconHTML=TI(()=>{let n=this.icon()??this.config.fallbackIcon;if(!n)return Xo(),``;let a=this.findIconDefinition(n);if(!a)return``;let i=this.buildParams();Bo(this.document,this.config,this.cspNonce);let r=ia(a,i);return this.sanitizer.bypassSecurityTrustHtml(r.html.join(`
`))});cspNonce=I(ng);document=I(Wn$1);sanitizer=I(wt$1);config=I(qo);iconLibrary=I(Uo);stackItem=I(Jo,{optional:!0});stack=I(Qo,{optional:!0});constructor(){this.stack!=null&&this.stackItem==null&&console.error(`FontAwesome: fa-icon and fa-duotone-icon elements must specify stackItemSize attribute when wrapped into fa-stack. Example: <fa-icon stackItemSize="2x" />.`)}findIconDefinition(n){let a=Ko(n,this.config.defaultPrefix);if(`icon`in a)return a;return this.iconLibrary.getIconDefinition(a.prefix,a.iconName)??(Yo(a),null)}buildParams(){let n=this.fixedWidth(),a={flip:this.flip(),animation:this.animation(),border:this.border(),inverse:this.inverse(),size:this.size(),pull:this.pull(),rotate:this.rotate(),fixedWidth:typeof n==`boolean`?n:this.config.fixedWidth,stackItemSize:this.stackItem!=null?this.stackItem.stackItemSize():void 0},i=this.transform(),r=typeof i==`string`?aa.transform(i):i,o=this.mask(),s=o!=null?this.findIconDefinition(o):null,l={},u=this.a11yRole();u!=null&&(l.role=u);let d={};return a.rotate!=null&&!oa(a.rotate)&&(d[`--fa-rotate-angle`]=`${a.rotate}`),{title:this.title(),transform:r,classes:Vo(a),mask:s??void 0,symbol:this.symbol(),attributes:l,styles:d}}static ɵfac=function(a){return new(a||e)};static ɵcmp=Yv({type:e,selectors:[[`fa-icon`]],hostAttrs:[1,`ng-fa-icon`],hostVars:2,hostBindings:function(a,i){a&2&&(zf(`innerHTML`,i.renderedIconHTML(),Mm),$f(`title`,i.title()??void 0))},inputs:{icon:[1,`icon`],title:[1,`title`],animation:[1,`animation`],mask:[1,`mask`],flip:[1,`flip`],size:[1,`size`],pull:[1,`pull`],border:[1,`border`],inverse:[1,`inverse`],symbol:[1,`symbol`],rotate:[1,`rotate`],fixedWidth:[1,`fixedWidth`],transform:[1,`transform`],a11yRole:[1,`a11yRole`]},outputs:{icon:`iconChange`,title:`titleChange`,animation:`animationChange`,mask:`maskChange`,flip:`flipChange`,size:`sizeChange`,pull:`pullChange`,border:`borderChange`,inverse:`inverseChange`,symbol:`symbolChange`,rotate:`rotateChange`,fixedWidth:`fixedWidthChange`,transform:`transformChange`,a11yRole:`a11yRoleChange`},decls:0,vars:0,template:function(a,i){},encapsulation:2})}return e})();var zs=(()=>{class e{static ɵfac=function(a){return new(a||e)};static ɵmod=Jv({type:e});static ɵinj=rl({})}return e})();export{zs as n,As as t};