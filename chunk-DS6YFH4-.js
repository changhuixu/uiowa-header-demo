import{I as Qv,K as Wf,St as rc,Vt as yE,ct as fy,et as _E,it as bm,lt as gE,mt as nc,p as $f,pt as nI,s as it,x as I,yt as qf}from"./main-CJMAM65G.js";function H(s,l){if(s&1&&$f(0,`div`,3),s&2){let a=_E();Wf(`innerHTML`,a.html,bm)}}function k(s,l){if(s&1&&$f(0,`div`,3),s&2){let a=_E();Wf(`innerHTML`,a.ts,bm)}}var w=class s{html=``;ts=``;showHtml=!1;showTs=!1;sanitizer=I(it);ngOnInit(){this.html=this.sanitizer.bypassSecurityTrustHtml(`
  <pre class='bg'><span class='element'>&lt;uiowa-header</span>
    [externalLinks]<span class='eq'>=</span><span class='qt'>"externalLinks"</span>
    appName<span class='eq'>=</span><span class='qt'>"Awesome Application"</span>
    [internalRoutes]<span class='eq'>=</span><span class='qt'>"internalRoutes"</span>
    [user]<span class='eq'>=</span><span class='qt'>"headerUser"</span>
    (stopImpersonation)<span class='eq'>=</span><span class='qt'>"stopImpersonation()"</span>
    [showTestWarning]<span class='eq'>=</span><span class='qt'>"true"</span>
  <span class='element'>/></span>
  </pre>`),this.ts=this.sanitizer.bypassSecurityTrustHtml(`
<pre class='bg'><span class='kw'>import</span> <span class='brace'>{</span> Component<span class='eq'>,</span> OnInit <span class='brace'>}</span> from <span class='qt'>'@angular/core'</span><span class='brace'>;</span>
<span class='kw'>import</span> <span class='brace'>{</span> InternalRoute<span class='eq'>,</span> ExternalLink<span class='eq'>,</span> HeaderUser <span class='brace'>}</span> from <span class='qt'>'@uiowa/uiowa-header'</span><span class='brace'>;</span>
<br><span class='kw'>export</span> <span class='kw'>class</span> AppComponent <span class='kw'>implements</span> OnInit <span class='brace'>{</span>
  externalLinks <span class='eq'>=</span> <span class='eq'>[</span><span class='kw'>new</span> ExternalLink<span class='eq'>(</span><span class='qt'>'Self Service</span><span class=eq'>'</span><span class='eq'>,</span> <span class='qt'>'https://hris.uiowa.edu'</span><span class='eq'>)]</span><span class='brace'>;</span>
  internalRoutes <span class='eq'>=</span> <span class='eq'>[</span>
    <span class='kw'>new</span> InternalRoute<span class='eq'>(</span><span class='qt'>'Home</span><span class=eq'>'</span><span class='eq'>,</span> <span class=eq'>''</span><span class='eq'>),</span>
    <span class='kw'>new</span> InternalRoute<span class='eq'>(</span><span class='qt'>'Page with Tabs</span><span class=eq'>'</span><span class='eq'>,</span> <span class='qt'>'page-with-tabs'</span><span class='eq'>)</span>
  <span class='eq'>]</span><span class='brace'>;</span>
  headerUser <span class='eq'>=</span> <span class='brace'>{</span>
    userName<span class='brace'>:</span> <span class='qt'>'abc</span><span class=eq'>'</span><span class='eq'>,</span>
    originalUserName<span class='brace'>:</span> <span class='qt'>'changhxu</span><span class=eq'>'</span>
  <span class='brace'>}</span> as HeaderUser<span class='brace'>;</span>
  ngOnInit<span class='eq'>(</span><span class='eq'>)</span> <span class='brace'>{ }</span>
  stopImpersonation<span class='eq'>(</span><span class='eq'>)</span> <span class='brace'>{ }</span>
<span class='brace'>}</span>
</pre>`)}static ɵfac=function(a){return new(a||s)};static ɵcmp=Qv({type:s,selectors:[[`app-home`]],decls:9,vars:2,consts:[[1,`container`,`d-flex`,`flex-column`],[1,`h3`,`mt-2`],[`type`,`button`,1,`btn`,`btn-link`,`me-auto`,3,`click`],[3,`innerHTML`]],template:function(a,n){a&1&&(nc(0,`div`,0)(1,`p`,1),nI(2,`Example Usage`),rc(),nc(3,`button`,2),qf(`click`,function(){return n.showHtml=!n.showHtml}),nI(4,` app.component.html `),rc(),gE(5,H,1,1,`div`,3),nc(6,`button`,2),qf(`click`,function(){return n.showTs=!n.showTs}),nI(7,` app.component.ts `),rc(),gE(8,k,1,1,`div`,3),rc()),a&2&&(fy(5),yE(n.showHtml?5:-1),fy(3),yE(n.showTs?8:-1))},styles:[`.bg{color:#d1d1d1;background:#000}  .element{color:#f34677}  .attr{color:#f6c1d0}  .eq{color:#d2cd86}  .qt{color:#00c4c4}  .kw{color:#e66170;font-weight:700}  .brace{color:#b060b0}`]})};export{w as Home};