(function(){const m=window.AudioContext||window.webkitAudioContext,b="assets/cache-v1/46f9d2a5a681cd9f6318/assets/space-01.mp3",O=.12,l="ca-ambient-enabled";let r=null,o=null,T=null,f=null,u=0,w=!1,p=null,S=E(l)==="false",A=!1,D=!1,U=!1,M=!1,K=null,me=null,J=null,le=null,fe=null,ie=null;function de(){r||m&&(r=new m,T=r.createGain(),o=r.createGain(),T.gain.value=.54,o.gain.value=.62,o.connect(T),T.connect(r.destination),f=Q())}function L(){return r?r.currentTime:0}function Q(){const t=r.sampleRate*2,n=r.createBuffer(1,t,r.sampleRate),h=n.getChannelData(0);for(let I=0;I<t;I+=1)h[I]=(Math.random()*2-1)*.18;return n}function Y(){const t=new Audio(b);return t.preload="auto",t.loop=!0,t.volume=O,t.playsInline=!0,t}function E(t){try{return window.sessionStorage.getItem(t)}catch{return null}}function $(t,n){try{if(n===null||typeof n>"u"){window.sessionStorage.removeItem(t);return}window.sessionStorage.setItem(t,String(n))}catch{}}function ye(){return E(l)==="true"}function oe(t){$(l,t?"true":"false")}function k(){if(me)try{me.disconnect()}catch{}if(J)try{J.disconnect()}catch{}me=null,J=null,le=null,fe=null,ie=null}function N(){if(de(),!(!r||!K||ie===K)){k();try{me=r.createMediaElementSource(K),J=r.createAnalyser(),J.fftSize=128,J.smoothingTimeConstant=.82,le=new Uint8Array(J.frequencyBinCount),fe=new Uint8Array(J.fftSize),me.connect(J),J.connect(r.destination),ie=K}catch{k()}}}function se(){K&&(K.pause(),ie===K&&k(),K.removeAttribute("src"),K.load(),K=null)}function W(){!U||S||M||(M=!0,A=!0,se(),K=Y(),N(),F())}function X(){de(),N(),!(w&&(!r||r.state==="running"))&&(w=!0,!(!r||r.state==="running")&&(p||(p=r.resume().catch(()=>{}).finally(()=>{p=null}))))}function ee(t=5){if(!K||K.paused||!M||!J||!le||!fe)return Array.from({length:t},()=>0);J.getByteFrequencyData(le),J.getByteTimeDomainData(fe);let n=0,h=0;const I=Math.max(4,Math.floor(le.length*.18));for(let ce=0;ce<fe.length;ce+=1){const ue=(fe[ce]-128)/128;n+=ue*ue}for(let ce=0;ce<I;ce+=1)h+=le[ce];const _=Math.sqrt(n/Math.max(fe.length,1)),G=h/Math.max(I,1);return Array.from({length:t},(ce,ue)=>{const Le=t===1?.5:ue/(t-1),ge=Math.round((Le*.82+.05)*(le.length-1)),be=Math.max(2,Math.floor(le.length*.08)),Te=Math.max(0,ge-be),ke=Math.min(le.length,ge+be+1);let Ke=0;for(let Be=Te;Be<ke;Be+=1)Ke+=le[Be];const qe=Ke/Math.max(ke-Te,1)/92,Ne=G/128,xe=_*4.2,Ze=qe*.56+Ne*.18+xe*(.72+Le*.18);return Math.max(0,Math.min(1,Math.pow(Ze,.72)))})}function g(){A=!1,M=!1,K&&K.pause()}function B(){if(!K){W();return}A=!0,M=!0,N(),F()}function F(){const t=K;t.play().then(()=>{t!==K||S||(oe(!0),r?.state==="suspended"&&r.resume().catch(()=>{}))}).catch(()=>{t===K&&t.paused&&(M=!1)})}function Z(){return!!(K&&M&&!K.paused)}function re(){return ye()?(D=!0,A=!0,B(),!0):!1}function Ee(){return U=!0,D=!0,S=!S,oe(!S),a(),S?(g(),!1):(B(),!0)}function Ae(t){if(de(),!r||!o)return;const{frequency:n=440,type:h="sine",duration:I=.12,volume:_=.02,attack:G=.004,release:ce=.08,detune:ue=0}=t,Le=r.createOscillator(),ge=r.createGain(),be=L(),Te=be+I;Le.type=h,Le.frequency.setValueAtTime(n,be),Le.detune.setValueAtTime(ue,be),ge.gain.setValueAtTime(1e-4,be),ge.gain.exponentialRampToValueAtTime(Math.max(_,2e-4),be+G),ge.gain.exponentialRampToValueAtTime(1e-4,Te+ce),Le.connect(ge),ge.connect(o),Le.start(be),Le.stop(Te+ce+.02)}function je(t){if(de(),!r||!f||!o)return;const{duration:n=.08,volume:h=.012}=t,I=r.createBufferSource(),_=r.createBiquadFilter(),G=r.createGain(),ce=L(),ue=ce+n;I.buffer=f,I.loop=!0,_.type="bandpass",_.frequency.setValueAtTime(2200,ce),_.Q.setValueAtTime(1.2,ce),G.gain.setValueAtTime(1e-4,ce),G.gain.exponentialRampToValueAtTime(Math.max(h,2e-4),ce+.006),G.gain.exponentialRampToValueAtTime(1e-4,ue),I.connect(_),_.connect(G),G.connect(o),I.start(ce),I.stop(ue+.02)}function he(){const t=performance.now();t<u||(u=t+60,Ae({frequency:7040,type:"square",duration:.008,volume:.05,attack:5e-4,release:.008}),Ae({frequency:9880,type:"sine",duration:.006,volume:.034,attack:5e-4,release:.007,detune:22}),Ae({frequency:12160,type:"sine",duration:.004,volume:.022,attack:5e-4,release:.006,detune:14}),je({duration:.006,volume:.008}))}function ne(){Ae({frequency:4680,type:"triangle",duration:.012,volume:.04,attack:7e-4,release:.01}),Ae({frequency:9280,type:"square",duration:.009,volume:.03,attack:5e-4,release:.009}),Ae({frequency:13240,type:"sine",duration:.006,volume:.024,attack:5e-4,release:.006,detune:24}),je({duration:.006,volume:.01})}function Ce(t){t.forEach(n=>{document.querySelectorAll(n).forEach(h=>{h.dataset.audioBound!=="true"&&(h.dataset.audioBound="true",h.addEventListener("pointerenter",()=>{X(),he()}),h.addEventListener("click",()=>{X(),ne()}))})})}function $e(){const t=()=>{U=!0,D=!0,X(),A&&!M&&W(),window.removeEventListener("pointerdown",t),window.removeEventListener("keydown",t),window.removeEventListener("touchstart",t)};window.addEventListener("pointerdown",t,{once:!0}),window.addEventListener("keydown",t,{once:!0}),window.addEventListener("touchstart",t,{once:!0})}function Oe(){!A||!D||B()}document.addEventListener("visibilitychange",()=>{document.hidden||A&&!M&&Oe()}),window.addEventListener("beforeunload",()=>{se()}),window.addEventListener("load",()=>{M||re()}),window.addEventListener("pageshow",()=>{M||window.setTimeout(()=>{M||re()},120)});const e=document.createElement("button");e.className="music-toggle",e.type="button",e.setAttribute("aria-label","Mute background music"),e.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M3 9h4l5-4v14l-5-4H3z"/>
    <path class="music-on" d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>
    <path class="music-off" d="m16 9 6 6m0-6-6 6"/>
  </svg>`;function a(){e.setAttribute("aria-pressed",String(S)),e.title=S?"Unmute background music":"Mute background music"}a(),e.addEventListener("click",()=>{X(),Ee()}),document.querySelector(".language-switch")?.before(e),$e(),window.SiteAudio={bindInteractiveSounds:Ce,prime:X,playHoverSound:he,playClickSound:ne,getAmbientSpectrum:ee,toggleAmbient:Ee,isAmbientPlaying:Z,shouldRestoreAmbient:ye,restoreAmbient:re,startAmbient(){S||(D=!0,A=!0,W())},allowAmbient(){D=!0}}})();function renderHomeRecognition(m){return`<nav class="home-recognition home-recognition-${m}" aria-label="Selected recognition" data-i18n-aria-label="recognitionLabel">
    <a class="home-recognition-item" href="/hoood.html" data-route-link="hoood">
      <img class="home-recognition-logo" src="assets/recognition/psylos1-white.svg" alt="" width="31" height="29" decoding="async">
      <span class="home-recognition-copy"><span class="home-recognition-name">PSYLOS1</span><span class="home-recognition-meta" lang="en">Brand export</span></span>
    </a>
    <a class="home-recognition-item" href="/project-mmhc.html" data-route-link="projectMmhc">
      <img class="home-recognition-logo" src="assets/recognition/hoood-white.svg" alt="" width="30" height="30" decoding="async">
      <span class="home-recognition-copy"><span class="home-recognition-name">HOOOD</span><span class="home-recognition-meta" lang="en">Affiliate System</span></span>
    </a>

    <a class="home-recognition-item" href="/ai-system.html" data-route-link="aiSystem">
      <img class="home-recognition-logo" src="assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/yuanbao-white.svg" alt="" width="32" height="28" decoding="async">
      <span class="home-recognition-copy"><span class="home-recognition-name">PARDX.AI</span><span class="home-recognition-meta" lang="en">AI Growth Engine</span></span>
    </a>
    <a class="home-recognition-item home-recognition-richard" href="https://www.richardhsiao.com/" target="_blank" rel="noopener noreferrer">
      <img class="home-recognition-logo" src="assets/recognition/rh-mark-white.svg" alt="" width="48" height="24" decoding="async">
      <span class="home-recognition-copy"><span class="home-recognition-name">RICHARD HSIAO</span><span class="home-recognition-meta" lang="en">Golf apparel brand</span></span>
    </a>
  </nav>`}function renderOrbitStars(){return[["acubens","01","One"],["asellus-borealis","02","Two","Motion fragment"],["asellus-australis","03","Three","Archive piece"],["altarf","04","Four","Visual sketch"],["tegmine","05","Five","Private system"],["iota","06","Six","Unreleased concept"]].map(([b,O,l])=>`<li class="personal-star personal-star-${b}">
              <button type="button" class="personal-star-button" aria-label="${O}" data-i18n-aria-label="personalStar${l}Aria">
                <span class="personal-star-core" aria-hidden="true"></span>
                <span class="personal-star-preview" aria-hidden="true">
                  <span class="personal-star-index">${O}</span>

                </span>
              </button>
            </li>`).join("")}const mobileProjectList=`
            <div class="home-mobile-project-list">
              <a class="home-mobile-project reveal-block" href="/ai-system.html" data-route-link="aiSystem">
                <span class="home-mobile-project-media home-mobile-brand-cover">
                  <img data-lazy-src="assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/pardx-mobile-cover.webp" alt="" width="1120" height="1120" loading="lazy" decoding="async">
                  <img class="home-mobile-project-logo" src="assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/yuanbao-white.svg" alt="" loading="lazy" decoding="async">
                </span>
                <span class="home-mobile-project-meta">AI Growth Engine</span>
                <strong>GLOBAL AI OPS</strong>
              </a>
              <a class="home-mobile-project reveal-block" href="/project-mmhc.html" data-route-link="projectMmhc">
                <span class="home-mobile-project-media home-mobile-brand-cover">
                  <img data-lazy-src="assets/cache-v1/9589b5387a77aaca0dab/assets/portfolio/mmhc/creator-photos/style-pick-1.jpg" alt="" width="768" height="1024" loading="lazy" decoding="async">
                  <img class="home-mobile-project-logo" src="assets/recognition/hoood-white.svg" alt="" loading="lazy" decoding="async">
                </span>
                <span class="home-mobile-project-meta">Influencer Affiliate System</span>
                <strong>HOOOD</strong>
              </a>
              <a class="home-mobile-project reveal-block" href="/hoood.html" data-route-link="hoood">
                <span class="home-mobile-project-media home-mobile-brand-cover">
                  <img data-lazy-src="assets/cache-v1/d900e53157753413f948/assets/psylos1/mobile-store-cover.webp" alt="" width="1170" height="1170" loading="lazy" decoding="async">
                  <img class="home-mobile-project-logo" src="assets/recognition/psylos1-white.svg" alt="" loading="lazy" decoding="async">
                </span>
                <span class="home-mobile-project-meta">Brand export</span>
                <strong>PSYLOS1</strong>
              </a>
              <a class="home-mobile-project reveal-block" href="/progress-and-cases.html" data-route-link="progressAndCases">
                <span class="home-mobile-project-media"><img data-lazy-src="assets/cache-v1/62a2f2547dc8a7ea4dd2/assets/portfolio/mmhc/viral-content-studio-cover.webp" width="1398" height="1398" alt="" loading="lazy" decoding="async"></span>
                <span class="home-mobile-project-meta">Viral Content Studio / MA WORLD / Light Mirror</span>
                <strong>MORE CASES</strong>
              </a>
            </div>`;window.SiteContent={routeTemplates:{home:{route:"home",path:"/",aliases:["/","/index.html"],bodyClass:"home-page",pageStyle:"",title:"Claudiu Angheloni | Brand Designer, Product Designer & Creative Director",description:"Brand Designer, Product Designer and Creative Director with 16+ years of experience creating visual identities, digital products, websites and design systems for startups, hospitality brands and growing businesses.",themeColor:"#050608",shell:`
        <div class="hero-copy">
          <h1 class="sr-only" lang="en">COSMIK TALENTER GROUP</h1>
          <div class="title-glitch title-glitch-combined">
            <img class="title-art" src="assets/home-logo-combined.svg" alt="COSMIK TALENTER GROUP" width="79359" height="16247" decoding="async">
            <span class="title-layer title-layer-a" aria-hidden="true"></span>
            <span class="title-layer title-layer-b" aria-hidden="true"></span>
            <span class="title-layer title-layer-c" aria-hidden="true"></span>
          </div>
          <p class="hero-subtitle" lang="en">MAKE IDEALS COME TRUE</p>
        </div>

        ${renderHomeRecognition("desktop")}

        <nav class="personal-constellation" aria-label="Personal projects" data-i18n-aria-label="personalConstellationLabel">
          <div class="personal-constellation-map" aria-hidden="true">
            <svg class="personal-constellation-lines" viewBox="0 0 220 150" focusable="false">
              <path class="personal-constellation-line personal-constellation-line-a" d="M40 86 L86 64 L126 78 L178 42" pathLength="1"></path>
              <path class="personal-constellation-line personal-constellation-line-b" d="M86 64 L112 112 L156 128" pathLength="1"></path>
              <path class="personal-constellation-line personal-constellation-line-c" d="M126 78 L146 104" pathLength="1"></path>
            </svg>
          </div>
          <p class="personal-constellation-kicker" data-i18n="personalConstellationKicker">Group orbit</p>
          <ol class="personal-star-list">${renderOrbitStars()}</ol>
        </nav>

        <p class="corner-text corner-text-left" data-i18n="cornerLeft">Reach
perfection</p>
        <div class="bottom-logo bottom-logo-wordmark">
          <img class="bottom-logo-base" src="assets/cosmik-wordmark-white.svg" alt="COSMIK TALENTER GROUP" width="1243" height="128" decoding="async">
          <span class="bottom-logo-layer bottom-logo-layer-a" aria-hidden="true"></span>
          <span class="bottom-logo-layer bottom-logo-layer-b" aria-hidden="true"></span>
          <span class="bottom-logo-layer bottom-logo-layer-c" aria-hidden="true"></span>
        </div>
        <div class="site-legal" aria-label="Legal">
          <span class="site-legal-mark"><span class="site-legal-symbol" aria-hidden="true">&copy;</span><span class="site-legal-copy" data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span></span>
          <span class="site-legal-sep" aria-hidden="true">&bull;</span>
          <a class="site-legal-link" href="/privacy.html">
            <span class="site-legal-link-line" aria-hidden="true"></span>
            <span class="site-legal-link-label" data-i18n="privacyLink">Privacy Policy</span>
          </a>
        </div>
        <p class="corner-text corner-text-right corner-text-right-audio">
          <span class="corner-text-label" data-i18n="cornerRight">Welcome!</span>
        </p>
      `,page:`
        <main class="home-mobile-page" aria-label="Mobile home">
          <section class="home-mobile-hero-spacer" aria-hidden="true"></section>
          ${renderHomeRecognition("mobile")}

          <section class="home-mobile-projects" id="portfolio" aria-labelledby="home-mobile-projects-title">
            <div class="home-mobile-section-head home-mobile-projects-head reveal-block">
              <p class="home-mobile-kicker" data-i18n="mobileProjectsKicker">Projects</p>
              <h2 id="home-mobile-projects-title" class="home-mobile-heading" data-i18n="mobileProjectsTitle">Project Showcase</h2>
            </div>
            ${mobileProjectList}
          </section>

          <footer class="home-mobile-footer">
            <div class="home-mobile-footer-contact reveal-block">
              <p class="home-mobile-kicker" data-i18n="mobileFooterKicker">Contact</p>
              <h2 data-i18n="mobileFooterTitle">Let's talk</h2>
              <div class="home-mobile-footer-details">
                <a href="mailto:ysy@psylos1.com">ysy@psylos1.com</a>
              </div>
            </div>
            <img src="assets/t-mark-white.svg" alt="COSMIC TALENTER" width="44" height="44" decoding="async">
            <div class="home-mobile-footer-bottom">
              <p><span class="home-mobile-copyright-symbol">&copy;</span><span data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span> <span class="home-mobile-footer-sep" aria-hidden="true">&bull;</span> <a class="home-mobile-footer-legal" href="/privacy.html" data-i18n="privacyLink">Privacy Policy</a></p>
              <button class="home-mobile-top" type="button" data-home-back-top aria-label="Back to top">
                <span aria-hidden="true"></span>
              </button>
            </div>
          </footer>
        </main>
      `},contact:{route:"contact",path:"/contact.html",aliases:["/contact.html"],bodyClass:"contact-page",pageStyle:"contact.css?v=20261214-b1",title:"Contact | Claudiu Angheloni",description:"Get in touch with Claudiu Angheloni for branding, design systems, hospitality concepts and creative collaboration.",themeColor:"#050608",shell:`
        <p class="corner-text corner-text-left contact-corner-left corner-text-deferred" data-i18n="cornerLeft">Reach
perfection</p>
        <div class="bottom-logo footer-mark-deferred">
          <img class="bottom-logo-base" src="assets/temporary-logo-white.svg" alt="Logo" width="36" height="36" decoding="async">
          <span class="bottom-logo-layer bottom-logo-layer-a" aria-hidden="true"></span>
          <span class="bottom-logo-layer bottom-logo-layer-b" aria-hidden="true"></span>
          <span class="bottom-logo-layer bottom-logo-layer-c" aria-hidden="true"></span>
        </div>
        <div class="site-legal" aria-label="Legal">
          <span class="site-legal-mark"><span class="site-legal-symbol" aria-hidden="true">&copy;</span><span class="site-legal-copy" data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span></span>
          <span class="site-legal-sep" aria-hidden="true">&bull;</span>
          <a class="site-legal-link" href="/privacy.html">
            <span class="site-legal-link-line" aria-hidden="true"></span>
            <span class="site-legal-link-label" data-i18n="privacyLink">Privacy Policy</span>
          </a>
        </div>
        <div class="contact-scroll-indicator" aria-hidden="true">
          <span class="contact-scroll-indicator-label">Scroll</span>
          <span class="contact-scroll-indicator-track"></span>
          <span class="contact-scroll-indicator-thumb"></span>
          <span class="contact-scroll-indicator-progress">00</span>
        </div>
        <div class="contact-social">
          <span class="contact-social-link contact-social-link-accent">
            <span class="contact-social-link-label" data-i18n="socialCta">Let's talk!</span>
          </span>
        </div>
        <div class="contact-hero-copy" aria-hidden="true">
          <div class="contact-hero-heading">
            <p class="home-mobile-kicker" data-i18n="mobileContactKicker">Contact</p>
            <h2 class="contact-hero-title">
              <span class="contact-hero-title-base" data-i18n="mobileContactTitle">Let's talk</span>
              <span class="contact-hero-title-layer contact-hero-title-layer-a" aria-hidden="true" data-i18n="mobileContactTitle">Let's talk</span>
              <span class="contact-hero-title-layer contact-hero-title-layer-b" aria-hidden="true" data-i18n="mobileContactTitle">Let's talk</span>
              <span class="contact-hero-title-layer contact-hero-title-layer-c" aria-hidden="true" data-i18n="mobileContactTitle">Let's talk</span>
            </h2>
          </div>
        </div>
      `,page:`
        <div class="page-shell">
          <div class="contact-mobile-planet-hero" aria-hidden="true"></div>
          <main class="contact-layout">
            <aside class="contact-rail" aria-hidden="true">
              <div class="contact-rail-stack">
                <div class="contact-rail-word">LET'S</div>
                <div class="contact-rail-divider"></div>
                <div class="contact-rail-word contact-rail-word-secondary">TALK</div>
              </div>

              <div class="contact-rail-details">
                <a href="mailto:ysy@psylos1.com" data-i18n="emailValue">ysy@psylos1.com</a>

                <p data-i18n="locationValue">Binjiang District, Hangzhou</p>
              </div>
            </aside>

            <section class="contact-content">
              <div class="contact-intro reveal-block is-visible">
                <div class="contact-intro-meta">
                  <span class="contact-kicker" data-i18n="kicker">Its wonderful to hear from you</span>
                </div>

                <div class="contact-stage">
                  <div class="contact-stage-head">
                    <h1 class="contact-heading glitch-heading" data-text="TELL US YOUR THOUGHTS!">
                      <span class="glitch-heading-line" data-i18n="heroLine1">TELL US YOUR</span>
                      <span class="glitch-heading-line" data-i18n="heroLine2">THOUGHTS!</span>
                    </h1>
                    <p class="contact-watermark" aria-hidden="true">HELLO!</p>
                  </div>

                  <div class="contact-hero">
                    <div class="contact-form-wrap reveal-block">
                      <form class="contact-form" data-mail-form>
                        <label class="contact-field" for="contact-field-name">
                          <span class="contact-field-label" data-i18n="fieldName">Name</span>
                          <input id="contact-field-name" type="text" name="name" autocomplete="name" placeholder="Mike" data-i18n-placeholder="fieldNamePlaceholder" required>
                        </label>

                        <label class="contact-field" for="contact-field-company">
                          <span class="contact-field-label" data-i18n="fieldCompany">Company</span>
                          <input id="contact-field-company" type="text" name="company" autocomplete="organization" placeholder="HOOOD" data-i18n-placeholder="fieldCompanyPlaceholder">
                        </label>

                        <label class="contact-field" for="contact-field-email">
                          <span class="contact-field-label" data-i18n="fieldEmail">Email</span>
                          <input id="contact-field-email" type="email" name="email" autocomplete="email" placeholder="cosmictalenter@gmail.com" data-i18n-placeholder="fieldEmailPlaceholder" required>
                        </label>

                        <label class="contact-field" for="contact-field-phone">
                          <span class="contact-field-label" data-i18n="fieldPhone">Phone</span>
                          <input id="contact-field-phone" type="text" name="phone" autocomplete="tel" placeholder="000 000 000 000" data-i18n-placeholder="fieldPhonePlaceholder">
                        </label>

                        <label class="contact-field contact-field-message" for="contact-field-message">
                          <span class="contact-field-label" data-i18n="fieldMessage">Message</span>
                          <textarea id="contact-field-message" name="message" rows="5" placeholder="Hi there,&#10;&#10;We would love to talk about your next project." data-i18n-placeholder="fieldMessagePlaceholder" required></textarea>
                        </label>

                        <input class="contact-trap" type="text" name="website" autocomplete="off" tabindex="-1" aria-hidden="true" hidden>

                        <div class="contact-form-footer">
                          <div class="contact-form-copy">
                            <p class="contact-form-note" data-i18n="formNote">Tell me a little about the project, timeline and what kind of help you need.</p>
                            <p class="contact-form-status" data-form-status role="status" aria-live="polite"></p>
                          </div>
                          <button class="contact-submit" type="submit">
                            <span class="contact-submit-fill" aria-hidden="true"></span>
                            <span class="contact-submit-segment contact-submit-segment-top" aria-hidden="true"></span>
                            <span class="contact-submit-segment contact-submit-segment-right" aria-hidden="true"></span>
                            <span class="contact-submit-segment contact-submit-segment-bottom" aria-hidden="true"></span>
                            <span class="contact-submit-segment contact-submit-segment-left" aria-hidden="true"></span>
                            <span class="contact-submit-label" data-i18n="send">Send</span>
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>
          <footer class="site-mobile-footer">
            <img src="assets/t-mark-white.svg" alt="COSMIC TALENTER" width="44" height="44" decoding="async">
            <div class="home-mobile-footer-bottom">
              <p><span class="home-mobile-copyright-symbol">&copy;</span><span data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span> <span class="home-mobile-footer-sep" aria-hidden="true">&bull;</span> <a class="home-mobile-footer-legal" href="/privacy.html" data-i18n="privacyLink">Privacy Policy</a></p>
              <button class="home-mobile-top" type="button" data-home-back-top aria-label="Back to top">
                <span aria-hidden="true"></span>
              </button>
            </div>
          </footer>
        </div>
      `},privacy:{route:"privacy",path:"/privacy.html",aliases:["/privacy.html","/privacy"],bodyClass:"about-page about-theme-light privacy-page",pageStyle:"about.css?v=20261214-b3",title:"Privacy Policy | Claudiu Angheloni",description:"How Claudiu Angheloni collects and uses personal information on this website and through the contact form.",themeColor:"#050608",shell:`
        <p class="corner-text corner-text-left corner-text-deferred" data-i18n="cornerLeft">Reach
perfection</p>
        <div class="bottom-logo footer-mark-deferred">
          <img class="bottom-logo-base" src="assets/temporary-logo-white.svg" alt="Logo" width="36" height="36" decoding="async">
          <span class="bottom-logo-layer bottom-logo-layer-a" aria-hidden="true"></span>
          <span class="bottom-logo-layer bottom-logo-layer-b" aria-hidden="true"></span>
          <span class="bottom-logo-layer bottom-logo-layer-c" aria-hidden="true"></span>
        </div>
        <div class="site-legal" aria-label="Legal">
          <span class="site-legal-mark"><span class="site-legal-symbol" aria-hidden="true">&copy;</span><span class="site-legal-copy" data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span></span>
          <span class="site-legal-sep" aria-hidden="true">&bull;</span>
          <a class="site-legal-link" href="/privacy.html">
            <span class="site-legal-link-line" aria-hidden="true"></span>
            <span class="site-legal-link-label" data-i18n="privacyLink">Privacy Policy</span>
          </a>
        </div>
        <div class="about-scroll-indicator" aria-hidden="true">
          <span class="about-scroll-indicator-label">Scroll</span>
          <span class="about-scroll-indicator-track"></span>
          <span class="about-scroll-indicator-thumb"></span>
          <span class="about-scroll-indicator-progress">00</span>
        </div>
        <p class="corner-text corner-text-right corner-text-deferred" data-i18n="cornerPrivacy">Privacy
Policy</p>
        <div class="about-hero-copy" aria-hidden="true">
          <div class="about-hero-heading">
            <p class="home-mobile-kicker" data-i18n="cornerPrivacy">Privacy</p>
            <h2 class="about-hero-title">
              <span class="about-hero-title-base" data-i18n="privacyTitle">Privacy Policy</span>
              <span class="about-hero-title-layer about-hero-title-layer-a" aria-hidden="true" data-i18n="privacyTitle">Privacy Policy</span>
              <span class="about-hero-title-layer about-hero-title-layer-b" aria-hidden="true" data-i18n="privacyTitle">Privacy Policy</span>
              <span class="about-hero-title-layer about-hero-title-layer-c" aria-hidden="true" data-i18n="privacyTitle">Privacy Policy</span>
            </h2>
          </div>
        </div>
      `,page:`
        <div class="page-shell">
          <div class="about-scroll-shell">
            <div class="about-mobile-planet-hero" aria-hidden="true"></div>
            <main class="about-layout">
              <aside class="about-rail" aria-hidden="true">
                <div class="about-rail-word">PRIVACY</div>
                <div class="about-rail-bar"></div>
                <div class="about-rail-word about-rail-word-mirror">POLICY</div>
              </aside>

              <section class="about-content">
                <div class="legal-preamble reveal-block">
                  <p class="legal-updated" data-i18n="privacyUpdated">Last updated: December 14, 2026</p>
                  <div class="body-copy">
                    <p><span data-i18n="privacyOperatedBy">This website is operated by</span> <strong>COSMIC TALENTER GROUP</strong>.</p>
                    <p data-i18n="privacyIntro">This Privacy Policy explains how personal information is collected and used when you visit this website or contact me through the contact form.</p>
                  </div>
                </div>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS1Kicker">Collection</span>
                    <span class="about-story-year">01</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS1Title">Information Collected</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS1Lead">When you use the contact form, I may collect the following information:</p>
                    <ul class="legal-list">
                      <li data-i18n="privacyS1Item1">Your name</li>
                      <li data-i18n="privacyS1Item2">Your email address</li>
                      <li data-i18n="privacyS1Item3">Your message</li>
                      <li data-i18n="privacyS1Item4">Any other information you choose to include</li>
                    </ul>
                    <p data-i18n="privacyS1Body">The website may also collect limited technical information such as IP address, browser type, device information, and basic server logs for security and website functionality.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS2Kicker">Usage</span>
                    <span class="about-story-year">02</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS2Title">How Your Information Is Used</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS2Lead">The information you provide is used only to:</p>
                    <ul class="legal-list">
                      <li data-i18n="privacyS2Item1">Respond to your message</li>
                      <li data-i18n="privacyS2Item2">Discuss potential projects or collaborations</li>
                      <li data-i18n="privacyS2Item3">Provide information about my services</li>
                      <li data-i18n="privacyS2Item4">Maintain basic website security and functionality</li>
                    </ul>
                    <p data-i18n="privacyS2Body">I do not sell, rent, or share your personal information with third parties for marketing purposes.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS3Kicker">Lawfulness</span>
                    <span class="about-story-year">03</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS3Title">Legal Basis</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS3Body1">Information submitted through the contact form is processed in order to respond to your inquiry and, where relevant, to take steps prior to entering into a potential business relationship or contract.</p>
                    <p data-i18n="privacyS3Body2">Technical information may be processed for the legitimate interest of maintaining the security, performance, and reliability of this website.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS4Kicker">Providers</span>
                    <span class="about-story-year">04</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS4Title">Third-Party Services</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS4Lead">This website may use trusted third-party services to operate and maintain functionality, including:</p>
                    <ul class="legal-list">
                      <li data-i18n="privacyS4Item1">Vercel (website hosting)</li>
                      <li data-i18n="privacyS4Item2">Resend (contact form email delivery)</li>
                    </ul>
                    <p data-i18n="privacyS4Body1">These providers may process limited information only as necessary to provide their services.</p>
                    <p data-i18n="privacyS4Body2">This website uses Vercel Web Analytics to measure page visits, referrers, device types and countries, and Vercel Speed Insights to measure loading and interaction performance. These tools do not use analytics cookies. Form contents are not sent to analytics, and query strings and URL fragments are removed before measurement.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS5Kicker">Retention</span>
                    <span class="about-story-year">05</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS5Title">Data Retention</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS5Body1">Messages submitted through the contact form are retained only for as long as reasonably necessary to respond to inquiries, manage potential collaborations, and maintain business records.</p>
                    <p data-i18n="privacyS5Body2">Information that is no longer required will be deleted within a reasonable period.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS6Kicker">Your control</span>
                    <span class="about-story-year">06</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS6Title">Your Rights</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS6Lead">If you are located in the European Union, you have rights under the General Data Protection Regulation (GDPR), including the right to:</p>
                    <ul class="legal-list">
                      <li data-i18n="privacyS6Item1">Access your personal data</li>
                      <li data-i18n="privacyS6Item2">Correct inaccurate information</li>
                      <li data-i18n="privacyS6Item3">Request deletion of your personal data</li>
                      <li data-i18n="privacyS6Item4">Restrict or object to processing</li>
                      <li data-i18n="privacyS6Item5">Request a copy of your personal data</li>
                    </ul>
                    <p data-i18n="privacyS6Body1">To exercise any of these rights, please contact:</p>
                    <p class="legal-contact-line"><a class="legal-mail" href="mailto:ysy@psylos1.com">ysy@psylos1.com</a></p>
                    <p data-i18n="privacyS6Body2">You also have the right to lodge a complaint with your local data protection authority.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS7Kicker">Tracking</span>
                    <span class="about-story-year">07</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS7Title">Cookies</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS7Body1">This website may use essential cookies or similar technologies required for basic functionality and security.</p>
                    <p data-i18n="privacyS7Body2">Contact form requests accepted by the email provider are recorded as an event in server logs, without the message, name, email address or phone number. This is separate from website visit statistics.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS8Kicker">Updates</span>
                    <span class="about-story-year">08</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS8Title">Changes to This Policy</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS8Body1">This Privacy Policy may be updated from time to time.</p>
                    <p data-i18n="privacyS8Body2">The latest version will always be available on this page.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS9Kicker">Reach me</span>
                    <span class="about-story-year">09</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS9Title">Contact</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS9Body1">If you have any questions regarding this Privacy Policy or the way your information is handled, you can contact me at:</p>
                    <p class="legal-contact-block">
                      <span class="legal-contact-name">COSMIC TALENTER GROUP</span>
                      <span class="legal-contact-row"><span data-i18n="privacyS9EmailLabel">Email:</span> <a class="legal-mail" href="mailto:ysy@psylos1.com">ysy@psylos1.com</a></span>
                    </p>
                  </div>
                </article>
              </section>
            </main>

            <footer class="site-mobile-footer">
              <img src="assets/t-mark-black.svg" alt="COSMIC TALENTER" width="44" height="44" decoding="async">
              <div class="home-mobile-footer-bottom">
                <p><span class="home-mobile-copyright-symbol">&copy;</span><span data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span> <span class="home-mobile-footer-sep" aria-hidden="true">&bull;</span> <a class="home-mobile-footer-legal" href="/privacy.html" data-i18n="privacyLink">Privacy Policy</a></p>
                <button class="home-mobile-top" type="button" data-home-back-top aria-label="Back to top">
                  <span aria-hidden="true"></span>
                </button>
              </div>
            </footer>
          </div>
        </div>
      `}},portfolioPins:[],portfolioProjectDetails:{"queensland-au":{title:"Pacific Brand Direction",meta:"Concept design / visual language",year:"Selected work",status:"Case study coming soon",description:"A brand direction study focused on atmosphere, typography and motion-ready visual assets built to feel cinematic, refined and exportable across channels.",mediaType:"placeholder",highlights:["Mood-driven concept development","Editorial layout and campaign styling","Flexible assets for digital and print"],ctaHref:"#",ctaLabel:"Project coming soon"},"edmonton-ca":{title:"Hulk Systems Inc.",meta:"Brand ecosystem / product tools / UI systems",year:"Selected work",status:"Case study coming soon",description:"Hulk Systems is an evolved composite waterproofing brand offering advanced, customized barrier systems for concrete, ICF, SIP and wood-based construction applications. The ecosystem includes technical support, job estimation tools, a dealer and installer network, and Kodiak Coatings for specialized construction protection solutions.",mediaType:"placeholder",highlights:["Advanced waterproofing product ecosystem","Dealer, installer and estimation support tools","Kodiak Coatings extension for specialized coatings"],ctaHref:"#",ctaLabel:"Project coming soon"},"london-uk":{title:"Editorial Motion Identity",meta:"Typography / layout / digital presence",year:"Selected work",status:"Case study coming soon",description:"An editorial-first identity direction combining condensed type, dramatic spacing and cinematic rhythm to create a premium and modern digital presence.",mediaType:"placeholder",highlights:["Expressive typographic hierarchy","Motion-aware composition system","Refined digital brand presentation"],ctaHref:"#",ctaLabel:"Project coming soon"}},translations:{en:{common:{menu:"Menu",menuOpen:"Open menu",menuClose:"Close menu",home:"Home",about:"About me",portfolio:"Portfolio",contact:"Contact",languageSwitcher:"Language switcher",primaryMenu:"Primary menu",cornerLeft:`Reach
perfection`,privacyLink:"Privacy Policy"},home:{recognitionLabel:"Featured brands",recognitionFeatured:"Featured Portfolio",cornerRight:"Welcome!",globeHint:"DRAG TO ROTATE",personalConstellationLabel:"Group orbit",personalConstellationKicker:"Group orbit",personalStarOneAria:"01",personalStarTwoAria:"02",personalStarTwoTitle:"Motion fragment",personalStarThreeAria:"03",personalStarThreeTitle:"Archive piece",personalStarFourAria:"04",personalStarFourTitle:"Visual sketch",personalStarFiveAria:"05",personalStarFiveTitle:"Private system",personalStarSixAria:"06",personalStarSixTitle:"Unreleased concept",portfolioEscHintLine1:"Drag to rotate.",portfolioEscHintLine2:"See where our users are located.",portfolioEscHintLine3:"Press ESC to return home.",mobileStatProjectsLabel:"Launched projects",mobileStatProjectsValue:"30+",mobileStatProjectsBody:"Only a small selection is shown here; the practice spans brand, product, hospitality and campaign work.",mobileStatTrustLabel:"Client satisfaction",mobileStatTrustValue:"50+",mobileStatTrustBody:"Built through repeat partnerships, embedded teams and durable visual systems.",mobileStatYearLabel:"Year of establishment",mobileStatYearValue:"2007",mobileStatYearBody:"The first professional step in a design practice built over time.",mobileServicesKicker:"Services",mobileServicesTitle:"Design that moves brands.",mobileServicesBody:"Identity, interaction, campaigns, hospitality and long-term creative direction shaped as one coherent system.",mobileServiceBrandTitle:"Brand identity",mobileServiceBrandBody:"Visual systems, logo direction, guidelines and campaign-ready assets.",mobileServiceProductTitle:"UI/UX and product design",mobileServiceProductBody:"Interfaces, app flows and product systems shaped for clarity and use.",mobileServiceHospitalityTitle:"Hospitality branding",mobileServiceHospitalityBody:"Atmospheric identities, menus and venue touchpoints that live in the real world.",mobileServiceSystemsTitle:"Design systems",mobileServiceSystemsBody:"Reusable visual rules, components and content logic for consistent growth.",mobileServicePresenceTitle:"Stronger brand presence",mobileServicePresenceBody:"Clear visual language that creates recognition, confidence and consistency across touchpoints.",mobileServiceEngagementTitle:"Better engagement",mobileServiceEngagementBody:"Design that improves clarity, strengthens communication and helps people stay with the experience.",mobileServiceDirectionTitle:"Adaptive creative direction",mobileServiceDirectionBody:"A flexible approach that keeps brands relevant while protecting coherence over time.",mobileGetStarted:"Get started",mobileProjectsKicker:"Projects",mobileProjectsTitle:"Project Showcase",mobileAboutKicker:"About",mobileAboutTitle:"About me",mobileContactKicker:"Contact",mobileContactTitle:"Let's talk",portfolioHeroSubtitle:"Brand systems, product interfaces and cinematic case studies.",portfolioProjectsIntro:"Explore our AI operations, creator storefronts, international retail and production tools.",mobileFooterKicker:"Contact",mobileFooterTitle:"Let's talk",mobileFooterSocialTitle:"Social media",mobileFooterLine:"2026 COSMIC TALENTER"},contact:{kicker:"Its wonderful to hear from you",heroLine1:"TELL US YOUR",heroLine2:"THOUGHTS!",emailValue:"ysy@psylos1.com",locationValue:"Binjiang District, Hangzhou",fieldName:"Name",fieldNamePlaceholder:"Mike",fieldCompany:"Company",fieldCompanyPlaceholder:"HOOOD",fieldEmail:"Email",fieldEmailPlaceholder:"cosmictalenter@gmail.com",fieldPhone:"Phone",fieldPhonePlaceholder:"000 000 000 000",fieldMessage:"Message",fieldMessagePlaceholder:`Hi there,

We would love to talk about your next project.`,formNote:"Tell me a little about the project, timeline and what kind of help you need.",formSending:"Sending...",formSuccess:"Thank you for contacting me. Your message was sent successfully.",formError:"Message could not be sent. Please try again or email me directly.",formConfigError:"Direct sending is not configured yet. Please email me directly for now.",formSent:"Sent",send:"Send",socialFacebook:"Facebook",socialCta:"Let's talk!"},privacy:{cornerPrivacy:`Privacy
Policy`,privacyKicker:"Legal",privacyTitle:"Privacy Policy",privacyUpdated:"Last updated: December 14, 2026",privacyOperatedBy:"This website is operated by",privacyIntro:"This Privacy Policy explains how personal information is collected and used when you visit this website or contact me through the contact form.",privacyS1Kicker:"Collection",privacyS2Kicker:"Usage",privacyS3Kicker:"Lawfulness",privacyS4Kicker:"Providers",privacyS5Kicker:"Retention",privacyS6Kicker:"Your control",privacyS7Kicker:"Tracking",privacyS8Kicker:"Updates",privacyS9Kicker:"Reach me",privacyS1Title:"Information Collected",privacyS1Lead:"When you use the contact form, I may collect the following information:",privacyS1Item1:"Your name",privacyS1Item2:"Your email address",privacyS1Item3:"Your message",privacyS1Item4:"Any other information you choose to include",privacyS1Body:"The website may also collect limited technical information such as IP address, browser type, device information, and basic server logs for security and website functionality.",privacyS2Title:"How Your Information Is Used",privacyS2Lead:"The information you provide is used only to:",privacyS2Item1:"Respond to your message",privacyS2Item2:"Discuss potential projects or collaborations",privacyS2Item3:"Provide information about my services",privacyS2Item4:"Maintain basic website security and functionality",privacyS2Body:"I do not sell, rent, or share your personal information with third parties for marketing purposes.",privacyS3Title:"Legal Basis",privacyS3Body1:"Information submitted through the contact form is processed in order to respond to your inquiry and, where relevant, to take steps prior to entering into a potential business relationship or contract.",privacyS3Body2:"Technical information may be processed for the legitimate interest of maintaining the security, performance, and reliability of this website.",privacyS4Title:"Third-Party Services",privacyS4Lead:"This website may use trusted third-party services to operate and maintain functionality, including:",privacyS4Item1:"Vercel (website hosting)",privacyS4Item2:"Resend (contact form email delivery)",privacyS4Body1:"These providers may process limited information only as necessary to provide their services.",privacyS4Body2:"This website uses Vercel Web Analytics to measure page visits, referrers, device types and countries, and Vercel Speed Insights to measure loading and interaction performance. These tools do not use analytics cookies. Form contents are not sent to analytics, and query strings and URL fragments are removed before measurement.",privacyS5Title:"Data Retention",privacyS5Body1:"Messages submitted through the contact form are retained only for as long as reasonably necessary to respond to inquiries, manage potential collaborations, and maintain business records.",privacyS5Body2:"Information that is no longer required will be deleted within a reasonable period.",privacyS6Title:"Your Rights",privacyS6Lead:"If you are located in the European Union, you have rights under the General Data Protection Regulation (GDPR), including the right to:",privacyS6Item1:"Access your personal data",privacyS6Item2:"Correct inaccurate information",privacyS6Item3:"Request deletion of your personal data",privacyS6Item4:"Restrict or object to processing",privacyS6Item5:"Request a copy of your personal data",privacyS6Body1:"To exercise any of these rights, please contact:",privacyS6Body2:"You also have the right to lodge a complaint with your local data protection authority.",privacyS7Title:"Cookies",privacyS7Body1:"This website may use essential cookies or similar technologies required for basic functionality and security.",privacyS7Body2:"Contact form requests accepted by the email provider are recorded as an event in server logs, without the message, name, email address or phone number. This is separate from website visit statistics.",privacyS8Title:"Changes to This Policy",privacyS8Body1:"This Privacy Policy may be updated from time to time.",privacyS8Body2:"The latest version will always be available on this page.",privacyS9Title:"Contact",privacyS9Body1:"If you have any questions regarding this Privacy Policy or the way your information is handled, you can contact me at:",privacyS9EmailLabel:"Email:"}}}},window.SiteContent.routeTemplates.hoood={route:"hoood",path:"/hoood.html",aliases:["/hoood.html"],title:"PSYLOS1",themeColor:"#050608"},window.SiteContent.routeTemplates.progressAndCases={pageStyle:"about.css?v=20261214-b3",themeColor:"#050608",shell:`
        <p class="corner-text corner-text-left corner-text-deferred" data-i18n="cornerLeft">Reach
perfection</p>
        <div class="bottom-logo footer-mark-deferred">
          <img class="bottom-logo-base" src="assets/temporary-logo-white.svg" alt="Logo" width="36" height="36" decoding="async">
          <span class="bottom-logo-layer bottom-logo-layer-a" aria-hidden="true"></span>
          <span class="bottom-logo-layer bottom-logo-layer-b" aria-hidden="true"></span>
          <span class="bottom-logo-layer bottom-logo-layer-c" aria-hidden="true"></span>
        </div>
        <div class="site-legal" aria-label="Legal">
          <span class="site-legal-mark"><span class="site-legal-symbol" aria-hidden="true">&copy;</span><span class="site-legal-copy" data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span></span>
          <span class="site-legal-sep" aria-hidden="true">&bull;</span>
          <a class="site-legal-link" href="/privacy.html">
            <span class="site-legal-link-line" aria-hidden="true"></span>
            <span class="site-legal-link-label" data-i18n="privacyLink">Privacy Policy</span>
          </a>
        </div>
        <div class="about-scroll-indicator" aria-hidden="true">
          <span class="about-scroll-indicator-label">Scroll</span>
          <span class="about-scroll-indicator-track"></span>
          <span class="about-scroll-indicator-thumb"></span>
          <span class="about-scroll-indicator-progress">00</span>
        </div>
        <p class="corner-text corner-text-right corner-text-deferred" data-i18n="footerPage">MORE CASES</p>
        <div class="about-hero-copy" aria-hidden="true">
          <div class="about-hero-heading">
            <p class="home-mobile-kicker" data-i18n="mobileAboutKicker">Cases</p>
            <h2 class="about-hero-title">
              <span class="about-hero-title-base" data-i18n="mobileAboutTitle">MORE CASES</span>
              <span class="about-hero-title-layer about-hero-title-layer-a" aria-hidden="true" data-i18n="mobileAboutTitle">MORE CASES</span>
              <span class="about-hero-title-layer about-hero-title-layer-b" aria-hidden="true" data-i18n="mobileAboutTitle">MORE CASES</span>
              <span class="about-hero-title-layer about-hero-title-layer-c" aria-hidden="true" data-i18n="mobileAboutTitle">MORE CASES</span>
            </h2>
          </div>
        </div>
      `,route:"progressAndCases",path:"/progress-and-cases.html",aliases:["/progress-and-cases.html"],title:"MORE CASES",bodyClass:"about-page about-theme-light progress-and-cases-page",page:`
        <div class="page-shell">
          <div class="about-scroll-shell">
            <div class="about-mobile-planet-hero" aria-hidden="true"></div>
            <main class="about-layout">
              <aside class="about-rail" aria-hidden="true">
                <div class="about-rail-word" data-i18n="mobileAboutTitle">END-TO-END</div>
                <div class="about-rail-bar"></div>
              </aside>

              <section class="about-content">
                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="introKicker">Viral Content Studio</span>
                    <span class="about-story-year" data-i18n="introYear">2026-</span>
                  </div>
                  <h1 class="glitch-heading" data-text="CONTENT PRODUCTION MANAGEMENT PLATFORM">
                    <span class="glitch-heading-muted" data-i18n="waitForIt">(AI-DRIVEN)</span>
                    <span class="glitch-heading-line" data-i18n="introTitleLine1">CONTENT PRODUCTION</span>
                    <span class="glitch-heading-line" data-i18n="introTitleLine2">MANAGEMENT PLATFORM</span>
                  </h1>
                  <div class="body-copy">
                    <p data-i18n="introBody">Viral Content Studio helps teams turn saved posts into campaigns that promote their products. Creators can analyze top-performing posts, schedule projects, assign tasks, and quickly find the product assets they need. With AI templates, they can turn product images into campaign visuals and short videos. (Ongoing improvements)</p>
                  </div>
                  <figure class="studio-preview">
                    <div class="about-audit-preview" style="aspect-ratio: 2504 / 1309; --preview-image: url('assets/cache-v1/62a2f2547dc8a7ea4dd2/assets/portfolio/mmhc/viral-content-studio.webp'); --preview-mobile: url('assets/cache-v1/62a2f2547dc8a7ea4dd2/assets/portfolio/mmhc/viral-content-studio-mobile.webp')">
                      <img src="assets/cache-v1/62a2f2547dc8a7ea4dd2/assets/portfolio/mmhc/viral-content-studio.webp" srcset="assets/cache-v1/62a2f2547dc8a7ea4dd2/assets/portfolio/mmhc/viral-content-studio-mobile.webp 960w, assets/cache-v1/62a2f2547dc8a7ea4dd2/assets/portfolio/mmhc/viral-content-studio.webp 2504w" sizes="(max-width: 480px) 95vw, (max-width: 991px) 92vw, 75vw" alt="PSYLOS1 Content Studio showing saved Instagram posts organized by category" width="2504" height="1309" loading="lazy" decoding="async">
                    </div>
                    <figcaption class="expansion-page-nav studio-actions">
                      <a href="http://192.168.1.2:8089/" target="_blank" rel="noopener noreferrer" aria-label="Open Viral Content Studio">Open Viral Content Studio &gt;</a>
                      <a href="platform/index.html?lang=en" target="_blank" rel="noopener noreferrer">View Feature Examples &gt;</a>
                    </figcaption>
                  </figure>
                </article>
<article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker">MA WORLD</span>
                    <span class="about-story-year">2026-</span>
                  </div>
                  <h2 class="glitch-heading" data-text="MA WORLD PROJECT PLAN">
                    <span class="glitch-heading-muted">(IP)</span>
                    <span class="glitch-heading-line">MA WORLD</span>
                    <span class="glitch-heading-line">PROJECT PLAN</span>
                  </h2>
                  <div class="body-copy">
                    <p>MA WORLD uses generative AI to curate stories and products inspired by East Asian underground subcultures. At its center are two virtual siblings, a brother and sister with distinct personalities, interests and ways of dressing. Their story unfolds on Instagram, where followers can discover products sold through the project's own online store. Once the team confirms that the stories attract an audience and lead to sales, it plans to explore brand partnerships, character merchandise, licensing and interactive entertainment.</p>
                  </div>
                  <figure class="studio-preview">
                    <div class="about-audit-preview" style="aspect-ratio: 2101 / 1182; --preview-image: url('assets/cache-v1/4a659e4478af3b3f2b5d/assets/portfolio/ma-world/cover.webp'); --preview-mobile: url('assets/cache-v1/4a659e4478af3b3f2b5d/assets/portfolio/ma-world/cover-mobile.webp')">
                      <img src="assets/cache-v1/4a659e4478af3b3f2b5d/assets/portfolio/ma-world/cover.webp" srcset="assets/cache-v1/4a659e4478af3b3f2b5d/assets/portfolio/ma-world/cover-mobile.webp 960w, assets/cache-v1/4a659e4478af3b3f2b5d/assets/portfolio/ma-world/cover.webp 2101w" sizes="(max-width: 480px) 95vw, (max-width: 991px) 92vw, 75vw" alt="MA WORLD project plan cover featuring the two virtual siblings against a lime background" width="2101" height="1182" decoding="async">
                    </div>
                    <figcaption class="expansion-page-nav studio-actions ma-world-actions">
                      <a href="/assets/portfolio/ma-world/" data-native-link aria-label="Open MA WORLD">Open MA WORLD &gt;</a>
                      <a href="https://www.instagram.com/maw0r1d/" target="_blank" rel="noopener noreferrer" aria-label="Open INS · MAw0r1d on Instagram">Open INS · MAw0r1d &gt;</a>
                      <a href="https://www.instagram.com/mawardobe/" target="_blank" rel="noopener noreferrer" aria-label="Open INS · MA Wardrobe on Instagram">Open INS · MA Wardrobe &gt;</a>
                    </figcaption>
                  </figure>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="secondStoryKicker">COMPLIANCE</span>
                    <span class="about-story-year">2026-</span>
                  </div>
                  <h2 class="glitch-heading" data-text="A WORKSPACE FOR THE ENTIRE PHOTO SHOOT">
                    <span class="glitch-heading-muted">(IN FOCUS)</span>
                    <span class="glitch-heading-line">A WORKSPACE FOR</span>
                    <span class="glitch-heading-line">THE ENTIRE PHOTO SHOOT</span>
                  </h2>
                  <div class="body-copy">
                    <p>Light Mirror brings photographers, stylists, and clients into one workspace. Before the shoot, the team can link visual references and wardrobe details to each shot. Afterward, photographers can compare edits side by side and send their picks to the client for review. Light Mirror saves the approved version for delivery, so the photographer can keep exploring other edits. (Ongoing improvements)</p>
                  </div>
                  <figure class="studio-preview">
                    <div class="about-audit-preview" style="aspect-ratio: 2514 / 1316; --preview-image: url('assets/cache-v1/37561c75f76997e61fbb/assets/portfolio/light-mirror/workspace.webp'); --preview-mobile: url('assets/cache-v1/37561c75f76997e61fbb/assets/portfolio/light-mirror/workspace-mobile.webp')">
                      <img src="assets/cache-v1/37561c75f76997e61fbb/assets/portfolio/light-mirror/workspace.webp" srcset="assets/cache-v1/37561c75f76997e61fbb/assets/portfolio/light-mirror/workspace-mobile.webp 960w, assets/cache-v1/37561c75f76997e61fbb/assets/portfolio/light-mirror/workspace.webp 2514w" sizes="(max-width: 480px) 95vw, (max-width: 991px) 92vw, 75vw" alt="Light Mirror workspace showing the shoot schedule, contact sheet and project progress" width="2514" height="1316" loading="lazy" decoding="async">
                    </div>
                    <figcaption class="expansion-page-nav studio-actions">
                      <a href="assets/portfolio/light-mirror/demo/" target="_blank" rel="noopener noreferrer" aria-label="Open Light Mirror">Open Light Mirror &gt;</a>
                      <a href="assets/portfolio/light-mirror/promo.mp4" target="_blank" rel="noopener noreferrer">Watch video &gt;</a>
                    </figcaption>
                  </figure>
                </article>

                <nav class="project-explore-nav" aria-label="Page navigation">
                  <a class="project-explore-link project-explore-link-prev" href="/hoood.html" data-route-link="hoood">PSYLOS1</a>
                  <a class="project-explore-link project-explore-link-next" href="/contact.html" data-route-link="contact">CONTACT</a>
                </nav>
              </section>
            </main>
            <footer class="site-mobile-footer">
            <img src="assets/t-mark-white.svg" alt="COSMIC TALENTER" width="44" height="44" decoding="async">
            <div class="home-mobile-footer-bottom">
              <p><span class="home-mobile-copyright-symbol">&copy;</span><span data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span> <span class="home-mobile-footer-sep" aria-hidden="true">&bull;</span> <a class="home-mobile-footer-legal" href="/privacy.html" data-i18n="privacyLink">Privacy Policy</a></p>
              <button class="home-mobile-top" type="button" data-home-back-top aria-label="Back to top">
                <span aria-hidden="true"></span>
              </button>
            </div>
            </footer>
          </div>
        </div>
      `},window.SiteContent.translations.en.progressAndCases={footerPage:"MORE CASES",waitForIt:"(AI-DRIVEN)",mobileAboutTitle:"MORE CASES",introKicker:"Viral Content Studio",secondStoryKicker:"Light Mirror",introYear:"2026-",introTitleLine1:"CONTENT PRODUCTION",introTitleLine2:"MANAGEMENT PLATFORM",introBody:"Viral Content Studio helps teams turn saved posts into campaigns that promote their products. Creators can analyze top-performing posts, schedule projects, assign tasks, and quickly find the product assets they need. With AI templates, they can turn product images into campaign visuals and short videos. (Ongoing improvements)"},(function(){const m=window.SiteContent;if(!m||!m.routeTemplates||!m.translations)return;const b="project-page project-page-dark",O="project.css?v=ef80cb041249008d",l="#050608",r=e=>`
    <p class="corner-text corner-text-left project-corner-left corner-text-deferred" data-i18n="cornerLeft">Reach
perfection</p>
    <div class="bottom-logo footer-mark-deferred">
      <img class="bottom-logo-base" src="assets/temporary-logo-white.svg" alt="Logo" width="36" height="36" decoding="async">
      <span class="bottom-logo-layer bottom-logo-layer-a" aria-hidden="true"></span>
      <span class="bottom-logo-layer bottom-logo-layer-b" aria-hidden="true"></span>
      <span class="bottom-logo-layer bottom-logo-layer-c" aria-hidden="true"></span>
    </div>
    <div class="site-legal" aria-label="Legal">
      <span class="site-legal-mark"><span class="site-legal-symbol" aria-hidden="true">&copy;</span><span class="site-legal-copy" data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span></span>
      <span class="site-legal-sep" aria-hidden="true">&bull;</span>
      <a class="site-legal-link" href="/privacy.html">
        <span class="site-legal-link-line" aria-hidden="true"></span>
        <span class="site-legal-link-label" data-i18n="privacyLink">Privacy Policy</span>
      </a>
    </div>
    <div class="project-scroll-indicator" aria-hidden="true">
      <span class="project-scroll-indicator-label">Scroll</span>
      <span class="project-scroll-indicator-track"></span>
      <span class="project-scroll-indicator-thumb"></span>
      <span class="project-scroll-indicator-progress">00</span>
    </div>
    <p class="corner-text corner-text-right project-corner-right corner-text-deferred" data-i18n="projectFooter">${o(e)}</p>
  `;function o(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function T(e,a){return[...e,a||""].join(" ").replace(/\s+/g," ").trim()}function f(e){const a=[`--project-glitch-image: url('${e.src}')`];return e.position&&(a.push(`--project-glitch-position: ${e.position}`),a.push(`--project-media-position: ${e.position}`)),e.frameWidth&&a.push(`--project-frame-max-width: ${e.frameWidth}`),o(a.join("; "))}function u(e){const a=e.titleLines||[],t=e.titleAccent||"",n=o(T(a,t)),h=e.logoSrc?`
        <span class="glitch-heading-line project-title-logo-line">
          <img
            class="project-title-logo${e.logoClass?` ${o(e.logoClass)}`:""}"
            src="${o(e.logoSrc)}"
            alt="${o(e.logoAlt||"")}"
            width="${e.logoSize?.[0]??156}"
            height="${e.logoSize?.[1]??121}"
            loading="eager"
            decoding="async"
            style="width: var(--project-title-logo-width, clamp(108px, 12vw, 156px)); height: auto; display: block;"
          >
        </span>
      `:"";return`
      <h1 class="project-contact-heading glitch-heading" data-text="${n}">
        ${h}
        ${a.map((I,_)=>{const G=`projectHeroTitleLine${_+1}`;return t&&_===a.length-1?`
              <span class="glitch-heading-line glitch-heading-line-inline">
                <span data-i18n="${G}">${o(I)}</span>
                <span class="glitch-heading-muted" data-i18n="projectHeroTitleAccent">${o(t)}</span>
              </span>
            `:`<span class="glitch-heading-line" data-i18n="${G}">${o(I)}</span>`}).join("")}
      </h1>
    `}function w(e,a){return`
      <h2 class="project-section-title glitch-heading" data-text="${o(T(e||[]))}">
        ${(e||[]).map((n,h)=>`
          <span class="glitch-heading-line" data-i18n="${a}${h+1}">${o(n)}</span>
        `).join("")}
      </h2>
    `}function p(e){if(e.portraitSrc)return`<div class="project-hero-media project-hero-media-main project-hero-responsive-video">
          <video class="project-hero-video project-glitch-media-base" controls data-lazy-play muted playsinline preload="none" aria-label="${o(e.alt)}">
            <source media="(max-width: 991px)" src="${o(e.portraitSrc)}" type="video/mp4">
            <source src="${o(e.src)}" type="video/mp4">
          </video>
        </div>`;if(e.type==="video"){const a=e.poster?` poster="${o(e.poster)}"`:"";return`
        <div class="project-hero-media project-hero-media-main project-glitch-media project-glitch-media-video">
          <div class="project-glitch-layer project-glitch-layer-a" aria-hidden="true">
            <video class="project-glitch-clone" data-lazy-play muted loop playsinline preload="none" tabindex="-1"${a}>
              <source src="${o(e.src)}" type="video/mp4">
            </video>
          </div>
          <div class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></div>
          <div class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></div>
          <div class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></div>
          <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
          <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
          <video class="project-hero-video project-glitch-media-base" data-lazy-play muted loop playsinline preload="none" aria-label="${o(e.alt||"")}"${a}>
            <source src="${o(e.src)}" type="video/mp4">
          </video>
        </div>
      `}return`
      <figure class="project-hero-media project-hero-media-main project-glitch-media project-glitch-media-image" style="${f(e)}">
        <span class="project-glitch-layer project-glitch-layer-a" aria-hidden="true"></span>
        <span class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></span>
        <span class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></span>
        <span class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></span>
        <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
        <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
        <img class="project-glitch-media-base" src="${o(e.src)}" alt="${o(e.alt||"")}" loading="eager" decoding="async">
      </figure>
    `}function S(e){return(e||[]).map((a,t)=>`
      <div class="project-stat">
        <span class="project-stat-label" data-i18n="projectStatLabel${t+1}">${o(a.label)}</span>
        <span class="project-stat-value" data-i18n="projectStatValue${t+1}">${o(a.value)}</span>
      </div>
    `).join("")}function A(e){return`<ul class="hoood-values">${e.map((a,t)=>`
          <li>
            <span class="hoood-value-mark" aria-hidden="true"></span>
            <strong data-i18n="hooodValueTitle${t+1}">${o(a.title)}</strong>
            <span data-i18n="hooodValueCopy${t+1}">${o(a.copy)}</span>
          </li>`).join("")}
        </ul>`}function D(e,a,t){return(e||[]).map((n,h)=>`
      <div class="project-detail-row">
        <span class="project-detail-label" data-i18n="${a}${h+1}">${o(n.label)}</span>
        ${n.values?A(n.values):`<span class="project-detail-value" data-i18n="${t}${h+1}">${o(n.value)}</span>`}
      </div>
    `).join("")}function U(e){if(!e||!Array.isArray(e.items)||!e.items.length)return"";if(e.systemMap)return`
        <section class="project-venues swag-system-map-section reveal-block">
          <div class="project-content-shell project-content-shell-rail">
            <div class="project-copy-column">
              <div class="project-section-head">
                <span class="project-contact-kicker" data-i18n="projectMarksKicker">${o(e.kicker)}</span>
              </div>
              <div class="swag-system-map" aria-label="${o(e.systemMap.aria||e.kicker)}">
                <div class="swag-system-orbit swag-system-orbit-top">
                  ${ie(e.systemMap.nodes.live,"swagSystemLive","swag-system-node-secondary")}
                </div>
                <div class="swag-system-connector-vertical" aria-hidden="true"></div>
                <div class="swag-system-row swag-system-row-core">
                  ${ie(e.systemMap.nodes.marketplace,"swagSystemMarketplace","swag-system-node-side")}
                  <span class="swag-system-connector swag-system-connector-horizontal" aria-hidden="true"></span>
                  ${ie(e.systemMap.nodes.core,"swagSystemCore","swag-system-node-core")}
                  <span class="swag-system-connector swag-system-connector-horizontal" aria-hidden="true"></span>
                  ${ie(e.systemMap.nodes.creator,"swagSystemCreator","swag-system-node-side")}
                </div>
                <div class="swag-system-connector-vertical" aria-hidden="true"></div>
                <div class="swag-system-row swag-system-row-support">
                  ${ie(e.systemMap.nodes.rewards,"swagSystemRewards","swag-system-node-secondary")}
                  <span class="swag-system-connector swag-system-connector-horizontal" aria-hidden="true"></span>
                  ${ie(e.systemMap.nodes.community,"swagSystemCommunity","swag-system-node-secondary")}
                  <span class="swag-system-connector swag-system-connector-horizontal" aria-hidden="true"></span>
                  ${ie(e.systemMap.nodes.swaggy,"swagSystemSwaggy","swag-system-node-secondary")}
                </div>
              </div>
            </div>
          </div>
        </section>
      `;const a=e.items.every(t=>t&&typeof t=="object"&&t.logoSrc);return`
      <section class="project-venues reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="projectMarksKicker">${o(e.kicker)}</span>
            </div>
            <div class="project-venues-grid${a?" project-venues-grid-logos-only":""}">
              ${e.items.map((t,n)=>`
                <div
                  class="project-venue-mark${t&&typeof t=="object"&&t.logoSrc?" project-venue-mark-has-logo":""}"
                  ${t&&typeof t=="object"&&t.logoSrc?`aria-label="${o(t.logoAlt||t.label||"")}"`:`data-i18n="projectMark${n+1}"`}
                >
                  ${t&&typeof t=="object"&&t.logoSrc?`
                      <img
                        class="project-venue-mark-logo${t.logoClass?` ${o(t.logoClass)}`:""}"
                        src="${o(t.logoSrc)}"
                        alt="${o(t.logoAlt||t.label||"")}"
                        loading="lazy"
                        decoding="async"
                      >
                    `:o(t&&typeof t=="object"?t.label:t)}
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </section>
    `}function M(e){return!e||!Array.isArray(e.items)||!e.items.length?"":`
      <section class="project-recognition reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="projectRecognitionKicker">${o(e.kicker)}</span>
            </div>
            <div class="project-recognition-list">
              ${e.items.map((a,t)=>`
                <article class="project-recognition-item">
                  <h3 data-i18n="projectRecognitionVenue${t+1}">${o(a.venue)}</h3>
                  <p data-i18n="projectRecognitionBody${t+1}">${o(a.body)}</p>
                  <ul>
                    ${(a.entries||[]).map((n,h)=>`
                      <li data-i18n="projectRecognitionItem${t+1}${h+1}">${o(n)}</li>
                    `).join("")}
                  </ul>
                </article>
              `).join("")}
            </div>
          </div>
        </div>
      </section>
    `}function K(e){return(e||[]).map((a,t)=>`
        <article class="project-framework-item">
          <span class="project-framework-index">${String(t+1).padStart(2,"0")}</span>
          <h3 data-i18n="projectFrameworkItem${t+1}Title">${o(a.title)}</h3>
          <p data-i18n="projectFrameworkItem${t+1}Body">${o(a.body)}</p>
        </article>
      `).join("")}function me(e,a=""){const t=e.imageClass?`${o(e.imageClass)} project-glitch-media-base`:"project-glitch-media-base";return`
      <figure class="${["project-gallery-card","project-glitch-media","project-glitch-media-image",a].filter(Boolean).join(" ")}" style="${f(e)}">
        <span class="project-glitch-layer project-glitch-layer-a" aria-hidden="true"></span>
        <span class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></span>
        <span class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></span>
        <span class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></span>
        <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
        <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
        <img class="${t}" src="${o(e.src)}" alt="${o(e.alt||"")}" loading="lazy" decoding="async">
      </figure>
    `}function J(e){return(e||[]).map(a=>{if(a.type==="demo")return`<div class="project-gallery-media-band reveal-block">
          <iframe class="project-mobile-demo" data-lazy-src="${o(a.src)}" title="${o(a.title)}" loading="lazy"></iframe>
        </div>`;if(a.layout==="pair"&&Array.isArray(a.items)&&a.items.length===2){const t=[];return a.frameWidth&&t.push(`--project-frame-max-width: ${a.frameWidth}`),`
          <div class="project-gallery-media-band project-gallery-media-band-pair reveal-block">
            <div class="project-gallery-pair-shell"${t.length?` style="${o(t.join("; "))}"`:""}>
              ${a.items.map((n,h)=>me(n,`project-gallery-card-pair project-gallery-card-pair-${h+1}`)).join("")}
            </div>
          </div>
        `}return`
        <div class="project-gallery-media-band reveal-block">
          ${me(a,"project-gallery-card-full")}
        </div>
      `}).join("")}function le(e,a="projectGalleryFocus"){return!e||!e.kicker||!e.href||!e.label?"":`
      <div class="project-gallery-focus reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-gallery-focus-nav">
              <p class="project-gallery-focus-title" data-i18n="${o(a)}Kicker">
                <span class="project-explore-link-label">${o(e.kicker)}</span>
              </p>
              <a
                class="project-explore-link project-explore-link-next project-gallery-focus-url"
                href="${o(e.href)}"
                target="_blank"
                rel="noreferrer noopener"
                data-i18n="${o(a)}Label"
              >
                <span class="project-explore-link-label">${o(e.label)}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    `}function fe(e,a="projectFortunas"){if(!e||!e.logoSrc||!Array.isArray(e.variations)||!e.variations.length)return"";const t=e.typography||{},n=h=>`
      <img
        class="project-fortunas-variation"
        src="${o(h.src)}"
        alt="${o(h.alt||"")}"
        loading="lazy"
        decoding="async"
      >
    `;return`
      <div class="project-fortunas-identity reveal-block">
        <div class="project-fortunas-logo-hero">
          <img
            src="${o(e.logoSrc)}"
            alt="${o(e.logoAlt||"")}"
            width="1000"
            height="1000"
            loading="lazy"
            decoding="async"
          >
        </div>

        <span class="project-brand-divider" aria-hidden="true"></span>

        <section class="project-fortunas-variations">
          <p class="project-brand-label" data-i18n="${o(a)}VariationLabel">${o(e.variationLabel||"01. Logo variations")}</p>
          <div class="project-fortunas-variation-grid">
            ${e.variations.map(n).join("")}
          </div>
        </section>

        <span class="project-brand-divider" aria-hidden="true"></span>

        <section class="project-fortunas-type">
          <p class="project-brand-label" data-i18n="${o(a)}TypographyLabel">${o(t.label||"02. Typography")}</p>
          <div class="project-brand-type-grid">
            <div class="project-brand-type-sample" aria-hidden="true">Aa</div>
            <div class="project-brand-type-specimen">
              <p class="project-brand-type-name" data-i18n="${o(a)}Typeface">${o(t.typeface||"Averia Serif")}</p>
              <p class="project-brand-type-letters" aria-label="${o(t.typeface||"Averia Serif")} alphabet sample">
                ABCDEFGHIJKLMN<br>
                OPQRSTUVWXYZ<br>
                0123456789
              </p>
              <p class="project-brand-type-meta">
                <span data-i18n="${o(a)}Weight">${o(t.weight||"Regular")}</span>
                <span data-i18n="${o(a)}Case">${o(t.caseLabel||"All caps")}</span>
              </p>
            </div>
          </div>
        </section>
      </div>
    `}function ie(e,a,t){return`
      <article class="swag-system-node ${t}">
        <h3 data-i18n="${a}Title">${o(e.title)}</h3>
        <p data-i18n="${a}Body">${o(e.body)}</p>
      </article>
    `}function de(e,a="projectOrchard"){if(!e||!e.logoSrc)return"";const t=e.typography||{};return`
      <div class="project-fortunas-identity project-orchard-identity reveal-block">
        <div class="project-fortunas-logo-hero project-orchard-logo-hero">
          <img
            class="project-orchard-logo"
            src="${o(e.logoSrc)}"
            alt="${o(e.logoAlt||"")}"
            width="1000"
            height="1000"
            loading="lazy"
            decoding="async"
          >
        </div>

        <span class="project-brand-divider" aria-hidden="true"></span>

        <section class="project-fortunas-type project-orchard-type">
          <p class="project-brand-label" data-i18n="${o(a)}TypographyLabel">${o(t.label||"01. Typography")}</p>
          <div class="project-brand-type-grid">
            <div class="project-brand-type-sample" aria-hidden="true">Aa</div>
            <div class="project-brand-type-specimen">
              <p class="project-brand-type-name" data-i18n="${o(a)}Typeface">${o(t.typeface||"Cormorant Garamond")}</p>
              <p class="project-brand-type-letters" aria-label="${o(t.typeface||"Cormorant Garamond")} alphabet sample">
                ABCDEFGHIJKLMN<br>
                OPQRSTUVWXYZ<br>
                0123456789
              </p>
              <p class="project-brand-type-meta">
                <span data-i18n="${o(a)}Weight">${o(t.weight||"Bold")}</span>
                <span data-i18n="${o(a)}Case">${o(t.caseLabel||"Title case / uppercase")}</span>
              </p>
            </div>
          </div>
        </section>
      </div>
    `}function L(e){if(!e||!e.iconSrc||!e.wordmarkSrc)return"";const a=e.typography||{};return`
      <div class="project-brand-identity reveal-block">
        <div class="project-brand-wordmark-hero">
          <img
            src="${o(e.wordmarkSrc)}"
            alt="${o(e.wordmarkAlt||"")}"
            width="976"
            height="111"
            loading="lazy"
            decoding="async"
          >
        </div>

        <span class="project-brand-divider" aria-hidden="true"></span>

        <div class="project-brand-grid">
          <section class="project-brand-cell project-brand-cell-icon">
            <p class="project-brand-label" data-i18n="projectBrandIdentityIconLabel">${o(e.iconLabel||"01. Icon")}</p>
            <img
              class="project-brand-icon"
              src="${o(e.iconSrc)}"
              alt="${o(e.iconAlt||"")}"
              width="153"
              height="152"
              loading="lazy"
              decoding="async"
            >
          </section>

          <section class="project-brand-cell project-brand-cell-wordmark">
            <p class="project-brand-label" data-i18n="projectBrandIdentityWordmarkLabel">${o(e.wordmarkLabel||"02. Wordmark")}</p>
            <img
              class="project-brand-wordmark"
              src="${o(e.wordmarkSrc)}"
              alt="${o(e.wordmarkAlt||"")}"
              width="976"
              height="111"
              loading="lazy"
              decoding="async"
            >
          </section>
        </div>

        <span class="project-brand-divider" aria-hidden="true"></span>

        <section class="project-brand-typography">
          <p class="project-brand-label" data-i18n="projectBrandIdentityTypographyLabel">${o(a.label||"03. Typography")}</p>
          <div class="project-brand-type-grid">
            <div class="project-brand-type-sample" aria-hidden="true">Aa</div>
            <div class="project-brand-type-specimen">
              <p class="project-brand-type-name" data-i18n="projectBrandIdentityTypeface">${o(a.typeface||"Adobe Devanagari")}</p>
              <p class="project-brand-type-letters" aria-label="${o(a.typeface||"Adobe Devanagari")} alphabet sample">
                ABCDEFGHIJKLMN<br>
                OPQRSTUVWXYZ<br>
                0123456789
              </p>
              <p class="project-brand-type-meta">
                <span data-i18n="projectBrandIdentityWeight">${o(a.weight||"Regular")}</span>
                <span data-i18n="projectBrandIdentityCase">${o(a.caseLabel||"All caps")}</span>
              </p>
            </div>
          </div>
        </section>
      </div>
    `}function Q(e){return!e||!Array.isArray(e.icons)||!e.icons.length?"":`
      <section class="project-drinks-icons">
        <div class="project-content-shell project-content-shell-rail reveal-block">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="projectDrinksIconsKicker">${o(e.kicker)}</span>
            </div>
            <p class="project-overview-lead" data-i18n="projectDrinksIconsBody">${o(e.body)}</p>
            <div class="project-drinks-icons-grid">
              ${e.icons.map(a=>`
                <figure
                  class="project-drinks-icon"
                  aria-label="${o(a.label)}"
                  style="--icon-width: ${o(a.width)}; --icon-height: ${o(a.height)};"
                >
                  <img
                    src="${o(a.src)}"
                    alt="${o(a.label)}"
                    loading="lazy"
                    decoding="async"
                  >
                </figure>
              `).join("")}
            </div>
          </div>
        </div>
      </section>
    `}function Y(e,a,t="projectFortunas"){return e?`
      <section class="project-gallery project-fortunas-work ${t==="projectOrchard"?"project-orchard-work":"project-fortunas-row-work"}">
        <div class="project-content-shell project-content-shell-rail reveal-block">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="${o(t)}Kicker">${o(e.kicker)}</span>
            </div>
            ${$(e.intro,`${t}Intro`)}
          </div>
        </div>
        ${le(e.focus,`${t}Focus`)}
        <div class="project-gallery-media-band">
          ${e.identity&&e.identity.layout==="orchard"?de(e.identity,t):fe(e.identity,t)}
        </div>
        <div class="project-gallery-media-stack">
          ${J(a)}
        </div>
      </section>
    `:""}function E(e){return(e||[]).map((a,t)=>`
      <p data-i18n="projectOutcomeItem${t+1}">${o(a)}</p>
    `).join("")}function $(e,a="projectGalleryIntro"){return`
      <div class="project-gallery-intro">
        ${(Array.isArray(e)?e:[e]).filter(Boolean).map((n,h)=>`
          <p class="project-overview-lead" data-i18n="${o(a)}${h+1}">${o(n)}</p>
        `).join("")}
      </div>
    `}function ye(e){return!e||!Array.isArray(e.items)||!e.items.length?"":`
      <section class="project-overview project-credits reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="projectCreditsKicker">${o(e.kicker)}</span>
            </div>
            <div class="project-detail-table">
              ${D(e.items,"projectCreditLabel","projectCreditValue")}
            </div>
          </div>
        </div>
      </section>
    `}function oe(e){const a=e.previous||{href:e.href||"/#portfolio",label:e.link,i18nKey:"projectExploreLink"},t=e.next||null;return`
      <section class="project-explore reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <nav class="project-explore-nav" aria-label="Project navigation">
              <a
                class="project-explore-link project-explore-link-prev"
                href="${o(a.href)}"
                data-i18n="${o(a.i18nKey||"projectExplorePrevious")}"
              >
                <span class="project-explore-link-label">${o(a.label)}</span>
              </a>
              ${t?`
                <a
                  class="project-explore-link project-explore-link-next"
                  href="${o(t.href)}"
                  data-i18n="${o(t.i18nKey||"projectExploreNext")}"
                >
                  <span class="project-explore-link-label">${o(t.label)}</span>
                </a>
              `:""}
            </nav>
          </div>
        </div>
      </section>
    `}function k(e){return e?`
      <section class="swag-problem-solution reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              ${e.titleLines?w(e.titleLines,"swagProblemHeading"):`<span class="project-contact-kicker" data-i18n="swagProblemKicker">${o(e.kicker)}</span>`}
            </div>
            <div class="swag-problem-grid">
              <article class="swag-problem-item swag-problem-item-muted">
                <span class="swag-problem-index">01</span>
                <h3 data-i18n="swagProblemTitle">${o(e.problem.title)}</h3>
                <p data-i18n="swagProblemBody">${o(e.problem.body)}</p>
              </article>
              <article class="swag-problem-item">
                <span class="swag-problem-index">02</span>
                <h3 data-i18n="swagSolutionTitle">${o(e.solution.title)}</h3>
                <p data-i18n="swagSolutionBody">${o(e.solution.body)}</p>
              </article>
              ${e.opportunity?`<article class="swag-problem-item swag-problem-item-wide">
                <span class="swag-problem-index">03</span>
                <h3 data-i18n="swagOpportunityTitle">${o(e.opportunity.title)}</h3>
                <p data-i18n="swagOpportunityBody">${o(e.opportunity.body)}</p>
              </article>`:""}
            </div>
          </div>
        </div>
      </section>
    `:""}function N(e){return!e||!e.imageSrc?"":`
      <section class="swag-pitch-deck reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="swagPitchKicker">${o(e.kicker)}</span>
            </div>
            <p class="project-overview-lead" data-i18n="swagPitchIntro">${o(e.intro)}</p>
            ${e.siteUrl&&document.documentElement.lang==="en"?`<div class="expansion-page-nav"><a href="${o(e.siteUrl)}" target="_blank" rel="noopener noreferrer">Open PARDX.AI website &gt;</a></div>`:""}
          </div>
        </div>
        <div class="swag-pitch-media-band">
          <figure class="swag-pitch-frame">
            <img src="${o(e.imageSrc)}"${e.mobileImageSrc?` srcset="${o(e.mobileImageSrc)} 960w, ${o(e.imageSrc)} ${e.imageWidth}w" sizes="(max-width: 991px) 94vw, 85vw"`:""} alt="${o(e.imageAlt||e.kicker)}" width="${Number(e.imageWidth)||1920}" height="${Number(e.imageHeight)||840}" fetchpriority="high" decoding="async">
          </figure>
        </div>
      </section>
    `}function se(e){return!e||!e.imageSrc?"":`
      <section class="swag-app-screens reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="swagAppScreensKicker">${o(e.kicker)}</span>
            </div>
            <p class="project-overview-lead" data-i18n="swagAppScreensIntro">${o(e.intro)}</p>
          </div>
        </div>
        <div class="swag-app-screens-media-band">
          <figure class="swag-app-screens-frame">
            <img src="${o(e.imageSrc)}" alt="${o(e.imageAlt||e.kicker)}" width="${Number(e.imageWidth)||1500}" height="${Number(e.imageHeight)||2373}" loading="lazy" decoding="async">
          </figure>
        </div>
      </section>
    `}function W(e,a){return(e||[]).map((t,n)=>`
        <article class="project-framework-item">
          <span class="project-framework-index">${String(n+1).padStart(2,"0")}</span>
          <h3 data-i18n="${a}Item${n+1}Title">${o(t.title)}</h3>
          <p data-i18n="${a}Item${n+1}Body">${o(t.body)}</p>
        </article>
      `).join("")}function X(e,a){return(e||[]).map((t,n)=>{const h=`${a}${n+1}`;return`
        <section class="project-framework project-module reveal-block">
          <div class="project-content-shell project-content-shell-rail">
            <div class="project-copy-column">
              ${t.kicker?`<div class="project-section-head">
                <span class="project-contact-kicker" data-i18n="${h}Kicker">${o(t.kicker)}</span>
              </div>`:""}
              ${t.lead?`<p class="project-overview-lead project-module-lead" data-i18n="${h}Lead">${o(t.lead)}</p>`:""}
              <div class="project-framework-grid">
                ${w(t.titleLines,`${h}TitleLine`)}
                <div class="project-framework-list">
                  ${W(t.items,h)}
                </div>
              </div>
            </div>
          </div>
        </section>
      `}).join("")}function ee(e,a,t){return(e||[]).map((n,h)=>{const I=`${t}${h+1}`,_=a&&a[h]||[];return`
        <section class="project-gallery project-screen-narrative">
          <div class="project-content-shell project-content-shell-rail reveal-block">
            <div class="project-copy-column">
              <div class="project-section-head">
                <span class="project-contact-kicker" data-i18n="${I}Kicker">${o(n.kicker)}</span>
              </div>
              ${$(n.intro,`${I}Intro`)}
            </div>
          </div>
          <div class="project-gallery-media-stack">
            ${J(_)}
          </div>
        </section>
      `}).join("")}function g(e,a){return`
      <article class="swag-phone-story">
        <div class="swag-phone-frame">
          <span class="swag-phone-notch" aria-hidden="true"></span>
          <div class="swag-phone-screen">
            <div class="swag-screen-status">
              <span data-i18n="swagMobileStatus${a+1}">${o(e.status)}</span>
              <span>${a+1<10?`0${a+1}`:a+1}</span>
            </div>
            <div class="swag-screen-hero">
              <span data-i18n="swagMobileScreen${a+1}">${o(e.screen)}</span>
            </div>
            <div class="swag-screen-lines" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div class="swag-screen-action" data-i18n="swagMobileAction${a+1}">${o(e.action)}</div>
          </div>
        </div>
        <div class="swag-phone-copy">
          <span class="swag-problem-index">${a+1<10?`0${a+1}`:a+1}</span>
          <h3 data-i18n="swagMobilePhaseTitle${a+1}">${o(e.title)}</h3>
          <p data-i18n="swagMobilePhaseBody${a+1}">${o(e.body)}</p>
        </div>
      </article>
    `}function B(e,a){if(!e)return"";const t=e.number||`${a+1<10?"0":""}${a+1}`,n=a+1,h=(e.additionalImages||[]).map(G=>`
                <img hidden src="${o(G.src)}" alt="${o(G.alt)}" width="${G.width}" height="${G.height}" loading="lazy" decoding="async">`).join("");return`
      <section class="${["swag-mobile-chapter",`swag-mobile-chapter-${String(t).toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,e.imageLayout==="screenshot"?"swag-mobile-chapter-screenshot":"",e.visualSide==="right"?"swag-mobile-chapter-visual-right":"","reveal-block"].filter(Boolean).join(" ")}">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="swag-mobile-chapter-shell">
              <figure class="swag-mobile-chapter-visual"${h?' data-chapter-gallery aria-live="polite"':""}>
                <img src="${o(e.imageSrc)}"${/\/(ai-site-builder|product-angles)\.webp$/.test(e.imageSrc)?` srcset="${o(e.imageSrc.replace(".webp","-mobile.webp"))} 960w, ${o(e.imageSrc)} 2280w" sizes="(max-width: 480px) 95vw, (max-width: 991px) 92vw, 75vw"`:""} alt="${o(e.imageAlt||e.title)}" width="${Number(e.imageWidth)||1500}" height="${Number(e.imageHeight)||1125}" loading="lazy" decoding="async">${h}${h?`
                <button type="button" class="chapter-slide-prev chapter-arrow-hidden" aria-label="Previous screenshot"></button>
                <button type="button" class="chapter-slide-next" aria-label="Next screenshot"></button>`:""}
              </figure>
              <div class="swag-mobile-chapter-copy">
                <div class="project-section-head">
                  <span class="project-contact-kicker" data-i18n="swagMobileChapter${n}Number">${o(t)}</span>
                </div>
                <h3 data-i18n="swagMobileChapter${n}Title">${o(e.title)}</h3>
                <p data-i18n="swagMobileChapter${n}Body">${o(e.body)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `}function F(e){if(!e)return"";const a=e.chapters||[],t=`
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="swagMobileKicker">${o(e.kicker)}</span>
            </div>
            <div class="swag-mobile-head">
              ${w(e.titleLines,"swagMobileTitleLine")}
              ${e.intro?`<p class="project-overview-lead" data-i18n="swagMobileIntro">${o(e.intro)}</p>`:""}
            </div>
            ${e.creatorGallery?'<div class="swag-mobile-proof-grid"><creator-photo-gallery></creator-photo-gallery></div>':e.imageSrc?`
              <div class="swag-mobile-proof-grid">
                <figure class="swag-mobile-proof-frame">
                  <img src="${o(e.imageSrc)}" alt="${o(e.imageAlt||"")}" width="${Number(e.imageWidth)||1672}" height="${Number(e.imageHeight)||1101}" loading="lazy" decoding="async">
                </figure>
              </div>
            `:""}
            ${e.creatorCases?`
              <div class="project-section-head">
                <span class="project-contact-kicker" data-i18n="creatorCasesKicker">${o(e.creatorCases.kicker)}</span>
              </div>
              <div class="swag-mobile-head">
                ${w(e.creatorCases.titleLines,"creatorCasesTitleLine")}
              </div>
              <div class="swag-mobile-proof-grid creator-store-phones" data-chapter-gallery aria-label="Creator storefronts" aria-live="polite">
                ${e.creatorCases.stores.map((n,h)=>`
                  <figure${h===0?' class="store-current"':""}>
                    <div class="creator-store-phone"><div class="creator-store-screen">
                      <div class="creator-store-status" aria-hidden="true"><b>9:41</b><span>▴ ▰</span></div>
                      <creator-store-viewport><iframe data-lazy-src="${o(n.url)}" title="${o(n.name)} storefront" loading="lazy"></iframe></creator-store-viewport>
                    </div></div>
                    <figcaption><a href="${o(n.url)}" target="_blank" rel="noopener noreferrer">${o(n.name)} <span aria-hidden="true">↗</span></a></figcaption>
                  </figure>
                `).join("")}
                <button type="button" class="chapter-slide-prev chapter-arrow-hidden" aria-label="Previous storefront"></button>
                <button type="button" class="chapter-slide-next" aria-label="Next storefront"></button>
              </div>
              <creator-directory><iframe class="hoood-creator-directory" title="Creator directory" data-lazy-src="/assets/portfolio/mmhc/creators/" loading="lazy"></iframe></creator-directory>
            `:""}
          </div>
        </div>
    `;return`
      <section class="swag-mobile-experience reveal-block">
        ${e.introAfterChapters?"":t}
        ${e.conclusion?`
          <div class="project-content-shell project-content-shell-rail reveal-block swag-mobile-proof-copy">
            <div class="project-copy-column">
              <div class="project-section-head">
                <span class="project-contact-kicker" data-i18n="swagMobileConclusionKicker">00</span>
              </div>
              ${$(e.conclusion,"swagMobileConclusion")}
            </div>
          </div>
        `:""}
        ${a.map(B).join("")}
        ${e.introAfterChapters?t:""}
        ${e.showCardSwap?"<ai-card-stack></ai-card-stack>":""}
        ${se(e.appScreens)}
      </section>
    `}function Z(e,a,t){if(a&&(e[`${t}Kicker`]=a.kicker,(Array.isArray(a.intro)?a.intro:[a.intro]).forEach((n,h)=>{e[`${t}Intro${h+1}`]=n}),a.focus&&(e[`${t}FocusKicker`]=a.focus.kicker,e[`${t}FocusLabel`]=a.focus.label),a.identity)){const n=a.identity,h=n.typography||{};e[`${t}VariationLabel`]=n.variationLabel||"01. Logo variations",e[`${t}TypographyLabel`]=h.label||"02. Typography",e[`${t}Typeface`]=h.typeface||"Averia Serif",e[`${t}Weight`]=h.weight||"Regular",e[`${t}Case`]=h.caseLabel||"All caps"}}function re(e,a){a&&(a.problemSolution&&(a.problemSolution.titleLines?a.problemSolution.titleLines.forEach((t,n)=>{e[`swagProblemHeading${n+1}`]=t}):e.swagProblemKicker=a.problemSolution.kicker,e.swagProblemTitle=a.problemSolution.problem.title,e.swagProblemBody=a.problemSolution.problem.body,e.swagSolutionTitle=a.problemSolution.solution.title,e.swagSolutionBody=a.problemSolution.solution.body,a.problemSolution.opportunity&&(e.swagOpportunityTitle=a.problemSolution.opportunity.title,e.swagOpportunityBody=a.problemSolution.opportunity.body)),a.pitchDeck&&(e.swagPitchKicker=a.pitchDeck.kicker,e.swagPitchIntro=a.pitchDeck.intro),a.mobile&&(e.swagMobileKicker=a.mobile.kicker,e.swagMobileIntro=a.mobile.intro,e.swagMobileConclusionKicker="00",(Array.isArray(a.mobile.conclusion)?a.mobile.conclusion:[a.mobile.conclusion]).filter(Boolean).forEach((t,n)=>{e[`swagMobileConclusion${n+1}`]=t}),(a.mobile.titleLines||[]).forEach((t,n)=>{e[`swagMobileTitleLine${n+1}`]=t}),a.mobile.creatorCases&&(e.creatorCasesKicker=a.mobile.creatorCases.kicker,a.mobile.creatorCases.titleLines.forEach((t,n)=>{e[`creatorCasesTitleLine${n+1}`]=t})),(a.mobile.chapters||[]).forEach((t,n)=>{e[`swagMobileChapter${n+1}Number`]=t.number||`${n+1<10?"0":""}${n+1}`,e[`swagMobileChapter${n+1}Title`]=t.title,e[`swagMobileChapter${n+1}Body`]=t.body}),a.mobile.appScreens&&(e.swagAppScreensKicker=a.mobile.appScreens.kicker,e.swagAppScreensIntro=a.mobile.appScreens.intro)))}function Ee(e,a,t){(a||[]).forEach((n,h)=>{const I=`${t}${h+1}`;e[`${I}Kicker`]=n.kicker,(n.titleLines||[]).forEach((_,G)=>{e[`${I}TitleLine${G+1}`]=_}),n.lead!=null&&(e[`${I}Lead`]=n.lead),(n.items||[]).forEach((_,G)=>{e[`${I}Item${G+1}Title`]=_.title,e[`${I}Item${G+1}Body`]=_.body})})}function Ae(e,a,t){(a||[]).forEach((n,h)=>{const I=`${t}${h+1}`;e[`${I}Kicker`]=n.kicker,(Array.isArray(n.intro)?n.intro:[n.intro]).filter(Boolean).forEach((_,G)=>{e[`${I}Intro${G+1}`]=_})})}function je(e){const a={projectFooter:e.footer,projectHeroKicker:e.hero.kicker,projectHeroTitleAccent:e.hero.titleAccent||"",projectOverviewKicker:e.overview?.kicker,projectOverviewLead:e.overview?.lead,projectFrameworkKicker:e.framework?.kicker,projectOutcomeKicker:e.outcomes?.kicker,projectExploreLink:e.explore.link};if((e.hero.titleLines||[]).forEach((t,n)=>{a[`projectHeroTitleLine${n+1}`]=t}),(e.overview?.stats||[]).forEach((t,n)=>{a[`projectStatLabel${n+1}`]=t.label,a[`projectStatValue${n+1}`]=t.value}),(e.overview?.details||[]).forEach((t,n)=>{a[`projectDetailLabel${n+1}`]=t.label,t.values?t.values.forEach((h,I)=>{a[`hooodValueTitle${I+1}`]=h.title,a[`hooodValueCopy${I+1}`]=h.copy}):a[`projectDetailValue${n+1}`]=t.value}),e.marks&&Array.isArray(e.marks.items)&&e.marks.items.length&&(a.projectMarksKicker=e.marks.kicker,e.marks.items.forEach((t,n)=>{a[`projectMark${n+1}`]=t&&typeof t=="object"?t.label:t}),e.marks.systemMap&&e.marks.systemMap.nodes&&[["live","swagSystemLive"],["marketplace","swagSystemMarketplace"],["core","swagSystemCore"],["creator","swagSystemCreator"],["rewards","swagSystemRewards"],["community","swagSystemCommunity"],["swaggy","swagSystemSwaggy"]].forEach(([n,h])=>{const I=e.marks.systemMap.nodes[n];I&&(a[`${h}Title`]=I.title,a[`${h}Body`]=I.body)})),e.recognition&&Array.isArray(e.recognition.items)&&e.recognition.items.length&&(a.projectRecognitionKicker=e.recognition.kicker,e.recognition.items.forEach((t,n)=>{a[`projectRecognitionVenue${n+1}`]=t.venue,a[`projectRecognitionBody${n+1}`]=t.body,(t.entries||[]).forEach((h,I)=>{a[`projectRecognitionItem${n+1}${I+1}`]=h})})),e.gallery&&(a.projectGalleryKicker=e.gallery.kicker,a.projectGalleryIntro=Array.isArray(e.gallery.intro)?e.gallery.intro.join(" "):e.gallery.intro,(Array.isArray(e.gallery.intro)?e.gallery.intro:[e.gallery.intro]).forEach((t,n)=>{a[`projectGalleryIntro${n+1}`]=t})),e.gallery&&e.gallery.focus&&(a.projectGalleryFocusKicker=e.gallery.focus.kicker,a.projectGalleryFocusLabel=e.gallery.focus.label),Z(a,e.fortunasWork,"projectFortunas"),Z(a,e.orchardWork,"projectOrchard"),re(a,e.swag),e.mobileIntro&&re(a,{mobile:e.mobileIntro}),e.gallery&&e.gallery.brandIdentity){const t=e.gallery.brandIdentity,n=t.typography||{};a.projectBrandIdentityIconLabel=t.iconLabel||"01. Icon",a.projectBrandIdentityWordmarkLabel=t.wordmarkLabel||"02. Wordmark",a.projectBrandIdentityTypographyLabel=n.label||"03. Typography",a.projectBrandIdentityTypeface=n.typeface||"Adobe Devanagari",a.projectBrandIdentityWeight=n.weight||"Regular",a.projectBrandIdentityCase=n.caseLabel||"All caps"}return e.drinksIcons&&(a.projectDrinksIconsKicker=e.drinksIcons.kicker,a.projectDrinksIconsBody=e.drinksIcons.body),(e.framework?.titleLines||[]).forEach((t,n)=>{a[`projectFrameworkTitleLine${n+1}`]=t}),(e.framework?.items||[]).forEach((t,n)=>{a[`projectFrameworkItem${n+1}Title`]=t.title,a[`projectFrameworkItem${n+1}Body`]=t.body}),(e.outcomes?.titleLines||[]).forEach((t,n)=>{a[`projectOutcomeTitleLine${n+1}`]=t}),(e.outcomes?.items||[]).forEach((t,n)=>{a[`projectOutcomeItem${n+1}`]=t}),e.credits&&Array.isArray(e.credits.items)&&e.credits.items.length&&(a.projectCreditsKicker=e.credits.kicker,e.credits.items.forEach((t,n)=>{a[`projectCreditLabel${n+1}`]=t.label,a[`projectCreditValue${n+1}`]=t.value})),e.explore&&e.explore.previous&&(a.projectExplorePrevious=e.explore.previous.label),e.explore&&e.explore.next&&(a.projectExploreNext=e.explore.next.label),Ee(a,e.modules,"projectModule"),Ee(a,e.modulesLate,"projectModuleLate"),Ae(a,e.narratives,"projectNarrative"),a}function he(e){return`<footer class="site-mobile-footer">
    <img src="assets/${e?"t-mark-white.svg":"logo.svg"}" alt="${e?"COSMIC TALENTER":"Claudiu Angheloni logo"}" width="44" height="44" decoding="async">
    <div class="home-mobile-footer-bottom">
      <p><span class="home-mobile-copyright-symbol">&copy;</span><span data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span> <span class="home-mobile-footer-sep" aria-hidden="true">&bull;</span> <a class="home-mobile-footer-legal" href="/privacy.html" data-i18n="privacyLink">Privacy Policy</a></p>
      <button class="home-mobile-top" type="button" data-home-back-top aria-label="Back to top">
        <span aria-hidden="true"></span>
      </button>
    </div>
    </footer>`}function ne(e,a="en"){const t=e.locales[a],n=t.hero.rail||e.rail,h=t.hero.media||e.heroMedia,I=t.gallery?.media??e.gallery,_=["aiSystem","projectMmhc"].includes(e.routeId);return{route:e.routeId,path:e.path,aliases:e.aliases.slice(),bodyClass:e.bodyClass||b,pageStyle:O,title:e.title,description:e.description,themeColor:l,shell:r(t.footer),page:`
        <div class="page-shell">
          <div class="project-scroll-shell">
            <main class="project-layout">
              <section class="project-intro">
                <div class="project-contact-layout">
                  <aside class="project-contact-rail" aria-hidden="true">
                    <div class="project-contact-rail-stack">
                      <div class="project-contact-rail-word">${o(n.primary)}</div>
                      ${n.secondary?`<div class="project-contact-rail-divider"></div>
                      <div class="project-contact-rail-word project-contact-rail-word-secondary">${o(n.secondary)}</div>`:""}
                    </div>
                  </aside>

                  <section class="project-contact-content">
                    <div class="project-contact-intro reveal-block is-visible">
                      <div class="project-contact-intro-meta">
                        <span class="project-contact-kicker" data-i18n="projectHeroKicker">${o(t.hero.kicker)}</span>
                      </div>

                      ${t.hero.brandMark?`<img class="project-hero-brand-mark" src="${o(t.hero.brandMark.src)}" alt="${o(t.hero.brandMark.alt)}" width="16235" height="14305" decoding="async">`:""}
                      <div class="project-contact-stage">
                        <div class="project-contact-stage-head">
                          ${u(t.hero)}
                          <p class="project-contact-watermark" aria-hidden="true">${o(t.hero.watermark)}</p>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              </section>

              ${h?`<section class="project-hero-media-section reveal-block is-visible">
                <div class="project-hero-media-band">
                  ${p(h)}
                </div>
              </section>`:""}

              ${t.overview?`<section class="project-overview reveal-block">
                <div class="project-content-shell project-content-shell-rail">
                  <div class="project-copy-column">
                    <div class="project-section-head">
                      <span class="project-contact-kicker" data-i18n="projectOverviewKicker">${o(t.overview.kicker)}</span>
                    </div>
                    <div class="project-overview-grid">
                      <p class="project-overview-lead" data-i18n="projectOverviewLead">${o(t.overview.lead)}</p>
                      <div class="project-overview-stats">
                        ${S(t.overview.stats)}
                      </div>
                    </div>

                    <div class="project-detail-table">
                      ${D(t.overview.details,"projectDetailLabel","projectDetailValue")}
                    </div>
                  </div>
                </div>
              </section>`:""}

              ${t.overview?.media?`<div class="project-gallery-media-stack">${J(t.overview.media)}</div>`:""}
              ${F(t.mobileIntro)}
              ${k(t.swag&&t.swag.problemSolution)}

              ${U(t.marks)}

              ${M(t.recognition)}

              ${t.framework?`<section class="project-framework reveal-block">
                <div class="project-content-shell project-content-shell-rail">
                  <div class="project-copy-column">
                    <div class="project-section-head">
                      <span class="project-contact-kicker" data-i18n="projectFrameworkKicker">${o(t.framework.kicker)}</span>
                    </div>
                    <div class="project-framework-grid">
                      ${w(t.framework.titleLines,"projectFrameworkTitleLine")}
                      <div class="project-framework-list">
                        ${K(t.framework.items)}
                      </div>
                    </div>
                  </div>
                </div>
              </section>`:""}

              ${X(t.modules,"projectModule")}

              ${t.gallery?`<section class="project-gallery">
                ${t.gallery.kicker||t.gallery.intro?`<div class="project-content-shell project-content-shell-rail reveal-block">
                  <div class="project-copy-column">
                    <div class="project-section-head">
                      <span class="project-contact-kicker" data-i18n="projectGalleryKicker">${o(t.gallery.kicker)}</span>
                    </div>
                    ${$(t.gallery.intro)}
                  </div>
                </div>`:""}
                ${le(t.gallery.focus)}
                <div class="project-gallery-media-band">
                  ${L(t.gallery.brandIdentity)}
                </div>
                ${I?.length?`<div class="project-gallery-media-stack">
                  ${J(I)}
                </div>`:""}
              </section>`:""}

              ${ee(t.narratives,e.narrativeGalleries,"projectNarrative")}

              ${N(t.swag&&t.swag.pitchDeck)}

              ${X(t.modulesLate,"projectModuleLate")}

              ${Q(t.drinksIcons)}

              ${Y(t.fortunasWork,e.fortunasGallery)}
              ${Y(t.orchardWork,e.orchardGallery||e.fortunasGallery,"projectOrchard")}

              ${F(t.swag&&t.swag.mobile)}

              ${t.outcomes?`<section class="project-outcomes reveal-block">
                <div class="project-content-shell project-content-shell-rail">
                  <div class="project-copy-column">
                    <div class="project-section-head">
                      <span class="project-contact-kicker" data-i18n="projectOutcomeKicker">${o(t.outcomes.kicker)}</span>
                    </div>
                    <div class="project-outcomes-grid">
                      ${w(t.outcomes.titleLines,"projectOutcomeTitleLine")}
                      <div class="project-outcomes-list">
                        ${E(t.outcomes.items)}
                      </div>
                    </div>
                  </div>
                </div>
              </section>`:""}

              ${ye(t.credits)}

              ${oe(t.explore)}
            </main>
            ${he(_)}
          </div>
        </div>
      `}}const Ce={number:"01",title:"AI STORE BUILDER & THEMES",body:"Quickly build an online store for your brand with AI. Choose from a range of themes to give your storefront its own look.",imageLayout:"screenshot",imageSrc:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/ai-site-builder.webp",additionalImages:[{src:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/store-theme-templates.webp",alt:"Store theme picker with previews for Day Edit, Form Factor and Ridge Notes",width:2280,height:1545}],imageWidth:2280,imageHeight:1545,imageAlt:"AI site builder showing the generated NOVA storefront homepage in dark mode"},$e={number:"02",title:"AI IMAGE GENERATION",body:"Generate consistent product photos on a white background and show each item from multiple angles. Create and edit product images with one click.",imageLayout:"screenshot",imageSrc:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/product-angles.webp",imageWidth:2280,imageHeight:1545,imageAlt:"A backpack on a white background with front, angled and rotating views",additionalImages:[{src:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/product-variants.webp",alt:"Product image editor showing a blue backpack and color options for each SKU",width:2280,height:1545}],visualSide:"right"},Oe=[{routeId:"aiSystem",path:"/ai-system.html",aliases:["/ai-system.html"],title:"AI SYSTEM",description:"Explore AI tools for building storefronts, listing products, running campaigns and managing international orders.",bodyClass:"project-page project-page-dark project-page-swag",rail:{primary:"AI",secondary:"SYSTEM"},locales:{en:{footer:"GLOBAL AI OPS",hero:{rail:{primary:"GLOBAL",secondary:"AI OPS"},brandMark:{src:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/yuanbao-white.svg",alt:"Yuanbao"},kicker:"AI Site Building / Product Listing / Ad Campaigns / Store Operations / AI Agents / Creative Assets / Pricing / Campaign Delivery / Inspection Submission and Quality Reports / Email Marketing (EDM) / Theme Customization / Planning / Logistics",titleLines:["AI GROWTH","ENGINE"],titleAccent:"",watermark:"ITERATION"},swag:{pitchDeck:{kicker:"AI-powered commerce ecosystem",siteUrl:"https://preview.pardx.cn/",intro:"Creators and brands can launch and grow a global business in one place. AI helps them build storefronts, select products, create content, run ads, manage daily operations, serve customers and coordinate cross-border shipping.",imageSrc:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/commerce-ecosystem.webp",mobileImageSrc:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/commerce-ecosystem-mobile.webp",imageWidth:1920,imageHeight:1480,imageAlt:"Fourteen AI commerce screens covering storefronts, products, ads, email, operations, inspections, market research and shipping"},mobile:{kicker:"More AI tools",titleLines:["MORE AI","OPERATIONS WORKFLOWS"],intro:"Track store performance with AI dashboards, run agent workflows, submit products for inspection and receive quality reports, research new markets, and manage cross-border shipping through cloud warehouses.",introAfterChapters:!0,chapters:[Ce,$e,{number:"03",title:"AI PRODUCT LISTING & LOCAL PRICING",body:"Use AI to select products and list them in your store. Adapt product descriptions and prices to each market.",imageLayout:"screenshot",imageSrc:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/product-listings.webp",imageWidth:2280,imageHeight:1545,imageAlt:"Three product listing drafts imported from a website",additionalImages:[{src:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/localized-pricing.webp",alt:"Localized product names and selling prices for three items",width:2280,height:1545}]},{number:"4",title:"AI AD CAMPAIGNS",body:"Plan campaigns and allocate your ad budget with AI. Use performance data to refine your strategy and get more conversions from your spend. Create ad visuals and copy faster with AI assistance.",imageLayout:"screenshot",visualSide:"right",imageSrc:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/ad-planning.webp",imageWidth:2280,imageHeight:1545,imageAlt:"AI planning tools for Meta ad budgets, audiences and creative",additionalImages:[{src:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/ad-performance.webp",alt:"Campaign dashboard showing ad spend, purchases and return on ad spend",width:2280,height:1545},{src:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/ad-creative.webp",alt:"Ad editor with product imagery, copy and a backpack ad preview",width:2280,height:1545}]},{number:"5",title:"AI EMAIL SUPPORT & EDM TEMPLATES",body:"Use AI to handle customer inquiries and reply faster. Build professional marketing emails with templates for product launches, cart reminders and restock alerts.",imageLayout:"screenshot",imageSrc:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/email-support.webp",imageWidth:2280,imageHeight:1545,imageAlt:"Email support ticket for an order tracking inquiry with an AI reply assistant",additionalImages:[{src:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/email-templates.webp",alt:"Marketing email template library with launches, welcome emails and reminders",width:2280,height:1545}]},{...$e,number:"6"}],showCardSwap:!0}},explore:{link:"Explore my work",previous:{href:"/",label:"HOME"},next:{href:"/project-mmhc.html",label:"HOOOD"}}}}},{routeId:"projectMmhc",path:"/project-mmhc.html",aliases:["/projects/mmhc","/projects/mmhc/","/project-mmhc.html"],title:"HOOOD",description:"HOOOD helps creators launch their own stores, produce content with AI and source products through the Chinese supply chain.",bodyClass:"project-page project-page-dark project-page-mmhc",rail:{primary:"PROJECT",secondary:"FOUR"},locales:{en:{footer:"HOOOD",hero:{rail:{primary:"HOOOD"},logoSrc:"assets/recognition/hoood-white.svg",logoAlt:"HOOOD",logoClass:"project-title-logo-hoood",logoSize:[400,400],media:{src:"assets/portfolio/mmhc/hoood-en-landscape.mp4",portraitSrc:"assets/portfolio/mmhc/hoood-en-portrait.mp4",alt:"HOOOD Expert Distribution System"},kicker:"AI operations platform / UX strategy / EXPERT STORE PROMOTION",titleLines:["EXPERT","DISTRIBUTION","SYSTEM"],titleAccent:"(AI)",watermark:"2026-"},mobileIntro:{kicker:"AI CONTENT GENERATION SHOWCASE",titleLines:["AI-GENERATED","CREATOR LOOKS"],intro:"",creatorGallery:!0,creatorCases:{kicker:"CASE STUDIES",titleLines:["FEATURED CREATOR","CASE STUDIES"],stores:[{name:"M1KEWARDROBE",url:"https://m1kewardrobe.hoood.com/"},{name:"BEBEEPROUVETTEE",url:"https://bebeeprouvettee.hoood.com/"},{name:"SCARLETT",url:"https://scarlett.hoood.com/"}]}},overview:{media:[{type:"demo",src:"assets/portfolio/mmhc/mobile-demo/#ai-assistant",title:"HOOOD interactive mobile demo"}],kicker:"Overview",lead:"HOOOD gives creators worldwide one place to run an independent store, manage it with AI and source products from suppliers in China. Creators can quickly launch a store, select and list products, create content, run marketing campaigns and analyze sales. These tools help them earn from their content and grow their business globally.",stats:[{label:"Positioning",value:"Global distribution system for creators"},{label:"Slogan",value:"Open Your Store.Own Your Opportunity."},{label:"Vision",value:"Where creators own real commerce."}],details:[{label:"Mission",value:"Build an open AI platform creators own."},{label:"Values · The Big Three Os",values:[{title:"Open systems",copy:"An open hood, no platform lock-in."},{title:"Opportunities",copy:"Extra O, extra opportunities."},{title:"Ownership",copy:"Store, audience and brand belong to creators."}]},{label:"Scope",value:"Independent storefronts, AI assistants, AI image and video generation, AI product selection and listing, AI-powered operations analytics, smart dashboards, supply chain management, global marketing and promotion, and commission payouts."}]},swag:{problemSolution:{titleLines:["REFLECTION ON","THE CURRENT SITUATION"],problem:{title:"Turning influence into income",body:"Creators already have an audience. AI can help them use the same approach to set up stores, select products, create content and support customers. As Chinese suppliers expand abroad, creators can connect their stores to those supply chains."},solution:{title:"Operating data and emerging opportunities",body:"As creators run their stores, HOOOD is gathering a growing volume of operating data and identifying business opportunities that emerge in practice."},opportunity:{title:"An opening in overseas markets",body:"In overseas markets, creators who sell through content still lack independent stores they can run and a way to connect sales, fulfillment and settlement. Feedback from these opportunities will show how large the opening is."}}},modules:[{titleLines:["HOOOD","GROWTH PLAN"],items:[{title:"Validate the model with creators",body:"HOOOD has already signed 100 creators and helped them get started. In North America, the team is working alongside them to test the store model over a full month."},{title:"Automate store setup and operations",body:"Once the pilot validates the model, HOOOD will automate more of the work of opening and running stores to reach 500 creator stores."},{title:"Grow through creator referrals",body:"Creators will introduce other creators to HOOOD to grow the network to 5,000 stores."},{title:"Expand into new markets and categories",body:"HOOOD aims to reach 50,000 creator stores by entering more markets and offering more product categories."}]}],explore:{link:"Explore my work",previous:{href:"/ai-system.html",label:"GLOBAL AI OPS"},next:{href:"/hoood.html",label:"PSYLOS1"}}}}}];m.caseStudies=Object.create(null),Oe.forEach(e=>{m.caseStudies[e.routeId]=e,m.routeTemplates[e.routeId]=ne(e),m.translations.en[e.routeId]=je(e.locales.en)}),Object.assign(m.routeTemplates.hoood,{bodyClass:"project-page project-page-dark psy-project",pageStyle:"/psylos1.css?v=20261214-b1",shell:r(m.routeTemplates.hoood.title),page:`<div class="page-shell"><div class="project-scroll-shell"><main class="project-layout psy-reference"><section class="project-intro">
                <div class="project-contact-layout">
                  <aside class="project-contact-rail" aria-hidden="true">
                    <div class="project-contact-rail-stack">
                      <div class="project-contact-rail-word">PSYLOS1</div>
                    </div>
                  </aside>

                  <section class="project-contact-content">
                    <div class="project-contact-intro reveal-block is-visible">
                      <div class="project-contact-intro-meta">
                        <span class="project-contact-kicker">Independent retail / Supply chain / Overseas marketing</span>
                      </div>

                      <div class="project-contact-stage">
                        <div class="project-contact-stage-head">

      <h1 class="project-contact-heading glitch-heading" data-text="GLOBAL STREETWEAR PLATFORM (AI)">

        <span class="glitch-heading-line project-title-logo-line">
          <img class="project-title-logo project-title-logo-hoood" src="assets/recognition/psylos1-white.svg" alt="PSYLOS1" width="400" height="400" loading="eager" decoding="async" style="width: var(--project-title-logo-width, clamp(108px, 12vw, 156px)); height: var(--project-title-logo-width, clamp(108px, 12vw, 156px)); object-fit: contain; object-position: left center; display: block;">
        </span>

        <span class="glitch-heading-line">GLOBAL</span><span class="glitch-heading-line">STREETWEAR</span>
              <span class="glitch-heading-line glitch-heading-line-inline">
                <span>PLATFORM</span>
                <span class="glitch-heading-muted">(AI)</span>
              </span>

      </h1>

                          <p class="project-contact-watermark" aria-hidden="true">2024-</p>
                        </div>
                        <nav class="expansion-page-nav psy-demo-links" aria-label="PSYLOS1 demos">
                          <a href="/assets/psylos1/vote/" target="_blank" rel="noopener noreferrer">User Voting &gt;</a>
                          <a href="/assets/psylos1/hood/" target="_blank" rel="noopener noreferrer">HOOD: From Content to Purchase &gt;</a>
                        </nav>
                      </div>
                    </div>
                  </section>
                </div>
              </section><div class="project-hero-media-section psy-interactive-space"><div class="project-hero-media-band"><div class="project-hero-media project-hero-media-main project-hero-responsive-video" id="store-gallery" style="position:relative"><iframe data-lazy-src="/assets/store-gallery/" title="PSYLOS1 editorial gallery" style="display:block;position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div></div></div><section id="psylos-overview" class="project-overview reveal-block">
                <div class="project-content-shell project-content-shell-rail">
                  <div class="project-copy-column">
                    <div class="project-section-head">
                      <span class="project-contact-kicker">Overview</span>
                    </div>
                    <div class="project-overview-grid">
                      <p class="project-overview-lead">PSYLOS1 helps emerging streetwear brands enter overseas markets. It starts with a signature piece and works with local creators and media to show how people wear it. Shoppers can buy the piece through the PSYLOS1 store, while wholesale partners bring it to local retailers.</p>
                      <div class="project-overview-stats">

      <div class="project-stat">
        <span class="project-stat-label">Positioning</span>
        <span class="project-stat-value">Brand development and overseas retail for emerging streetwear labels.</span>
      </div>



      <div class="project-stat">
        <span class="project-stat-label">Market focus</span>
        <span class="project-stat-value">North American streetwear is the starting point for international expansion.</span>
      </div>

                      </div>
                    </div>

                    <div class="project-detail-table">


      <div class="project-detail-row">
        <span class="project-detail-label">Scope</span>
        <span class="project-detail-value">Independent retail, overseas content and advertising, brand supply and fulfilment.</span>
      </div>

      <div class="project-detail-row">
        <span class="project-detail-label">For shoppers</span>
        <span class="project-detail-value">Distinctive designs at accessible prices, discovered through styling stories and the communities that share them.</span>
      </div>

                    </div>
                  </div>
                </div>
              </section><section class="psy-module psy-store-heading"><header class="psy-retail-heading"><h2 class="project-section-title glitch-heading">PSYLOS1 / Storefront</h2></header><psy-store-preview><figure class="retail-zone retail-desktop"><div class="retail-screen"><iframe data-lazy-src="https://psylos1.com/en" loading="lazy" tabindex="0" title="PSYLOS1 desktop store"></iframe></div></figure><figure class="retail-zone retail-mobile"><div class="retail-screen"><iframe data-lazy-src="https://psylos1.com/en" loading="lazy" tabindex="-1" title="PSYLOS1 mobile store"></iframe></div></figure><button type="button" class="retail-edge edge-left" aria-label="Show desktop store"></button><button type="button" class="retail-edge edge-right" aria-label="Show mobile store"></button></psy-store-preview><div class="expansion-page-nav retail-external"><a href="https://psylos1.com/en" target="_blank" rel="noopener">Open PSYLOS1 store ↗</a></div><store-laptop id="storefront-demo" class="store-feature"><h3 class="sf-heading">Catalog &amp; Tags Demo</h3><div class="sf-frame"><video class="sf-device-film" muted playsinline loop preload="none" aria-label="Metal laptop showing the product catalog, categories and style tags" data-lazy-poster="/assets/store-features/laptop-poster.webp" src="/assets/store-features/laptop.mp4"></video></div><div class="sf-bar"><button type="button" data-index="0" aria-pressed="true">Product catalog</button><button type="button" data-index="1" aria-pressed="false">Categories &amp; tags</button><button type="button" class="sf-play" aria-label="Pause animation">Ⅱ</button></div></store-laptop><store-phones class="store-feature"><h3 class="sf-heading">Mobile</h3><div class="sf-frame"><video class="sf-device-film" muted playsinline loop preload="none" aria-label="Stacked mobile screens showing Most Loved, HOOOD, Snap and Scan, and brand browsing" data-lazy-poster="/assets/store-features/phones-poster.webp" src="/assets/store-features/phones.mp4"></video></div><div class="sf-bar"><button type="button" data-index="0" aria-pressed="true">Most Loved</button><button type="button" data-index="1" aria-pressed="false">HOOOD</button><button type="button" data-index="2" aria-pressed="false">Snap &amp; Scan</button><button type="button" data-index="3" aria-pressed="false">Brand directory</button><button type="button" class="sf-play" aria-label="Pause animation">Ⅱ</button></div></store-phones></section><section class="psy-module psy-chapter swag-mobile-experience reveal-block"><div class="project-content-shell project-content-shell-rail"><div class="project-copy-column"><div class="project-section-head"><span class="project-contact-kicker">Overseas marketing</span></div><div class="swag-mobile-head"><h2 class="project-section-title glitch-heading">Overseas content<br>and advertising</h2></div><p class="project-overview-lead">Local creators introduce a piece through styling. Paid campaigns carry the collection to new audiences and lead shoppers back to the store.</p></div></div><dolly-case data-collapsed="" aria-label="Dolly Bae overseas marketing" id="dolly-bae-case"><section class="case-pane" data-open="false" style="--cover:url(/assets/overseas-marketing/dolly-side.webp)"><button aria-controls="case-view-0" aria-expanded="false" class="case-select" type="button"><strong>Instagram</strong><span>Organic social</span></button><div aria-hidden="true" class="case-clip" inert=""><div class="case-view" id="case-view-0"><div class="ig-frame"><article class="ig-post"><iframe allowfullscreen="" class="native-frame" data-src="/assets/overseas-marketing/ig-post-2.html" title="Instagram post by psylos1_"></iframe><div class="source-caption"><div>75,644 likes  ·  55 comments<small>Snapshot · 13 Dec 2026</small></div><a href="https://www.instagram.com/p/De1uPdwzgHT/" rel="noopener noreferrer" target="_blank">Open post ↗</a></div></article><article class="ig-post" hidden=""><iframe allowfullscreen="" class="native-frame" data-src="/assets/overseas-marketing/ig-post-1.html" title="Instagram post by psylos1_"></iframe><div class="source-caption"><div>10,598 likes  ·  26 comments<small>Snapshot · 13 Dec 2026</small></div><a href="https://www.instagram.com/p/DexpTM1nD_J/?img_index=1" rel="noopener noreferrer" target="_blank">Open post ↗</a></div></article><article class="ig-post" hidden=""><iframe allowfullscreen="" class="native-frame" data-src="/assets/overseas-marketing/ig-post-0.html" title="Instagram post by psylos1_"></iframe><div class="source-caption"><div>20,632 likes  ·  44 comments<small>Snapshot · 13 Dec 2026</small></div><a href="https://www.instagram.com/p/DfzhW9zz1b0/" rel="noopener noreferrer" target="_blank">Open post ↗</a></div></article><nav aria-label="Instagram posts"><button aria-label="Previous post" data-step="-1">←</button><output aria-live="polite">1 / 3</output><button aria-label="Next post" data-step="1">→</button></nav></div></div></div></section><section class="case-pane" data-open="false" style="--cover:url(/assets/overseas-marketing/dolly-3.webp)"><button aria-controls="case-view-1" aria-expanded="false" class="case-select" type="button"><strong>Pinterest</strong><span>Paid promotion</span></button><div aria-hidden="true" class="case-clip" inert=""><div class="case-view" id="case-view-1"><div class="native-pin"><iframe allowfullscreen="" class="native-frame" data-src="https://assets.pinterest.com/ext/embed.html?id=1114922451540059141" title="Pinterest video Pin by Psylos1"></iframe><div class="source-caption"><div><strong>247,951 views</strong><span>178 saves  ·  0 comments</span><small>Snapshot · 13 Dec 2026</small></div><a href="https://ca.pinterest.com/pin/1114922451540059141/" rel="noopener noreferrer" target="_blank">Open Pin ↗</a></div></div></div></div></section><section class="case-pane" data-open="false" style="--cover:url(/assets/overseas-marketing/storefront-cover.webp)"><button aria-controls="case-view-2" aria-expanded="false" class="case-select" type="button"><strong>PSYLOS1</strong><span>Storefront</span></button><div aria-hidden="true" class="case-clip" inert=""><div class="case-view" id="case-view-2"><div class="native-shop"><iframe allowfullscreen="" class="native-frame" data-src="https://psylos1.com/en/products/dolly-bae-pink-satin-fang-heel-lace-up-heels?skuId=37381525465915392" title="PSYLOS1 official product page"></iframe><div class="source-caption"><div>Dolly Bae  ·  Pink satin fang-heel<small>Snapshot · 13 Dec 2026</small></div><a href="https://psylos1.com/en/products/dolly-bae-pink-satin-fang-heel-lace-up-heels?skuId=37381525465915392" rel="noopener noreferrer" target="_blank">Open store ↗</a></div></div></div></div></section></dolly-case></section><section class="psy-module psy-chapter swag-mobile-experience reveal-block"><div class="project-content-shell project-content-shell-rail"><div class="project-copy-column"><div class="project-section-head"><span class="project-contact-kicker">Supply network</span></div><div class="swag-mobile-head"><h2 class="project-section-title glitch-heading">Brand supply<br>and fulfilment</h2></div><p class="project-overview-lead">Brand partners bring their products and supply networks. PSYLOS1 coordinates cross-border logistics so collections can reach customers overseas.</p></div></div><supply-demo id="fulfilment-demo" aria-label="Explore the PSYLOS1 supply network">
<div class="ful-top"><span>PSYLOS1 / Supply network</span><small>Platform overview</small></div>
<div class="ful-stage" tabindex="0" aria-label="Drag or use arrow keys to explore brand partnerships, shared operations and sales channels">
<article class="ful-card ful-source"><header><small>Brand partnerships</small></header><h3>Where brands come in</h3><img class="ful-archive" src="/assets/fulfilment/brand-range.webp" alt="Jeans, a studded cap, a jacket and platform shoes from the product archive" loading="lazy" draggable="false">
<p>Independent labels bring their products and existing supply networks to PSYLOS1.</p>
<dl class="ful-roles"><div><dt>Partnership terms</dt><dd>Exclusive rights or semi-managed operations</dd></div><div><dt>Inventory</dt><dd>Brands can retain stock under the agreed terms.</dd></div></dl></article>
<article class="ful-card ful-pick"><header><small>Cross-border operations</small></header><h3>What PSYLOS1 handles</h3><img class="ful-archive" src="/assets/fulfilment/overseas-content.webp" alt="Styling photography and a PSYLOS1 promotional creative" loading="lazy" draggable="false">
<p>PSYLOS1 pools services across brands so each label can reach overseas buyers through a shared operation.</p>
<ul class="ful-services"><li>Logistics</li><li>Payments</li><li>Ad placement</li></ul></article>
<article class="ful-card ful-ship"><header><small>Overseas distribution</small></header><h3>Two routes to market</h3><img class="ful-archive" src="/assets/fulfilment/store-assortment.webp" alt="Product listings from the PSYLOS1 online store" loading="lazy" draggable="false">
<dl class="ful-roles"><div><dt>Online retail</dt><dd>The independent store takes orders directly from shoppers.</dd></div><div><dt>Wholesale</dt><dd>Wholesale partners purchase stock and distribute it through local channels.</dd></div></dl></article>
</div><nav aria-label="Supply network topics"><button type="button" aria-pressed="true">Brand partnerships</button><button type="button" aria-pressed="false">Cross-border operations</button><button type="button" aria-pressed="false">Overseas distribution</button></nav>
</supply-demo></section><section class="psy-closing" id="psylos-outlook"><div class="psy-outlook-copy"><button class="outlook-mark" type="button" aria-label="Animate the PSYLOS1 logo"><span class="mark-art"><svg aria-hidden="true" viewBox="-35 -35 953 892"><defs><g id="outlook-glyph"><path d="M18.5,438.4L0,583.58h106.04l-46.62,238.42h230.94l90.38-483.24h-222.05c-12.95,74.13-74.02,99.64-140.2,99.64Z"/><path d="M471.85,0c-124.17,0-235.48,55.06-310.84,142.1l149.27,137.64c38.17-46.93,96.36-76.91,161.57-76.91,114.97,0,208.17,93.2,208.17,208.17s-93.2,208.17-208.17,208.17c-6.48,0-12.89-.31-19.22-.89v203.27c6.37.29,12.77.45,19.22.45,226.99,0,411-184.01,411-411S698.84,0,471.85,0Z"/></g></defs><use href="#outlook-glyph" class="mark-fill"/><use href="#outlook-glyph" class="mark-dash"/></svg><svg class="mark-word" aria-hidden="true" viewBox="0 0 154 52"><defs><text id="outlook-letters" x="2" y="41" textLength="149" lengthAdjust="spacingAndGlyphs">PSYLOS1</text></defs><use class="mark-fill" href="#outlook-letters"/><use class="mark-dash" href="#outlook-letters"/></svg></span></button><span class="project-contact-kicker">Market outlook</span><h2>Bringing independent labels to North America</h2><p>PSYLOS1 starts with a signature piece. Local creators show shoppers how to wear it, while the online store and wholesale partners give emerging labels a way to reach buyers overseas.</p></div><outlook-phone role="button" tabindex="0" aria-label="Preview the PSYLOS1 store, Instagram and Pinterest"><div class="outlook-screen">
<div class="outlook-card oc-pin"><header><b>Pinterest</b></header><img src="/assets/overseas-marketing/dolly-3.webp" alt="Pink satin fang-heel campaign Pin" loading="lazy"><footer>Pink Satin Fang-Heel</footer></div>
<div class="outlook-card oc-ins"><header><b>Instagram</b><span>psylos1_</span></header><img src="/assets/outlook-instagram.webp" alt="PSYLOS1 editorial styling photograph" loading="lazy"><footer>psylos1_</footer></div>
<div class="outlook-card oc-store"><img src="/assets/outlook-store.webp" alt="PSYLOS1 mobile shop showing the product grid and category navigation" loading="lazy"></div>
<div class="outlook-lid"><img src="/assets/recognition/psylos1-white.svg" alt="PSYLOS1"></div>
</div></outlook-phone></section>
      <section class="project-explore reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <nav class="project-explore-nav" aria-label="Project navigation">
              <a class="project-explore-link project-explore-link-prev" href="/project-mmhc.html" data-route-link="projectMmhc">HOOOD</a>
              <a class="project-explore-link project-explore-link-next" href="/progress-and-cases.html" data-route-link="progressAndCases">MORE CASES</a>
            </nav>
          </div>
        </div>
      </section>
    </main>`+he(!0)+"</div></div>"})})();class StorePreview extends HTMLElement{connectedCallback(){import("/assets/store-features/motion.js"),import("/assets/overseas-marketing/case.js"),import("/assets/fulfilment/demo.js"),import("/assets/outlook.js"),import("/assets/scroll-focus.js"),this.mobileLayout=matchMedia("(max-width: 991px)"),this.sizing=new ResizeObserver(l=>{for(const{target:r,contentRect:o}of l){if(!o.width)continue;const T=r.querySelector("iframe"),f=r.closest(".retail-mobile")?390:1280,u=o.width/f;T.style.width=f+"px",T.style.height=o.height/u+"px",T.style.transform="scale("+u+")"}}),this.querySelectorAll(".retail-screen").forEach(l=>this.sizing.observe(l));const b=l=>{this.dataset.featured=l;for(const r of this.querySelectorAll(".retail-zone"))r.inert=this.mobileLayout.matches||!r.classList.contains("retail-"+l),r.querySelector("iframe").tabIndex=r.inert?-1:0};let O=null;this.syncPreviewMode=()=>{O=null,this.querySelectorAll("[data-wheel-active]").forEach(l=>l.removeAttribute("data-wheel-active")),b("desktop")},this.syncPreviewMode(),this.mobileLayout.addEventListener("change",this.syncPreviewMode),this.onpointerdown=l=>{!this.mobileLayout.matches||!l.isPrimary||l.button!==0||(O={id:l.pointerId,x:l.clientX,y:l.clientY},l.target.setPointerCapture(l.pointerId))},this.onpointerup=l=>{if(O?.id!==l.pointerId)return;const r=l.clientX-O.x,o=l.clientY-O.y;O=null,Math.abs(r)>=40&&Math.abs(r)>Math.abs(o)*1.2&&b(r<0?"mobile":"desktop")},this.onlostpointercapture=l=>{O?.id===l.pointerId&&(O=null)};for(const l of this.querySelectorAll(".retail-edge")){const r=()=>b(l.classList.contains("edge-left")?"desktop":"mobile");l.onpointerenter=o=>{!this.mobileLayout.matches&&o.pointerType==="mouse"&&r()},l.onclick=r}}disconnectedCallback(){this.sizing.disconnect(),this.mobileLayout.removeEventListener("change",this.syncPreviewMode)}}customElements.define("psy-store-preview",StorePreview),(function(){function m({uiInner:b,pageRoot:O,starsCanvas:l,starsContext:r,globeRoot:o,reducedMotionQuery:T,contactEmail:f,placeholderLinks:u,menuFocusableSelector:w}){let p=null;const S=new Map;let A=0;function D(){return!!(T&&T.matches)}function U(){return new Promise(k=>{if(document.readyState==="complete"){k();return}window.addEventListener("load",()=>k(),{once:!0})})}function M(k,N,se){let W=0;return Promise.race([k.finally(()=>{W&&(window.clearTimeout(W),W=0)}),new Promise(X=>{W=window.setTimeout(()=>{W=0,typeof se=="function"&&se(),X()},N)})])}function K(k){if(!k||k==="#")return!0;try{const N=new URL(k,window.location.href);return u.has(N.origin+`${N.pathname.endsWith("/")?N.pathname:`${N.pathname}/`}`)}catch{return!1}}function me(k,N,se="Link coming soon"){if(k){if(N){k.setAttribute("aria-disabled","true"),k.dataset.placeholderLink="true",k.title=se;return}k.removeAttribute("aria-disabled"),k.removeAttribute("title"),delete k.dataset.placeholderLink}}function J(k,N){document.querySelectorAll(k).forEach(se=>{const W=se.getAttribute("href"),X=K(W);me(se,X,N)})}function le(k){if(!k||k==="#")return!1;try{return new URL(k,window.location.href).origin===window.location.origin}catch{return!1}}function fe({name:k,email:N,phone:se,message:W}){const X=encodeURIComponent(`Contact request from ${k||"Website visitor"}`),ee=encodeURIComponent([`Name: ${k||"-"}`,`Email: ${N||"-"}`,`Phone: ${se||"-"}`,"",W||"-"].join(`
`));window.location.href=`mailto:${f}?subject=${X}&body=${ee}`}function ie(){return document.querySelector(".project-panel.is-open")}function de(){const k=ie();return k?Array.from(k.querySelectorAll(w)).filter(N=>N.hasAttribute("disabled")||N.getAttribute("aria-hidden")==="true"?!1:N.tabIndex!==-1):[]}function L(k){[b,O].forEach(N=>{N&&("inert"in N&&(N.inert=k),N.setAttribute("aria-hidden",k?"true":"false"))})}function Q(){const[k]=de();k&&k.focus()}function Y(){p=document.activeElement instanceof HTMLElement?document.activeElement:null}function E(){p&&typeof p.focus=="function"&&p.focus(),p=null}function $(){const k=()=>({x:Math.random(),y:Math.random(),radius:Math.random()>.88?Math.random()*.7+.42:Math.pow(Math.random(),2.2)*.48+.04,alpha:Math.random()>.84?Math.random()*.2+.14:Math.pow(Math.random(),1.5)*.2+.012,pulseOffset:Math.random()*Math.PI*2,twinkle:Math.random()>.65,twinkleOffset:Math.random()*Math.PI*2,twinkleSpeed:Math.random()*65e-5+.00105,twinkleStrength:Math.random()*.42+.94}),N=Array.from({length:3e3},k),se=Array.from({length:3e3},k);let W=0,X=!1,ee=!1;function g(){return document.querySelector(".project-page .project-scroll-shell")||document.querySelector(".project-page .page-shell")||document.querySelector(".page-shell")}function B(){return Math.min(window.devicePixelRatio||1,1.5)}function F(){if(!l||!r)return;const je=window.innerWidth,he=window.innerHeight,ne=B();l.width=Math.floor(je*ne),l.height=Math.floor(he*ne),l.style.width=`${je}px`,l.style.height=`${he}px`,r.setTransform(ne,0,0,ne,0,0)}function Z(je){if(!l||!r)return;const he=window.innerWidth,ne=window.innerHeight,Ce=document.body.classList.contains("project-page"),$e=Ce||document.body.classList.contains("contact-page"),Oe=Ce?g():null,e=Oe&&Oe.scrollTop||0,a=$e?se:N,t=!1;if(r.clearRect(0,0,he,ne),t){const h=r.createLinearGradient(he*.2,0,he*.88,0);h.addColorStop(0,"rgba(5,6,8,0)"),h.addColorStop(.48,"rgba(5,6,8,0.05)"),h.addColorStop(1,"rgba(5,6,8,0.24)"),r.fillStyle=h,r.fillRect(0,0,he,ne);const I=r.createLinearGradient(0,ne*.28,0,ne);I.addColorStop(0,"rgba(5,6,8,0)"),I.addColorStop(.56,"rgba(5,6,8,0.03)"),I.addColorStop(1,"rgba(5,6,8,0.11)"),r.fillStyle=I,r.fillRect(0,0,he,ne)}const n=(h,I,_,G=0)=>{if(_<-8||_>ne+8)return;const ce=.84+Math.sin(je*18e-5+h.pulseOffset+G+I*.0016)*.1,ue=h.twinkle?(Math.sin(je*h.twinkleSpeed+h.twinkleOffset+G)+1)*.5:1,Le=h.twinkle?.5-Math.cos(ue*Math.PI)*.5:1,ge=h.twinkle?1-Math.pow(1-Le,1.7):1,be=h.twinkle?Math.min(ge*h.twinkleStrength,1.72):ce,Te=Math.min(h.alpha*be*1.56,.72);if(!(Te<.002)&&(r.fillStyle=`rgba(255,255,255,${Te})`,r.beginPath(),r.arc(I,_,h.radius,0,Math.PI*2),r.fill(),h.twinkle)){const ke=Math.pow(ge,1.55)*.085;if(ke<=.002)return;r.fillStyle=`rgba(255,255,255,${ke})`,r.beginPath(),r.arc(I,_,h.radius+.8,0,Math.PI*2),r.fill()}};if(Oe){const h=Math.floor(e/ne);for(let I=h-1;I<=h+1;I+=1){const _=(I%997+997)%997,G=_*.173%1,ce=I*ne-e;for(const ue of a){const Le=(ue.x+G)%1*he,ge=ue.y*ne+ce;n(ue,Le,ge,_*.31)}}return}for(const h of a)n(h,h.x*he,h.y*ne)}function re(je){if(!X){W=0;return}Z(je),W=window.requestAnimationFrame(re)}function Ee(){X||(X=!0,F(),ee||(window.addEventListener("resize",F,{passive:!0}),ee=!0),W||(W=window.requestAnimationFrame(re)))}function Ae(){ee&&(window.removeEventListener("resize",F),ee=!1),X=!1,W&&(window.cancelAnimationFrame(W),W=0)}return{ready:Promise.resolve(),focusProjects(){return!1},returnToHome(){return!1},closeProjectPanel(){return!1},setRouteStarfieldAnchor(){},show(je,{keepStars:he=!1}={}){if(l){const ne=je||he;l.style.opacity=ne?"1":"0",l.style.visibility=ne?"visible":"hidden",ne?Ee():r&&(Ae(),r.clearRect(0,0,window.innerWidth,window.innerHeight))}o&&(o.style.opacity="0",o.style.visibility="hidden")}}}function ye(k){if(!k)return Promise.reject(new Error("Missing script src"));if(S.has(k))return S.get(k);const N=document.querySelector(`script[src="${k}"]`);if(N){const W=Promise.resolve(N);return S.set(k,W),W}const se=new Promise((W,X)=>{const ee=document.createElement("script");ee.src=k,ee.async=!0,ee.onload=()=>W(ee),ee.onerror=()=>{S.delete(k),X(new Error(`Failed to load script: ${k}`))},document.head.appendChild(ee)});return S.set(k,se),se}function oe({revealing:k=!1,markReady:N=!0,clearLoading:se=!0,hideImmediately:W=!1}={}){const X=document.body;if(X&&(k?X.classList.add("is-revealing"):X.classList.remove("is-revealing"),N&&X.classList.add("is-ready"),se&&X.classList.remove("is-loading")),!N&&!W)return;const ee=document.querySelector(".site-loader");if(!ee)return;ee.setAttribute("aria-hidden","true"),A&&(window.clearTimeout(A),A=0);const g=()=>{X.classList.contains("route-loading")||(ee.hidden=!0)};if(W){g();return}ee.hidden=!1,A=window.setTimeout(()=>{A=0,g()},700)}return{captureProjectPanelFocus:Y,configureExternalLinks:J,createHomeVisualFallback:$,finalizeSiteLoader:oe,focusFirstProjectPanelElement:Q,getActiveProjectPanel:ie,getProjectPanelFocusableElements:de,isInternalUrl:le,isPlaceholderLink:K,openContactMailto:fe,prefersReducedMotion:D,restoreProjectPanelFocus:E,setPlaceholderLinkState:me,setProjectPanelBackgroundInert:L,loadScriptOnce:ye,waitForWindowLoad:U,withTimeout:M}}window.SiteUtils={create:m}})(),(function(){function m({routeShell:b,pageRoot:O,menuTrigger:l,menuPanel:r,languageOptions:o,uiState:T,translations:f,menuFocusableSelector:u,menuCloseDuration:w,menuHomeRevealDelay:p,isPortfolioActive:S}){const A=window.matchMedia("(max-width: 991px)");let D=0,U=0,M=null,K=null;function me(){window.clearTimeout(U),document.body.classList.remove("menu-home-reveal")}function J(g){[b,O].forEach(B=>{B&&("inert"in B&&(B.inert=g),B.setAttribute("aria-hidden",g?"true":"false"))})}function le(){return r?Array.from(r.querySelectorAll(u)).filter(g=>g.hasAttribute("disabled")||g.getAttribute("aria-hidden")==="true"?!1:g.tabIndex!==-1):[]}function fe(){const[g]=le();if(g){g.focus();return}l.focus()}function ie(){const g=document.activeElement,F=(g===document.body||g===document.documentElement||r&&r.contains(g))&&M?M:null;F&&typeof F.focus=="function"&&F.focus(),M=null}function de(){return T.route&&T.route.id==="home"&&!document.body.classList.contains("home-projects-focus")&&!document.body.classList.contains("home-returning-from-focus")}function L(g,B){const F=f[g]||f.en;return{...f.en.common,...f.en[B],...F.common||{},...F[B]||{}}}function Q(){return L(T.lang,T.route?T.route.id:"home")}function Y(g=Q()){const B=document.body.classList.contains("menu-open")&&!document.body.classList.contains("menu-closing"),F=B?"Close menu":"Open menu",Z=B?g.menuClose:g.menuOpen;l.setAttribute("aria-label",Z||F);const re=b.querySelector(".corner-text-right[data-i18n], .corner-text-right [data-i18n], .contact-social-link-label[data-i18n]");re&&(re.textContent=B?g.menu:g[re.dataset.i18n]),ye()}function E(g){document.querySelectorAll("[data-i18n]").forEach(B=>{const F=B.dataset.i18n;g[F]&&(B.textContent=g[F],B.hasAttribute("data-sync-text")&&(B.dataset.text=g[F]))}),document.querySelectorAll("[data-i18n-placeholder]").forEach(B=>{const F=B.dataset.i18nPlaceholder;g[F]&&B.setAttribute("placeholder",g[F])}),document.querySelectorAll("[data-i18n-aria-label]").forEach(B=>{const F=B.dataset.i18nAriaLabel;g[F]&&B.setAttribute("aria-label",g[F])})}function $(){document.querySelectorAll(".glitch-heading").forEach(g=>{const B=Array.from(g.querySelectorAll(".glitch-heading-line")),Z=(B.length?B.map(re=>re.innerText).join(" "):g.innerText).replace(/\s+/g," ").trim();g.dataset.text=Z})}function ye(){document.querySelectorAll(".corner-text").forEach(g=>{const B=g.textContent.replace(/\r/g,"").trim();g.dataset.cornerText=B})}function oe(g){T.lang=g,document.documentElement.lang=g;const B=Q();E(B),window.SiteLocales.translateLabels(g),Y(B),W(),window.SiteLocales&&window.SiteLocales.localizeLinks(),window.SiteSeo&&T.route&&window.SiteSeo.apply(window.SiteContent.routeTemplates[T.route.id],g),$(),window.dispatchEvent(new CustomEvent("site:language-change",{detail:{lang:g}}))}function k(g){document.querySelectorAll("[data-route-link]").forEach(B=>{const F=B.dataset.routeLink,Z=S()?F==="portfolio":F===g;B.classList.toggle("is-active",Z)})}function N(g){K=typeof g=="function"?g:null}function se(g,{instant:B=!1}={}){if(window.clearTimeout(D),me(),g){K&&document.body.classList.contains("project-panel-open")&&K(),M=document.activeElement instanceof HTMLElement?document.activeElement:l,document.documentElement.classList.remove("menu-closing"),document.body.classList.remove("menu-closing"),document.documentElement.classList.add("menu-open"),document.body.classList.add("menu-open"),J(!0),l.setAttribute("aria-expanded","true"),r.setAttribute("aria-hidden","false"),Y(),requestAnimationFrame(()=>{document.body.classList.contains("menu-open")&&!document.body.classList.contains("menu-closing")&&fe()});return}const F=document.body.classList.contains("menu-open"),Z=document.body.classList.contains("menu-closing");if(B){document.documentElement.classList.remove("menu-open","menu-closing"),document.body.classList.remove("menu-open","menu-closing"),J(!1),l.setAttribute("aria-expanded","false"),r.setAttribute("aria-hidden","true"),Y(),ie();return}if(!F&&!Z){J(!1),l.setAttribute("aria-expanded","false"),r.setAttribute("aria-hidden","true"),Y(),ie();return}document.documentElement.classList.add("menu-closing"),document.body.classList.add("menu-closing"),l.setAttribute("aria-expanded","false"),r.setAttribute("aria-hidden","false"),Y(),de()&&(U=window.setTimeout(()=>{document.body.classList.contains("menu-closing")&&document.body.classList.add("menu-home-reveal")},p)),D=window.setTimeout(()=>{document.documentElement.classList.remove("menu-open","menu-closing"),document.body.classList.remove("menu-open","menu-closing"),me(),J(!1),r.setAttribute("aria-hidden","true"),ie()},w)}function W(){o.forEach(g=>{const B=g.dataset.lang===T.lang;g.classList.toggle("is-active",B),A.matches?(g.removeAttribute("aria-pressed"),g.setAttribute("aria-label",g.dataset.lang==="en"?"EN, switch to Chinese":"CN，切换到英文")):(g.setAttribute("aria-pressed",String(B)),g.setAttribute("aria-label",g.dataset.lang==="en"?"EN":"简体中文"))})}function X(){A.addEventListener("change",W),o.forEach(g=>{g.addEventListener("click",()=>{const B=A.matches&&g.dataset.lang===T.lang,F=B?o.find(re=>re!==g):g,Z=B&&document.activeElement===g;window.SiteLocales.remember(F.dataset.lang),oe(F.dataset.lang),Z&&F.focus({preventScroll:!0})})})}function ee(){const g=l.closest(".ui-inner"),B=window.matchMedia("(prefers-reduced-motion: reduce)");g.addEventListener("pointerdown",Z=>{if(!A.matches||B.matches||Z.pointerType==="mouse")return;Z.target.closest(".language-switch, .music-toggle, .menu-trigger")?.classList.add("show-control-line")},{passive:!0});const F=Z=>{Z.animationName==="mobile-control-line"&&Z.target.classList.remove("show-control-line")};g.addEventListener("animationend",F),g.addEventListener("animationcancel",F),l.addEventListener("click",()=>{const Z=document.body.classList.contains("menu-open")&&!document.body.classList.contains("menu-closing");se(!Z)}),r.addEventListener("click",Z=>{Z.target===r&&se(!1)})}return{bindLanguageOptions:X,bindMenuInteractions:ee,getMenuFocusableElements:le,setLanguage:oe,setMenuState:se,setProjectPanelCloseHandler:N,updateActiveMenu:k}}window.SiteShell={create:m}})(),(function(){async function m(l,r,o){if(l.hasAttribute("data-sliding"))return;const T=l.classList.contains("creator-store-phones");if(T&&!matchMedia("(max-width: 991px)").matches)return;const f=Array.from(l.querySelectorAll(T?":scope > figure":":scope > img")),u=f.findIndex(M=>T?M.classList.contains("store-current"):!M.hidden),w=Math.max(0,Math.min(f.length-1,u+r));if(w===u)return;const p=f[u],S=f[w],A=l.querySelector(".chapter-slide-prev"),D=l.querySelector(".chapter-slide-next");function U(M){A.classList.toggle("chapter-arrow-hidden",M===0),D.classList.toggle("chapter-arrow-hidden",M===f.length-1)}l.setAttribute("data-sliding","");try{T?(l.querySelector(".store-interactive")?.classList.remove("store-interactive"),p.classList.replace("store-current","store-outgoing"),S.classList.add("store-current")):(S.loading="eager",await S.decode(),S.hidden=!1);const M=o&&document.activeElement===o;if(U(w),M&&o.classList.contains("chapter-arrow-hidden")&&(w===0?D:A).focus({preventScroll:!0}),!window.matchMedia("(prefers-reduced-motion: reduce)").matches){const K={duration:460,easing:"cubic-bezier(.4, 0, .2, 1)"},me={transform:"translateX(0)",opacity:1};await Promise.all([p.animate([me,{transform:`translateX(${-r*36}%)`,opacity:0}],K).finished,S.animate([{transform:`translateX(${r*36}%)`,opacity:0},me],K).finished])}T?p.classList.remove("store-outgoing"):p.hidden=!0}catch{T?(S.classList.remove("store-current"),p.classList.replace("store-outgoing","store-current")):S.hidden=!0,U(u)}finally{l.removeAttribute("data-sliding")}}document.addEventListener("click",l=>{const r=l.target.closest?.("[data-chapter-gallery] > button");r&&m(r.parentElement,r.classList.contains("chapter-slide-next")?1:-1,r)}),document.addEventListener("focusin",l=>{l.target.matches?.("creator-store-viewport iframe")&&l.target.parentElement.classList.add("store-interactive")});let b=null;document.addEventListener("pointerdown",l=>{document.querySelector("creator-store-viewport.store-interactive")?.classList.remove("store-interactive");const r=l.target.closest?.(".creator-store-phones[data-chapter-gallery]");if(r&&(!matchMedia("(max-width: 991px)").matches||l.target.closest("a,button")))return;const o=r||l.target.closest?.("[data-chapter-gallery] > img:not([hidden])")?.parentElement;if(!o||!l.isPrimary||l.button!==0||o.hasAttribute("data-sliding"))return;const T=l.target.closest("creator-store-viewport");o.setPointerCapture(l.pointerId),b={gallery:o,screen:T,pointerId:l.pointerId,x:l.clientX,y:l.clientY}}),document.addEventListener("pointerup",l=>{if(!b||l.pointerId!==b.pointerId)return;const{gallery:r,screen:o,x:T,y:f}=b;b=null;const u=l.clientX-T,w=l.clientY-f;o&&Math.hypot(u,w)<7&&o.classList.add("store-interactive"),!(Math.abs(u)<52||Math.abs(u)<Math.abs(w)*1.2)&&m(r,u<0?1:-1,null)}),document.addEventListener("lostpointercapture",l=>{b?.pointerId===l.pointerId&&(b=null)}),document.addEventListener("dragstart",l=>{l.target.matches?.("[data-chapter-gallery] > img")&&l.preventDefault()});function O({getProjectPageShell:l,getAboutPageShell:r,getContactPageShell:o,waitForWindowLoad:T}){let f=null,u=null,w=null,p=null,S=null,A=null,D=0,U=0,M=null,K=0,me=!1,J=null,le=null,fe=null,ie=null,de=null,L=null,Q=null,Y=null,E=null,$=0,ye=0,oe=null,k=null,N=0,se=0,W=!1,X=!1,ee=null,g=null;const F=document.createElement("canvas").getContext("2d");function Z(i,s){if(!i)return;const{translations:c}=window.SiteContent;i.dataset.i18n=s,i.textContent=c[document.documentElement.lang]?.contact?.[s]||c.en.contact[s]}function re(i,s,c){i&&(Z(i,s),i.dataset.state=c)}async function Ee(i){try{return await i.json()}catch{return{}}}function Ae(i){return ke(i)?Math.max(window.scrollY,document.documentElement.scrollTop||0,document.body.scrollTop||0):i&&i.scrollTop||0}function je(i,s){if(ke(i)){window.scrollTo({top:s,left:0,behavior:"auto"});return}i&&(i.scrollTop=s)}function he(){return document.body.classList.contains("project-page")&&window.matchMedia&&!window.matchMedia("(min-width: 992px)").matches}function ne(){oe&&window.removeEventListener("touchstart",oe),k&&window.removeEventListener("touchmove",k),oe=null,k=null,N=0,se=0,W=!1,X=!1}function Ce(){if(ne(),!he())return;const i=()=>Ae(l());oe=s=>{if(!he()||s.touches.length!==1||document.body.classList.contains("menu-open")){W=!1;return}const c=s.touches[0];N=c.clientY,se=c.clientX,W=i()<=1},k=s=>{if(!W||X||s.touches.length!==1)return;const c=s.touches[0],y=c.clientY-N,C=Math.abs(c.clientX-se);if(i()>1||C>56){W=!1;return}y>132&&(X=!0,window.location.reload())},window.addEventListener("touchstart",oe,{passive:!0}),window.addEventListener("touchmove",k,{passive:!0})}function $e(i,s){const c=s.viewportHeight||window.innerHeight,y=Math.min(Math.max(Math.round(c*.12),72),128);switch(i.key){case"ArrowDown":return{delta:y};case"ArrowUp":return{delta:-y};case"PageDown":return{delta:Math.round(c*.78)};case"PageUp":return{delta:-Math.round(c*.78)};case"Home":return{target:0};case"End":return{target:s.maxScroll};default:return null}}function Oe(i){if(!i||!(i instanceof Element))return!1;const s=["input","textarea","select","[contenteditable='true']","[role='textbox']","[role='spinbutton']","[role='slider']","[role='combobox']","[role='listbox']"].join(",");return!!i.closest(s)}function e(i){return i.defaultPrevented||i.altKey||i.ctrlKey||i.metaKey||document.body.classList.contains("menu-open")||document.querySelector(".project-panel.is-open")?!1:!Oe(i.target)}function a(){return document.body.classList.contains("project-page")||document.body.classList.contains("about-page")?We():document.scrollingElement||document.documentElement}function t(i,s){const c=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,y=Ae(i),C=s-y;if(window.cancelAnimationFrame(U),M=i,K=s,c||Math.abs(C)<1){je(i,s),U=0;return}const R=Math.min(Math.max(Math.abs(C)*1.9,220),430),H=window.performance.now(),ae=j=>1-Math.pow(1-j,3),te=j=>{const P=Math.min((j-H)/R,1),q=ae(P);if(je(i,y+C*q),P<1){U=window.requestAnimationFrame(te);return}U=0};U=window.requestAnimationFrame(te)}function n(){me||(me=!0,window.addEventListener("keydown",i=>{if(!e(i))return;const s=a(),c=Ye(s);if(!c||c.maxScroll<=0)return;const y=$e(i,c);if(!y)return;i.preventDefault();const C=U&&M===c.root?K:c.scrollTop,R=typeof y.target=="number"?y.target:C+y.delta,H=Math.min(Math.max(R,0),c.maxScroll);t(c.root,H)},{passive:!1}))}function h(i){if(!i)return 0;const s=window.getComputedStyle(i),c=Number.parseFloat(s.fontSize)||0;let y=Number.parseFloat(s.lineHeight);if(Number.isFinite(y)||(y=c*1.2),!F)return Math.max((y-c)*.5,0);const C=s.fontStyle||"normal",R=s.fontVariant||"normal",H=s.fontWeight||"400",ae=s.fontFamily||"sans-serif";F.font=`${C} ${R} ${H} ${c}px ${ae}`,F.textBaseline="alphabetic";const te=(i.textContent||"").trim()||"H",j=F.measureText(te),P=j.fontBoundingBoxAscent||c,q=j.fontBoundingBoxDescent||c*.2,x=j.actualBoundingBoxAscent||P,Se=Math.max(y-(P+q),0)*.5+Math.max(P-x,0);return Number.isFinite(Se)?Se:0}function I(){fe&&(window.removeEventListener("resize",fe),fe=null),ie&&(window.removeEventListener("site:language-change",ie),ie=null)}function _(){const i=l();J&&i&&i.removeEventListener("scroll",J),le&&window.removeEventListener("resize",le),J=null,le=null}function G(){if(!document.body.classList.contains("about-page"))return;const i=Array.from(document.querySelectorAll(".about-story, .about-profile-services, .about-practice"));if(i.length){if(window.innerWidth<=1100){i.forEach(s=>s.style.removeProperty("--about-marker-top"));return}i.forEach(s=>{const c=s.querySelector(":scope > .about-story-intro .about-story-year"),y=s.querySelector(":scope > .glitch-heading");if(!c||!y)return;const C=s.getBoundingClientRect(),R=y.querySelector(".glitch-heading-line"),H=(R||y).getBoundingClientRect(),ae=h(R||y),te=h(c),j=H.top+ae,P=Math.max(j-C.top-te,0);s.style.setProperty("--about-marker-top",`${P.toFixed(2)}px`)})}}function ce(){if(!document.body.classList.contains("about-page")){I();return}I(),fe=()=>{requestAnimationFrame(G)},ie=()=>{requestAnimationFrame(()=>{requestAnimationFrame(G)})},window.addEventListener("resize",fe,{passive:!0}),window.addEventListener("site:language-change",ie),requestAnimationFrame(()=>{requestAnimationFrame(G)}),document.fonts&&typeof document.fonts.ready?.then=="function"&&document.fonts.ready.then(()=>{G()}),T().then(()=>{G()})}function ue(){const i=Array.from(document.querySelectorAll(".reveal-block"));if(!i.length)return;const s=document.body.classList.contains("about-page"),c=document.body.classList.contains("project-page");s&&ce(),c&&_();let y=null;function C(){const R=s&&window.matchMedia&&window.matchMedia("(max-width: 700px)").matches,H=document.body.classList.contains("project-page")?l():document.body.classList.contains("about-page")?R?null:r():null;function ae(){if(!H)return{top:0,bottom:window.innerHeight,height:window.innerHeight};const j=H.getBoundingClientRect();return{top:j.top,bottom:j.bottom,height:j.height||window.innerHeight}}function te(j){const P=ae(),q=j.getBoundingClientRect(),x=P.bottom-Math.max(P.height*(s?0:c?.3:.22),s?0:c?180:120),pe=P.top+Math.max(P.height*(s?.12:c?.1:.06),s?56:c?48:24),Se=q.top<=x&&q.bottom>=pe;return Se&&j.classList.add("is-visible"),Se}if(c){const j=i.filter(q=>!q.classList.contains("is-visible"));if(!j.length)return;const P=()=>{if(!document.body.classList.contains("project-page"))return;const q=ae(),x=q.bottom-Math.max(q.height*.18,140),pe=q.top+Math.max(q.height*.08,36),Se=H?H.scrollTop+H.clientHeight>=H.scrollHeight-64:window.scrollY+window.innerHeight>=(document.documentElement.scrollHeight||0)-64;j.forEach(Pe=>{if(Pe.classList.contains("is-visible"))return;const De=Pe.getBoundingClientRect(),dt=De.top<=x&&De.bottom>=pe,Me=Se&&De.top<q.bottom&&De.bottom>q.top;(dt||Me)&&Pe.classList.add("is-visible")}),j.every(Pe=>Pe.classList.contains("is-visible"))&&_()};J=P,le=()=>{requestAnimationFrame(P)},H&&H.addEventListener("scroll",J,{passive:!0}),window.addEventListener("resize",le,{passive:!0}),requestAnimationFrame(()=>{requestAnimationFrame(P)}),window.setTimeout(P,140);return}if(!("IntersectionObserver"in window)){i.forEach(j=>j.classList.add("is-visible")),R&&document.querySelectorAll(".about-practice-item").forEach(j=>{j.classList.add("is-visible")});return}if(y=new IntersectionObserver(j=>{j.forEach(P=>{P.isIntersecting&&(P.target.classList.add("is-visible"),y.unobserve(P.target))})},{root:H,threshold:s?.28:c?.24:.3,rootMargin:s?"0px":c?"0px 0px -26% 0px":"0px 0px -20% 0px"}),i.forEach(j=>{te(j)||y.observe(j)}),R){const j=Array.from(document.querySelectorAll(".about-practice-item"));if(!j.length)return;const P=new IntersectionObserver(q=>{q.forEach(x=>{x.isIntersecting&&(x.target.classList.add("is-visible"),P.unobserve(x.target))})},{root:null,threshold:.42,rootMargin:"0px 0px -18% 0px"});j.forEach(q=>{const x=q.getBoundingClientRect();if(x.top<=window.innerHeight*.74&&x.bottom>=window.innerHeight*.12){q.classList.add("is-visible");return}P.observe(q)})}}if(s&&document.fonts&&typeof document.fonts.ready?.then=="function"){i.forEach(R=>R.classList.remove("is-visible")),document.fonts.ready.then(()=>{document.body.classList.contains("about-page")&&requestAnimationFrame(()=>{requestAnimationFrame(C)})});return}C()}function Le(){const i=Q;de&&(window.removeEventListener("scroll",de),window.removeEventListener("resize",de),i?.removeEventListener?.("scroll",de),i?.removeEventListener?.("scrollend",de),de=null),L=null,$&&(cancelAnimationFrame($),$=0),Y&&(Y.disconnect(),Y=null),E&&(document.querySelector("[data-home-back-top]")?.removeEventListener("click",E),E=null),document.body.classList.remove("home-mobile-scrolled"),document.body.classList.remove("home-mobile-dark-zone"),document.body.classList.remove("home-mobile-globe-off"),document.body.classList.remove("home-mobile-chrome-hidden"),document.body.classList.remove("home-mobile-chrome-bar"),document.body.style.removeProperty("--home-mobile-globe-opacity"),Q=null}function ge(){ee&&(g&&g!==window?(g.removeEventListener("scroll",ee),g.removeEventListener("scrollend",ee)):(window.removeEventListener("scroll",ee),window.removeEventListener("scrollend",ee)),ee=null),g=null,document.body.classList.remove("mobile-hero-zone"),document.body.classList.remove("mobile-hero-scrolled");const i=document.getElementById("globe-root");i&&!(window.matchMedia&&window.matchMedia("(min-width: 992px)").matches)&&(i.style.removeProperty("transition"),i.style.removeProperty("opacity"),i.style.removeProperty("pointer-events"))}function be(i){if(ge(),!window.matchMedia||window.matchMedia("(min-width: 992px)").matches)return;const s=document.getElementById("globe-root");if(!s)return;let c;document.body.classList.contains("about-page")?c=window.matchMedia("(max-width: 700px)").matches?window:document.querySelector(".about-scroll-shell")||window:c=window;const y=window.innerHeight,C=Math.min(92,y*.11),H=Math.max(280,y*.42)-C;s.style.transition="opacity 120ms linear";const ae=Math.max(y*.24,160);function te(){const j=c===window?window.scrollY||0:c.scrollTop||0,P=Math.min(Math.max((j-C)/H,0),1),q=(1-P).toFixed(3);s.style.opacity=q,s.style.pointerEvents=P>=1?"none":"auto",document.body.classList.toggle("mobile-hero-scrolled",j>ae),j<y-1?document.body.classList.add("mobile-hero-zone"):document.body.classList.remove("mobile-hero-zone")}c.addEventListener("scroll",te,{passive:!0}),c.addEventListener("scrollend",te,{passive:!0}),ee=te,g=c,s.style.opacity="1",s.style.pointerEvents="auto",document.body.classList.remove("mobile-hero-scrolled"),document.body.classList.add("mobile-hero-zone")}function Te(){return document.body.classList.contains("home-page")?document.scrollingElement||document.documentElement||document.body:We()}function ke(i){return i===document.scrollingElement||i===document.documentElement||i===document.body}function Ke(i){return i.scrollTop||window.scrollY||0}function Re(){const s=document.getElementById("globe-root")?.getBoundingClientRect?.().height||0;return Math.round(s)||document.documentElement.clientHeight||window.innerHeight||1}function qe(){$||($=requestAnimationFrame(()=>{typeof L=="function"?L():$=0}))}function Ne(){const i=Array.from(document.querySelectorAll(".home-mobile-stat-value[data-count-to]"));if(!i.length)return;const s=c=>{if(c.dataset.countAnimated==="true")return;c.dataset.countAnimated="true";const y=Number.parseInt(c.dataset.countTo||"0",10),C=c.dataset.countSuffix||"",R=y>100?1250:960,H=performance.now(),ae=te=>{const j=Math.min((te-H)/R,1),P=1-Math.pow(1-j,3),q=Math.round(y*P);c.textContent=`${q}${C}`,c.style.setProperty("--stat-roll",String(j)),j<1&&requestAnimationFrame(ae)};c.textContent=C?`0${C}`:"0",requestAnimationFrame(ae)};if(!("IntersectionObserver"in window)){i.forEach(s);return}Y=new IntersectionObserver(c=>{c.forEach(y=>{y.isIntersecting&&(s(y.target),Y?.unobserve(y.target))})},{threshold:.42}),i.forEach(c=>Y.observe(c))}function xe(){if(Le(),!(document.body.classList.contains("home-page")||document.body.classList.contains("about-page")||document.body.classList.contains("contact-page")||document.body.classList.contains("project-page")))return;Q=Te();const s=document.body.classList.contains("home-page");ye=s&&(Q.scrollTop||window.scrollY)||0;const c=()=>{if($=0,!(document.body.classList.contains("home-page")||document.body.classList.contains("about-page")||document.body.classList.contains("contact-page")||document.body.classList.contains("project-page"))){Le();return}const R=Q||Te(),H=Ke(R),ae=H-ye,te=document.body.classList.contains("home-page")&&!document.body.classList.contains("portfolio-page"),j=Re(),P=te?document.querySelector(".home-mobile-projects"):null,q=P?ke(R)?P.getBoundingClientRect().top+H-88:P.offsetTop-88:Number.POSITIVE_INFINITY,x=Math.min(92,j*.11),pe=Math.max(280,j*.42),Se=Math.min(Math.max((H-x)/(pe-x),0),1),Pe=te?(1-Se).toFixed(3):"1";document.body.style.setProperty("--home-mobile-globe-opacity",Pe),document.body.classList.toggle("home-mobile-scrolled",H>Math.max(j*.24,160)),document.body.classList.toggle("home-mobile-dark-zone",te&&H>=q),document.body.classList.toggle("home-mobile-globe-off",te&&Se>=1),H<=24?(document.body.classList.remove("home-mobile-chrome-hidden"),document.body.classList.remove("home-mobile-chrome-bar")):ae>6?(document.body.classList.add("home-mobile-chrome-hidden"),document.body.classList.remove("home-mobile-chrome-bar")):ae<-4?(document.body.classList.remove("home-mobile-chrome-hidden"),document.body.classList.add("home-mobile-chrome-bar")):H>24&&!document.body.classList.contains("home-mobile-chrome-bar")&&document.body.classList.add("home-mobile-chrome-hidden"),ye=H};L=c,de=qe;const y=document.querySelector("[data-home-back-top]");y&&(E=()=>{const C=Te();C.scrollTo({top:0,behavior:"smooth"}),ke(C)&&window.scrollTo({top:0,behavior:"smooth"})},y.addEventListener("click",E)),Q&&!ke(Q)&&(Q.addEventListener("scroll",de,{passive:!0}),Q.addEventListener("scrollend",de,{passive:!0})),window.addEventListener("scroll",de,{passive:!0}),window.addEventListener("resize",de,{passive:!0}),s?c():(document.body.style.setProperty("--home-mobile-globe-opacity","1"),ye=0),Ne()}function Ze(){const i=document.querySelector(".page-shell");i&&(i.classList.remove("is-page-shell-visible"),i.classList.add("page-shell-intro-pending"),requestAnimationFrame(()=>{i.classList.remove("page-shell-intro-pending"),i.classList.add("is-page-shell-visible")}))}function Be(){document.body.classList.add("home-grid-transition"),window.setTimeout(function(){document.body.classList.remove("home-grid-transition")},300)}function Ve(){const i=[],s=document.body.classList.contains("project-page")?l():document.body.classList.contains("about-page")?r():document.querySelector(".page-shell"),c=document.getElementById("page-root"),y=document.scrollingElement||document.documentElement;return document.body.classList.contains("project-page")?([s].forEach(C=>{!C||i.includes(C)||i.push(C)}),i):document.body.classList.contains("about-page")?([s].forEach(C=>{!C||i.includes(C)||i.push(C)}),i):([s,c,y,document.documentElement,document.body].forEach(C=>{!C||i.includes(C)||i.push(C)}),i)}function We(){if(document.body.classList.contains("project-page"))return l()||document.scrollingElement||document.documentElement;if(document.body.classList.contains("about-page"))return r()||document.scrollingElement||document.documentElement;if(document.body.classList.contains("contact-page")&&o)return o()||document.scrollingElement||document.documentElement;const i=Ve();let s=null,c=0;return i.forEach(y=>{const C=y===document.documentElement?window.innerHeight:y.clientHeight,R=y.scrollHeight||0,H=Math.max(R-C,0);H>c+4&&(s=y,c=H)}),s||document.scrollingElement||document.documentElement}function Ye(i){const s=i||We(),c=i?[i]:Ve(),y=[];c.forEach(P=>{const q=P===document.documentElement||P===document.body?window.innerHeight:P.clientHeight,x=P.scrollHeight||0,pe=P===document.documentElement||P===document.body?Math.max(window.scrollY,document.documentElement.scrollTop||0,document.body.scrollTop||0):P.scrollTop,Se=Math.max(x-q,0);y.push({root:P,viewportHeight:q,scrollHeight:x,scrollTop:pe,maxScroll:Se})});const C=y.filter(P=>P.scrollTop>1&&P.maxScroll>0).sort((P,q)=>q.scrollTop-P.scrollTop);if(C.length)return C[0];const R=y.filter(P=>P.maxScroll>0).sort((P,q)=>q.maxScroll-P.maxScroll);if(R.length)return R[0];const H=y[0];if(H)return H;const ae=s===document.documentElement||s===document.body?window.innerHeight:s.clientHeight,te=s.scrollHeight||0,j=s===document.documentElement||s===document.body?Math.max(window.scrollY,document.documentElement.scrollTop||0,document.body.scrollTop||0):s.scrollTop;return{root:s,viewportHeight:ae,scrollHeight:te,scrollTop:j,maxScroll:Math.max(te-ae,0)}}function Ge(){if(!f)return;const i=r();i&&i.removeEventListener("scroll",f),Ve().forEach(s=>{s&&s!==window&&s.removeEventListener("scroll",f)}),window.removeEventListener("scroll",f),window.removeEventListener("resize",f),f=null}function et(i){T().then(()=>{requestAnimationFrame(()=>requestAnimationFrame(()=>{i===f&&i()}))})}function _e(){document.body.classList.remove("about-footer-visible"),Ge();const i=document.querySelector(".about-content > :last-child"),s=r();if(!i){document.body.classList.add("about-footer-visible");return}f=()=>{if(!document.body.classList.contains("about-page"))return;const{root:c,viewportHeight:y,scrollTop:C,scrollHeight:R}=Ye(s),H=C+y,ae=i.getBoundingClientRect(),te=c===document.documentElement||c===document.body?window.innerHeight:c.getBoundingClientRect().bottom,j=H>=R-56||ae.bottom<=te-8;document.body.classList.toggle("about-footer-visible",j)},s&&s.addEventListener("scroll",f,{passive:!0}),window.addEventListener("resize",f,{passive:!0}),et(f)}function nt(){document.body.classList.remove("contact-footer-visible"),Ge();const i=document.querySelector(".contact-form-wrap")||document.querySelector(".contact-layout");if(!i){document.body.classList.add("contact-footer-visible");return}f=()=>{if(!document.body.classList.contains("contact-page"))return;const{root:s}=Ye(),c=i.getBoundingClientRect(),y=s===document.documentElement||s===document.body?window.innerHeight:s.getBoundingClientRect().bottom,R=c.bottom<=y-150;document.body.classList.toggle("contact-footer-visible",R)},window.addEventListener("scroll",f,{passive:!0}),window.addEventListener("resize",f,{passive:!0}),et(f)}function lt(){document.body.classList.remove("project-footer-visible"),Ge();const i=document.querySelector(".project-explore");if(!i){document.body.classList.add("project-footer-visible");return}f=()=>{if(!document.body.classList.contains("project-page"))return;const{root:s,viewportHeight:c,scrollTop:y,scrollHeight:C}=Ye(),R=y+c,H=i.getBoundingClientRect(),ae=s===document.documentElement||s===document.body?window.innerHeight:s.getBoundingClientRect().bottom,te=R>=C-56||H.bottom<=ae-8;document.body.classList.toggle("project-footer-visible",te)},Ve().forEach(s=>{s&&s!==window&&s.addEventListener("scroll",f,{passive:!0})}),window.addEventListener("scroll",f,{passive:!0}),window.addEventListener("resize",f,{passive:!0}),et(f)}function ot(i){return i===document.scrollingElement||i===document.documentElement||i===document.body?window:i}function at(){return document.body.classList.contains("project-page")?{routeClass:"project-page",indicatorSelector:".project-scroll-indicator",trackSelector:".project-scroll-indicator-track",thumbSelector:".project-scroll-indicator-thumb",scrollRoot:l(),baseOpacity:.82,minThumbHeight:72,progressSelector:".project-scroll-indicator-progress"}:document.body.classList.contains("about-page")?{routeClass:"about-page",indicatorSelector:".about-scroll-indicator",trackSelector:".about-scroll-indicator-track",thumbSelector:".about-scroll-indicator-thumb",scrollRoot:r(),baseOpacity:.82,minThumbHeight:72,progressSelector:".about-scroll-indicator-progress"}:document.body.classList.contains("contact-page")?{routeClass:"contact-page",indicatorSelector:".contact-scroll-indicator",trackSelector:".contact-scroll-indicator-track",thumbSelector:".contact-scroll-indicator-thumb",scrollRoot:o?o():null,baseOpacity:.82,minThumbHeight:72,progressSelector:".contact-scroll-indicator-progress"}:null}function it(){D&&(window.clearInterval(D),D=0);const i=at();if(u){const c=i?i.scrollRoot:null;c&&ot(c).removeEventListener("scroll",u),u=null}w&&(window.removeEventListener("resize",w),w=null);const s=i?document.querySelector(i.indicatorSelector):null;s&&p&&s.removeEventListener("pointerdown",p),S&&(window.removeEventListener("pointermove",S),S=null),A&&(window.removeEventListener("pointerup",A),window.removeEventListener("pointercancel",A),A=null),p=null}function ct(){it();const i=at();if(!i)return;const{routeClass:s,indicatorSelector:c,trackSelector:y,thumbSelector:C,scrollRoot:R,baseOpacity:H,minThumbHeight:ae,progressSelector:te}=i,j=document.querySelector(c),P=j?j.querySelector(y):null,q=j?j.querySelector(C):null,x=te?document.querySelector(te):null;if(!j||!P||!q||!R)return;const pe=()=>{if(!document.body.classList.contains(s)||s==="contact-page"&&/route-pan|route-leaving/.test(document.body.className))return;const Me=R.clientHeight,Fe=R.scrollHeight||0,Je=R.scrollTop||0,ze=Math.max(Fe-Me,0),Qe=P.clientHeight;if(Qe<=0||ze<=0){j.style.opacity="0",q.style.opacity="0",q.style.height="72px",q.style.transform="translate3d(0, 0, 0)",x&&(x.textContent="00");return}j.style.opacity=String(H);const st=Math.min(Qe,Math.max(Me/Fe*Qe,ae)),rt=Math.max(Qe-st,0),Ue=Math.min(Math.max(Je/ze,0),1),tt=Math.round(rt*Ue);q.style.opacity="1",q.style.height=`${Math.round(st)}px`,q.style.transform=`translate3d(0, ${tt}px, 0)`,x&&(x.textContent=String(Math.round(Ue*100)).padStart(2,"0"))};u=pe,w=pe,p=Me=>{if(!document.body.classList.contains(s))return;Me.preventDefault();const Fe=P.getBoundingClientRect(),Je=q.getBoundingClientRect().height||72,ze=Math.max((R.scrollHeight||0)-R.clientHeight,0);if(Fe.height<=0||ze<=0)return;const Qe=q.getBoundingClientRect(),st=Me.clientY-Qe.top,rt=Ue=>{const tt=Math.max(Fe.height-Je,0);if(tt<=0){R.scrollTop=0;return}const pt=Math.min(Math.max(Ue-Fe.top-st,0),tt)/tt;R.scrollTop=pt*ze,pe()};rt(Me.clientY),S=Ue=>{Ue.preventDefault(),rt(Ue.clientY)},A=()=>{window.removeEventListener("pointermove",S),window.removeEventListener("pointerup",A),window.removeEventListener("pointercancel",A),S=null,A=null},window.addEventListener("pointermove",S,{passive:!1}),window.addEventListener("pointerup",A,{passive:!0}),window.addEventListener("pointercancel",A,{passive:!0})},ot(R).addEventListener("scroll",u,{passive:!0}),window.addEventListener("resize",w,{passive:!0}),j.addEventListener("pointerdown",p),pe();let Se=R.scrollTop||0,Pe=R.scrollHeight||0,De=R.clientHeight||0;const dt=()=>{const Me=document.body.classList.contains("contact-page");if(!document.body.classList.contains("project-page")&&!Me)return;const Fe=R.scrollTop||0,Je=R.scrollHeight||0,ze=R.clientHeight||0;(Me||Fe!==Se||Je!==Pe||ze!==De)&&(Se=Fe,Pe=Je,De=ze,pe())};D=window.setInterval(dt,50),window.setTimeout(pe,120),window.setTimeout(pe,320)}function d(){const i=()=>{!document.body.classList.contains("project-page")&&!document.body.classList.contains("about-page")&&!document.body.classList.contains("contact-page")||ct()};i(),requestAnimationFrame(()=>{requestAnimationFrame(i)}),window.setTimeout(i,120),window.setTimeout(i,420),T().then(i)}function v(){const i=document.querySelector(".title-glitch");if(!i)return;let s=0;const c=C=>{const R=i.getBoundingClientRect(),H=C.clientX-R.left,ae=C.clientY-R.top;i.style.setProperty("--mx",`${H}px`),i.style.setProperty("--my",`${ae}px`)},y=C=>{c(C),window.clearTimeout(s),i.classList.remove("is-touch-glitch"),i.offsetWidth,i.classList.add("is-touch-glitch"),s=window.setTimeout(()=>{i.classList.remove("is-touch-glitch")},920)};i.addEventListener("pointerenter",c),i.addEventListener("pointermove",c),i.addEventListener("pointerdown",y),i.addEventListener("pointerleave",()=>{i.style.removeProperty("--mx"),i.style.removeProperty("--my")})}let V=0;function z({delayed:i=!1}={}){const s=document.querySelector(".title-glitch"),c=document.querySelector(".hero-subtitle");!s||!c||([s,c].forEach(y=>{y.classList.remove("is-title-visible"),y.classList.add("title-intro-pending")}),window.clearTimeout(V),i?V=window.setTimeout(()=>{document.querySelector(".title-glitch.title-intro-pending")&&!document.body.classList.contains("home-projects-focus")&&we()},3e3):requestAnimationFrame(()=>{we()}))}function ve(){const i=document.querySelector(".globe-action");i&&(i.classList.add("globe-action-pending"),i.classList.remove("is-globe-action-visible"))}function we(){window.clearTimeout(V);const i=document.querySelector(".title-glitch"),s=document.querySelector(".hero-subtitle");!i||!s||([i,s].forEach(c=>{c.classList.remove("is-title-visible")}),i.offsetWidth,s.offsetWidth,[i,s].forEach(c=>{c.classList.remove("title-intro-pending"),c.classList.add("is-title-visible")}))}function Ie(){const i=document.querySelector(".globe-action");i&&(i.classList.remove("globe-action-pending"),i.classList.add("is-globe-action-visible"))}function Xe(){const i=document.querySelector("[data-mail-form]");if(!i||i.dataset.mailBound==="true")return;i.dataset.mailBound="true";const s=i.querySelector("[data-form-status]"),c=i.querySelector(".contact-submit"),y=c?c.querySelector(".contact-submit-label"):null;let C=0;i.addEventListener("submit",async R=>{R.preventDefault(),window.clearTimeout(C);const H=new FormData(i),ae=String(H.get("name")||"").trim(),te=String(H.get("email")||"").trim(),j=String(H.get("phone")||"").trim(),P=String(H.get("message")||"").trim(),q=String(H.get("company")||"").trim(),x=String(H.get("website")||"").trim();if(!i.reportValidity())return;let pe=!1;c&&(c.disabled=!0,c.classList.add("is-sending")),Z(y,"formSending"),re(s,"formSending","sending");try{const Se=await fetch("/api/contact",{method:"POST",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({name:ae,email:te,phone:j,message:P,company:q,website:x})}),Pe=await Ee(Se);if(!Se.ok||Pe.ok===!1){const De=Pe.error==="not_configured"?"formConfigError":"formError";re(s,De,"error");return}i.reset(),pe=!0,re(s,"formSuccess","success"),y&&(Z(y,"formSent"),C=window.setTimeout(()=>{Z(y,"send")},4200))}catch{re(s,"formError","error")}finally{c&&(c.disabled=!1,c.classList.remove("is-sending")),pe||Z(y,"send")}})}function He(){Ge(),_(),I(),ne(),Le(),ge(),it()}return{bindContactForm:Xe,bindKeyboardScroll:n,bindTitleGlitch:v,getProjectScrollRoot:We,prepareExploreActionIntro:ve,prepareHomeTitleIntro:z,preparePageShellIntro:Ze,resetRouteBehaviors:He,revealExploreActionIntro:Ie,revealHomeTitleIntro:we,scheduleProjectScrollIndicatorSetup:d,setupAboutFooterReveal:_e,setupContactFooterReveal:nt,setupHomeMobileScrollState:xe,setupProjectPullRefreshFallback:Ce,setupProjectFooterReveal:lt,setupRevealBlocks:ue,suppressGridLinesFlashOnce:Be,setupMobilePlanetHeroScroll:be}}window.SitePageBehaviors={create:O}})(),(function(){const m={home:{en:["Brand & Product Designer | Claudiu Angheloni","Brand identity, UI/UX and product design by Claudiu Angheloni. Explore hospitality branding, digital products and design systems, and discuss your project."]},contact:{en:["Contact for Branding & Product Design | Claudiu Angheloni","Discuss your brand identity, website or digital product with Claudiu Angheloni. Share your project, timeline and the design support you need."]},privacy:{en:["Privacy Policy | Claudiu Angheloni","How this website handles contact information, privacy-friendly website analytics and performance measurements."]}};m.progressAndCases={en:["MORE CASES","Explore Viral Content Studio, MA WORLD and Light Mirror."]},m.projectMmhc={en:["HOOOD","HOOOD helps creators launch their own stores, produce content with AI and source products through the Chinese supply chain."]},m.hoood={en:["PSYLOS1","Emerging streetwear brands, from local supply to overseas customers."]};const b=location.protocol==="https:"&&!["localhost","127.0.0.1","[::1]"].includes(location.hostname);function O(r){const o=(r||"/").replace(/^\/index\.html$/,"/");return b?o.replace(/\.html$/,""):o}function l(){const r=Object.values(window.SiteContent.routeTemplates).map(o=>O(o.path));document.querySelectorAll("a[href]").forEach(o=>{const T=o.getAttribute("href");if(!T||T.startsWith("#"))return;const f=new URL(T,document.baseURI);if(f.origin!==location.origin)return;const u=O(f.pathname);r.includes(u)&&o.setAttribute("href",u+f.search+f.hash)})}Object.values(window.SiteContent.routeTemplates).forEach(r=>{const o=m[r.route]?.en;o&&([r.title,r.description]=o)}),window.SiteLocales={metadata:m,pathFor:O,localizeLinks:l}})(),(function(){var f;window.SiteContent.translations.zh={common:{menu:"菜单",menuOpen:"打开菜单",menuClose:"关闭菜单",home:"首页",about:"关于我们",portfolio:"作品展示",contact:"联系我们",languageSwitcher:"切换语言",primaryMenu:"主菜单",cornerLeft:`精益
求精`,privacyLink:"隐私政策"},hoood:{projectFooter:"PSYLOS1"},home:{userDistribution:"用户分布",recognitionLabel:"精选品牌",recognitionFeatured:"精选作品",cornerRight:"欢迎！",globeHint:"拖动旋转",personalConstellationLabel:"集团星轨",personalConstellationKicker:"集团星轨",portfolioEscHintLine1:"拖动地球旋转视角。",portfolioEscHintLine2:"看看我们的用户分布在哪里。",portfolioEscHintLine3:"按 ESC 返回首页。",mobileProjectsKicker:"项目",mobileProjectsTitle:"项目展示",mobileFooterKicker:"联系",mobileFooterTitle:"聊聊合作",mobileFooterSocialTitle:"社交媒体",portfolioProjectsIntro:"探索 AI 运营、达人店铺、跨境零售与内容制作工具。"},contact:{kicker:"很高兴收到你的消息",heroLine1:"跟我们聊聊",heroLine2:"你的想法！",emailValue:"ysy@psylos1.com",locationValue:"杭州市滨江区",fieldName:"姓名",fieldNamePlaceholder:"小明",fieldCompany:"公司",fieldCompanyPlaceholder:"HOOOD",fieldEmail:"电子邮箱",fieldEmailPlaceholder:"cosmictalenter@gmail.com",fieldPhone:"电话",fieldPhonePlaceholder:"000 000 000 000",fieldMessage:"留言",fieldMessagePlaceholder:`你好，

想和你们聊聊下一个项目。`,formNote:"请简单介绍一下项目、时间安排和需要的支持。",formSending:"发送中…",formSuccess:"感谢来信，消息已发送。",formError:"发送失败，请重试或直接发邮件给我们。",formConfigError:"暂时无法在线发送，请直接发邮件给我们。",formSent:"已发送",send:"发送",socialFacebook:"Facebook",socialCta:"聊聊合作！"},privacy:{cornerPrivacy:`隐私
政策`,privacyKicker:"法律声明",privacyTitle:"隐私政策",privacyUpdated:"最后更新于 2026 年 12 月 14 日",privacyOperatedBy:"本网站的运营方为",privacyIntro:"本政策说明你访问网站或通过联系表单与我们联系时，我们如何收集和使用个人信息。",privacyS1Kicker:"收集",privacyS2Kicker:"用途",privacyS3Kicker:"法律依据",privacyS4Kicker:"服务商",privacyS5Kicker:"保存期限",privacyS6Kicker:"你的权利",privacyS7Kicker:"追踪技术",privacyS8Kicker:"更新",privacyS9Kicker:"联系",privacyS1Title:"我们收集哪些信息",privacyS1Lead:"使用联系表单时，我们可能收集以下信息：",privacyS1Item1:"姓名",privacyS1Item2:"电子邮箱",privacyS1Item3:"留言内容",privacyS1Item4:"你主动提供的其他信息",privacyS1Body:"为保障网站安全和正常运行，我们也可能收集少量技术信息，包括 IP 地址、浏览器类型、设备信息及基本服务器日志。",privacyS2Title:"信息用途",privacyS2Lead:"你提供的信息仅用于以下目的：",privacyS2Item1:"回复留言",privacyS2Item2:"讨论潜在项目或合作",privacyS2Item3:"介绍我们的服务",privacyS2Item4:"维护网站的基本功能与安全",privacyS2Body:"我们不会出于营销目的出售、出租或向第三方分享你的个人信息。",privacyS3Title:"处理信息的法律依据",privacyS3Body1:"我们处理表单信息是为了回复咨询，并在适用时为建立业务关系或签订合同做准备。",privacyS3Body2:"为保障网站安全、性能和可靠性，我们可能基于合法利益处理技术信息。",privacyS4Title:"第三方服务",privacyS4Lead:"我们可能使用以下可信的第三方服务来运营和维护网站：",privacyS4Item1:"Vercel（网站托管）",privacyS4Item2:"Resend（表单邮件发送）",privacyS4Body1:"服务商仅在提供服务所必需的范围内处理有限的信息。",privacyS4Body2:"我们通过 Vercel Web Analytics 统计访问量、来源、设备类型和所在国家，并通过 Vercel Speed Insights 衡量加载和交互性能。这些工具不使用分析类 Cookie。表单内容不会发送至分析服务，统计前会移除网址中的查询参数和片段。",privacyS5Title:"数据保存期限",privacyS5Body1:"表单消息仅在回复咨询、跟进潜在合作和保留业务记录所合理需要的期限内保存。",privacyS5Body2:"不再需要的信息将在合理期限内删除。",privacyS6Title:"你的权利",privacyS6Lead:"如果你位于欧盟，根据《通用数据保护条例》（GDPR），你享有以下权利：",privacyS6Item1:"访问个人数据",privacyS6Item2:"更正不准确的信息",privacyS6Item3:"请求删除个人数据",privacyS6Item4:"限制或反对处理个人数据",privacyS6Item5:"请求获取个人数据副本",privacyS6Body1:"如需行使上述权利，请联系：",privacyS6Body2:"你也可以向当地数据保护机构投诉。",privacyS7Title:"Cookie",privacyS7Body1:"网站可能使用保障基本功能和安全所必需的 Cookie 或类似技术。",privacyS7Body2:"邮件服务商接受表单请求后，服务器日志只记录该事件，不记录留言、姓名、邮箱或电话号码。这些记录与网站访问统计相互独立。",privacyS8Title:"政策变更",privacyS8Body1:"本隐私政策可能不定期更新。",privacyS8Body2:"本页将始终提供最新版本。",privacyS9Title:"联系我们",privacyS9Body1:"如对隐私政策或个人信息的处理方式有疑问，请联系：",privacyS9EmailLabel:"邮箱："},progressAndCases:{footerPage:"更多案例",waitForIt:"(AI 驱动)",mobileAboutTitle:"更多案例",introKicker:"爆款内容工作室",secondStoryKicker:"光镜",introYear:"2026–",introTitleLine1:"内容制作",introTitleLine2:"管理平台",introBody:"团队可以把收藏的帖子转化为商品推广方案。创作者能分析热门内容、排期、分派任务并快速查找商品素材，还能借助 AI 模板，把商品图制作成宣传海报和短视频。（持续更新中）"},aiSystem:{projectFooter:"全球 AI 运营",projectHeroKicker:"AI 建站 / 商品上架 / 广告投放 / 店铺运营 / AI 智能体 / 创意素材 / 定价 / 活动执行 / 送检与质检报告 / 邮件营销 / 主题定制 / 策划 / 物流",projectExploreLink:"浏览作品",projectHeroTitleLine1:"AI 增长",projectHeroTitleLine2:"引擎",swagPitchKicker:"AI 电商生态",swagPitchIntro:"创作者和品牌可以在同一个平台开展全球业务。AI 协助建站、选品、制作内容、投放广告、运营店铺、接待顾客和安排跨境物流。",swagMobileKicker:"更多 AI 工具",swagMobileIntro:"通过 AI 看板跟踪店铺表现，运行智能体工作流，提交商品送检并获取质检报告，调研新市场，通过云仓管理跨境配送。",swagMobileTitleLine1:"更多 AI",swagMobileTitleLine2:"运营流程",projectExplorePrevious:"首页",swagMobileChapter1Title:`AI
建站与主题`,swagMobileChapter1Body:"用 AI 快速搭建品牌网店，选择适合的主题，打造独特的店铺风格。",swagMobileChapter2Title:`AI
图像生成`,swagMobileChapter2Body:"一键生成和编辑风格统一的白底商品图，从多个角度展示商品细节。",swagMobileChapter3Title:`AI 上架与
本地定价`,swagMobileChapter3Body:"用 AI 选品并上架，针对不同市场调整商品描述和价格。",swagMobileChapter4Title:`AI
广告投放`,swagMobileChapter4Body:"用 AI 规划广告活动、分配预算、制作素材和撰写文案。根据投放数据调整策略，提高转化率。",swagMobileChapter5Title:`AI 邮件客服
与营销模板`,swagMobileChapter5Body:"用 AI 快速回复顾客咨询，利用模板制作新品发布、购物车提醒和到货通知邮件。",swagMobileChapter6Title:`AI
图像生成`,swagMobileChapter6Body:"一键生成和编辑风格统一的白底商品图，从多个角度展示商品细节。"},projectMmhc:{projectFooter:"HOOOD",projectHeroKicker:"AI 运营平台 / 用户体验策略 / 达人店铺推广",projectHeroTitleAccent:"(AI)",projectOverviewKicker:"项目概览",projectOverviewLead:"HOOOD 让全球创作者拥有自己的独立店铺，用 AI 运营，直接对接中国供应商。从开店、选品、上架，到内容制作、营销和销售分析，创作者可以在一个平台完成日常工作，把内容转化为收入。",projectExploreLink:"浏览作品",projectHeroTitleLine1:"达人",projectHeroTitleLine2:"分销",projectHeroTitleLine3:"系统",projectStatLabel1:"项目定位",projectStatValue1:"面向全球创作者的分销系统",projectStatLabel2:"口号",projectStatValue2:"开自己的店，把握自己的机会。",projectStatLabel3:"愿景",projectStatValue3:"让创作者真正拥有自己的生意。",projectDetailLabel1:"使命",projectDetailValue1:"打造一个由创作者拥有的开放式人工智能平台。",projectDetailLabel2:"价值观 · 大三O",hooodValueTitle1:"开放的系统",hooodValueCopy1:`开放的社区，
不被中心化平台困住。`,hooodValueTitle2:"更多的机会",hooodValueCopy2:`多一个 O，
多一份机会。`,hooodValueTitle3:"属于达人的拥有权",hooodValueCopy3:`店铺、用户和品牌
都归达人自己。`,projectDetailLabel3:"业务范围",projectDetailValue3:"独立店铺、AI 助手、图像与视频生成、智能选品和上架、运营分析、数据看板、供应链管理、全球推广和佣金结算。",swagProblemHeading1:"行业现状",swagProblemHeading2:"与思考",swagProblemTitle:"让影响力转化为收入",swagProblemBody:"创作者已拥有自己的受众。AI 能协助开店、选品、制作内容和接待顾客。随着中国供应商走向海外，创作者也能让店铺直接对接这些供应链。",swagSolutionTitle:"从运营数据中发现机会",swagSolutionBody:"随着更多创作者开始经营店铺，HOOOD 正在积累运营数据，从实际经营中发现新的商业机会。",swagOpportunityTitle:"海外市场的机会",swagOpportunityBody:"海外内容创作者仍缺少可自主运营的店铺，也难以打通销售、履约和结算流程。市场反馈将帮助团队判断这一需求的规模。",swagMobileKicker:"AI 内容生成展示",swagMobileIntro:"",swagMobileConclusionKicker:"00",swagMobileTitleLine1:"AI 生成",swagMobileTitleLine2:"达人穿搭",creatorCasesKicker:"案例研究",creatorCasesTitleLine1:"精选达人",creatorCasesTitleLine2:"案例展示",projectExplorePrevious:"全球 AI 运营",projectExploreNext:"PSYLOS1",projectModule1TitleLine1:"HOOOD",projectModule1TitleLine2:"增长计划",projectModule1Item1Title:"与达人共同验证模式",projectModule1Item1Body:"HOOOD 已签约并协助 100 位达人入驻。团队正与北美达人一起开展为期一个月的店铺运营测试。",projectModule1Item2Title:"自动化开店与运营",projectModule1Item2Body:"试点验证后，HOOOD 将进一步自动化开店和运营流程，目标是支持 500 家达人店铺。",projectModule1Item3Title:"通过达人推荐扩大规模",projectModule1Item3Body:"鼓励达人邀请更多创作者加入，将店铺数量拓展到 5,000 家。",projectModule1Item4Title:"拓展新市场和新品类",projectModule1Item4Body:"通过进入更多市场、增加商品品类，HOOOD 计划将达人店铺扩展到 50,000 家。"}};const m={home:["COSMIK TALENTER GROUP｜品牌出海与数字体验","探索全球品牌、AI 运营、达人分销与跨境零售项目。"],contact:["联系我们","与我们聊聊项目和合作。"],privacy:["隐私政策","了解网站如何处理个人信息。"],aiSystem:["全球 AI 运营","用 AI 管理店铺、商品与广告投放。"],projectMmhc:["HOOOD｜达人分销系统","为全球创作者提供独立店铺、AI 运营和中国供应链服务。"],hoood:["PSYLOS1｜全球潮流服饰平台","帮助新锐潮牌进入海外市场。"],progressAndCases:["更多案例","探索爆款内容工作室、MA WORLD 与光镜。"]},b=new Map(Object.entries({"Independent retail / Supply chain / Overseas marketing":"独立零售 / 供应链 / 海外营销",GLOBAL:"全球",STREETWEAR:"潮流服饰",PLATFORM:"平台","User Voting >":"用户投票 >","HOOD: From Content to Purchase >":"HOOD：从内容到购买 >",Overview:"项目概览","PSYLOS1 helps emerging streetwear brands enter overseas markets. It starts with a signature piece and works with local creators and media to show how people wear it. Shoppers can buy the piece through the PSYLOS1 store, while wholesale partners bring it to local retailers.":"PSYLOS1 帮助新锐潮牌进入海外市场。团队从一件代表单品入手，邀请当地创作者和媒体展示穿搭。消费者可在品牌集合店直接购买，批发伙伴则将商品带到当地零售店。",Positioning:"项目定位","Brand development and overseas retail for emerging streetwear labels.":"为新锐潮牌提供品牌发展与海外零售服务。","Market focus":"目标市场","North American streetwear is the starting point for international expansion.":"从北美街头潮流市场起步，逐步走向全球。",Scope:"业务范围","Independent retail, overseas content and advertising, brand supply and fulfilment.":"独立零售、海外内容与广告投放、品牌供货和订单履约。","For shoppers":"消费者体验","Distinctive designs at accessible prices, discovered through styling stories and the communities that share them.":"通过穿搭故事和社群分享，发现价格亲民、设计独特的单品。","PSYLOS1 / Storefront":"PSYLOS1 / 在线商店","Open PSYLOS1 store ↗":"进入 PSYLOS1 商店 ↗","Product catalog":"商品目录","Categories & tags":"分类与标签","Catalog & Tags Demo":"目录标签演示",Mobile:"移动端","Most Loved":"人气单品","Snap & Scan":"拍照识别","Brand directory":"品牌目录","Overseas marketing":"海外营销","Overseas content":"海外内容","and advertising":"与广告投放","Local creators introduce a piece through styling. Paid campaigns carry the collection to new audiences and lead shoppers back to the store.":"当地创作者用穿搭介绍单品，付费推广让更多人发现整个系列。","Organic social":"自然传播","75,644 likes · 55 comments":"75,644 次点赞 · 55 条评论","Snapshot · 13 Dec 2026":"数据截至 2026 年 12 月 13 日","Open post ↗":"查看帖子 ↗","10,598 likes · 26 comments":"10,598 次点赞 · 26 条评论","20,632 likes · 44 comments":"20,632 次点赞 · 44 条评论","Paid promotion":"付费推广","247,951 views":"247,951 次浏览","178 saves · 0 comments":"178 次收藏 · 0 条评论","Open Pin ↗":"查看图片 ↗",Storefront:"在线商店","Dolly Bae · Pink satin fang-heel":"Dolly Bae · 粉色缎面尖牙跟鞋","Open store ↗":"进入商店 ↗","Supply network":"供应网络","Brand supply":"品牌供货","and fulfilment":"与订单履约","Brand partners bring their products and supply networks. PSYLOS1 coordinates cross-border logistics so collections can reach customers overseas.":"品牌伙伴提供商品和供应网络，PSYLOS1 统筹跨境物流、支付和广告投放。","PSYLOS1 / Supply network":"PSYLOS1 / 供应网络","Platform overview":"平台概览","Brand partnerships":"品牌合作","Where brands come in":"品牌如何参与","Independent labels bring their products and existing supply networks to PSYLOS1.":"独立品牌带着自己的商品和现有供应网络入驻 PSYLOS1。","Partnership terms":"合作模式","Exclusive rights or semi-managed operations":"独家授权或半托管运营",Inventory:"库存","Brands can retain stock under the agreed terms.":"品牌可按协议自行保管库存。","Cross-border operations":"跨境运营","What PSYLOS1 handles":"PSYLOS1 的职责","PSYLOS1 pools services across brands so each label can reach overseas buyers through a shared operation.":"PSYLOS1 整合各品牌所需的服务，通过共享运营体系触达海外买家。",Logistics:"物流",Payments:"支付","Ad placement":"广告投放","Overseas distribution":"海外分销","Two routes to market":"两种销售渠道","Online retail":"线上零售","The independent store takes orders directly from shoppers.":"独立站直接接收消费者订单。",Wholesale:"批发","Wholesale partners purchase stock and distribute it through local channels.":"批发伙伴采购商品后，通过当地渠道分销。","Market outlook":"市场展望","Bringing independent labels to North America":"让独立品牌走进北美","PSYLOS1 starts with a signature piece. Local creators show shoppers how to wear it, while the online store and wholesale partners give emerging labels a way to reach buyers overseas.":"PSYLOS1 从代表单品切入，由当地创作者演示穿搭，再通过线上商店和批发伙伴帮助新锐品牌触达海外买家。","Pink Satin Fang-Heel":"粉色缎面尖牙跟鞋","MORE CASES":"更多案例","PROJECT PLAN":"项目计划","MA WORLD uses generative AI to curate stories and products inspired by East Asian underground subcultures. At its center are two virtual siblings, a brother and sister with distinct personalities, interests and ways of dressing. Their story unfolds on Instagram, where followers can discover products sold through the project's own online store. Once the team confirms that the stories attract an audience and lead to sales, it plans to explore brand partnerships, character merchandise, licensing and interactive entertainment.":"MA WORLD 以东亚地下亚文化为灵感，用生成式 AI 策划故事与商品。故事的主角是一对虚拟兄妹，他们的个性、爱好和穿衣风格各不相同。粉丝可以在 Instagram 追更，前往独立站购买故事里的商品。待内容吸引到稳定受众并带来销售后，团队计划探索品牌合作、角色周边、授权和互动娱乐。","Open MA WORLD >":"进入 MA WORLD >","Open INS · MAw0r1d >":"查看 Instagram · MAw0r1d >","Open INS · MA Wardrobe >":"查看 Instagram · MA Wardrobe >","Open Viral Content Studio >":"进入爆款内容工作室（需本地） >","View Feature Examples >":"查看功能示例 >","(IN FOCUS)":"(聚焦)","A WORKSPACE FOR":"贯穿拍摄全程的","THE ENTIRE PHOTO SHOOT":"协作空间","Light Mirror brings photographers, stylists, and clients into one workspace. Before the shoot, the team can link visual references and wardrobe details to each shot. Afterward, photographers can compare edits side by side and send their picks to the client for review. Light Mirror saves the approved version for delivery, so the photographer can keep exploring other edits. (Ongoing improvements)":"光镜让摄影师、造型师和客户在同一空间协作。拍摄前，团队可为每个镜头关联参考图与服装细节。拍摄后，摄影师可并排比较不同修图版本，挑选后交给客户审核。系统会保留已确认的交付版本，摄影师也可以继续尝试其他方案。（持续更新中）","Open Light Mirror >":"进入光镜 >","Watch video >":"查看视频 >",CONTACT:"联系我们","Brand export":"品牌出海","Affiliate System":"达人分销系统","Influencer Affiliate System":"达人分销系统","Golf apparel brand":"高尔夫服饰品牌","AI Growth Engine":"AI 增长引擎","GLOBAL AI OPS":"全球 AI 运营","Viral Content Studio / MA WORLD / Light Mirror":"爆款内容工作室 / MA WORLD / 光镜","AI OPS":"AI 运营",ITERATION:"迭代","Open PARDX.AI website >":"访问 PARDX.AI 官网 >","LET'S":"聊聊",TALK:"合作","HELLO!":"你好！",PRIVACY:"隐私",POLICY:"政策",Scroll:"滚动","MAKE IDEALS COME TRUE":"让理想成真"}));for(const[u,w]of Object.entries(m)){const p=(f=window.SiteLocales.metadata)[u]??(f[u]={});p.zh=w}window.SiteContent.translations.en.hoood={projectFooter:"PSYLOS1"},window.SiteContent.translations.en.home.userDistribution="USER DISTRIBUTION!";const O="cosmik.language";window.SiteLocales.initialLanguage=()=>{const u=new URLSearchParams(location.search).get("lang");if(u==="zh"||u==="en"){try{localStorage.setItem(O,u)}catch{}return u}try{return localStorage.getItem(O)==="zh"?"zh":"en"}catch{return"en"}};const l=document.querySelector(".site-loader");function r(u){if(!l)return;const w=u==="zh"?"加载中":"Loading";l.lang=u,l.setAttribute("aria-label",w),l.querySelectorAll(".site-loader-label-base, .site-loader-label-layer").forEach(p=>{p.textContent!==w&&(p.textContent=w)})}window.SiteLocales.syncLoaderLabel=r;const o=new WeakMap;window.SiteLocales.translateLabels=u=>{r(u);const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let p=w.nextNode();p;p=w.nextNode()){if(o.has(p)&&(p.data=o.get(p),o.delete(p)),u!=="zh")continue;const S=b.get(p.data.trim().replace(/\s+/g," "));!S||p.parentElement.closest("script,style,svg,[data-i18n]")||(o.set(p,p.data),p.data=p.data.replace(/\S[\s\S]*\S|\S/,S))}document.querySelectorAll(".home-recognition-meta, .hero-subtitle").forEach(p=>{p.lang=u})};const T=document.querySelector('.language-option[data-lang="en"]');if(T){const u=T.cloneNode(!1);u.dataset.lang="zh",u.lang="zh-Hans",u.textContent="CN",u.setAttribute("aria-label","简体中文"),T.lang="en",T.after(u)}window.SiteLocales.remember=u=>{try{localStorage.setItem(O,u)}catch{}const w=new URL(location.href);w.searchParams.has("lang")&&(w.searchParams.set("lang",u),history.replaceState(history.state,"",w))}})(),(function(){const m="https://cosmictalenter.com",b=m+"/assets/og-image.jpg",O={"@type":"Person","@id":m+"/#person",name:"Claudiu Angheloni",url:m+"/",jobTitle:"Brand Designer, Product Designer and Creative Director",sameAs:["https://www.linkedin.com/in/claudiu-angheloni/","https://www.behance.net/claudiuangheloni"],knowsAbout:["Brand Design","Product Design","UI/UX Design","Visual Identity","Design Systems","Web Design","Creative Direction"]};function l(o,T="en"){const f=window.SiteLocales,u=m+(f?f.pathFor(o.path):o.path),w=o.bodyClass?.split(/\s+/).includes("project-page"),p=window.SiteLocales&&window.SiteLocales.metadata[o.route]?.[T],S=p?p[0]:o.title,A=p?p[1]:o.description,D={...O};o.route==="contact"&&delete D.sameAs;const U={"@context":"https://schema.org","@graph":[D,{"@type":o.route==="contact"?"ContactPage":"WebPage","@id":u+"#webpage",url:u,name:S,description:A,inLanguage:T,about:{"@id":O["@id"]},...w?{mainEntity:{"@id":u+"#work"}}:{}}]};return w&&U["@graph"].push({"@type":"CreativeWork","@id":u+"#work",url:u,name:S.replace(/\s*\|\s*Claudiu Angheloni$/,""),description:A,creator:{"@id":O["@id"]},inLanguage:T}),{title:S,url:u,schema:U,tags:{description:A,"og:title":S,"og:description":A,"og:url":u,"og:type":w?"article":"website","og:locale":"en_US","og:image":b,"twitter:title":S,"twitter:description":A,"twitter:image":b}}}function r(o,T=document.documentElement.lang||"en"){const f=l(o,T);document.title=f.title;let u=document.querySelector('link[rel="canonical"]');u||(u=document.createElement("link"),u.rel="canonical",document.head.appendChild(u)),u.href=f.url,window.SiteLocales&&["en","x-default"].forEach(p=>{let S=document.querySelector(`link[rel="alternate"][hreflang="${p}"]`);S||(S=document.createElement("link"),S.rel="alternate",S.hreflang=p,document.head.appendChild(S)),S.href=f.url});for(const[p,S]of Object.entries(f.tags)){const A=p.startsWith("og:")?"property":"name";let D=document.querySelector(`meta[${A}="${p}"]`);D||(D=document.createElement("meta"),D.setAttribute(A,p),document.head.appendChild(D)),D.setAttribute("content",S)}let w=document.getElementById("site-structured-data");w||(document.querySelectorAll('script[type="application/ld+json"]').forEach(p=>p.remove()),w=document.createElement("script"),w.id="site-structured-data",w.type="application/ld+json",document.head.appendChild(w)),w.textContent=JSON.stringify(f.schema)}window.SiteSeo={getMetadata:l,apply:r}})(),(function(){function m(f){return Object.fromEntries(Object.entries(f).map(([u,w])=>[u,{id:u,path:w.path||`/${u}.html`,aliases:Array.isArray(w.aliases)&&w.aliases.length?w.aliases:[`/${u}.html`]}]))}let b=null;function O(f){return typeof f!="string"||f.indexOf("--project-glitch-image")!==-1&&(f=f.replace(/style="([^"]*)"/gi,(u,w)=>{const p=w.match(/--project-glitch-image:\s*url\(([^)]*)\)/i);if(!p)return u;let S=p[1].trim();if(S=S.replace(/^(?:&#0*39;|&#x0*27;|&apos;|&quot;|['"])/i,""),S=S.replace(/(?:&#0*39;|&#x0*27;|&apos;|&quot;|['"])$/i,""),S=S.trim(),!S)return u;const A=w.replace(/--project-glitch-image:\s*url\([^)]*\)/i,"--project-glitch-image: none");return'data-lazy-glitch="'+S.replace(/"/g,"&quot;")+'" style="'+A+'"'})),f}let l;function r(f){l?.();const u=f.querySelectorAll("video[data-lazy-play]");if(!u.length)return;const w=new Set,p=new Set(u),S=U=>{w.has(U)&&!document.hidden?p.delete(U)&&U.play().catch(()=>{}):U.paused||(p.add(U),U.pause())},A=new IntersectionObserver(U=>{for(const{target:M,isIntersecting:K}of U)K?w.add(M):w.delete(M),S(M)});u.forEach(U=>A.observe(U));const D=()=>u.forEach(S);document.addEventListener("visibilitychange",D),l=()=>{A.disconnect(),document.removeEventListener("visibilitychange",D),u.forEach(U=>U.pause()),l=null}}function o(f){if(b&&(b.disconnect(),b=null),!f)return;const u=f.querySelectorAll("[data-lazy-src], [data-lazy-glitch], [data-lazy-poster]");if(!u.length)return;const w=p=>{p.dataset.lazyPoster&&(p.poster=p.dataset.lazyPoster,delete p.dataset.lazyPoster);const S=p.getAttribute("data-lazy-src");S&&(p.setAttribute("src",S),p.removeAttribute("data-lazy-src"));const A=p.getAttribute("data-lazy-glitch");if(A){p.style.setProperty("--project-glitch-image","url('"+A+"')"),p.removeAttribute("data-lazy-glitch");const D=p.querySelector("img[data-lazy-src]");D&&(D.setAttribute("src",D.getAttribute("data-lazy-src")),D.removeAttribute("data-lazy-src"),b&&b.unobserve(D))}};if(typeof IntersectionObserver!="function"){u.forEach(w);return}b=new IntersectionObserver((p,S)=>{p.forEach(A=>{A.isIntersecting&&(w(A.target),S.unobserve(A.target))})},{rootMargin:"360px 0px",threshold:0}),u.forEach(p=>b.observe(p))}function T({menuRouteIds:f,routeShell:u,pageRoot:w,pageStyleLink:p,metaDescriptionTag:S,metaThemeColorTag:A,globeRoot:D,starsCanvas:U,uiState:M,routeTemplates:K,routeClassNames:me,waitForWindowLoad:J,withTimeout:le,getProjectScrollRoot:fe,bindContactForm:ie,bindTitleGlitch:de,prepareHomeTitleIntro:L,preparePageShellIntro:Q,resetRouteBehaviors:Y,scheduleProjectScrollIndicatorSetup:E,setupAboutFooterReveal:$,setupContactFooterReveal:ye,setupHomeMobileScrollState:oe,setupProjectPullRefreshFallback:k,setupProjectFooterReveal:N,setupRevealBlocks:se,suppressGridLinesFlashOnce:W,setupMobilePlanetHeroScroll:X,setLanguage:ee,setMenuState:g,updateActiveMenu:B,ensureHomeVisuals:F,getHomeVisuals:Z,finalizeSiteLoader:re}){const Ee=m(K),Ae=new Map,je=560,he=["privacy",...f];let ne;const Ce=1e3,$e=1600,Oe=360;let e=0,a=!1;const t=new Map,n=p.getAttribute("href")?document.createElement("link"):p;n.rel="stylesheet",n.removeAttribute("href"),p!==n&&p.sheet&&t.set(p.href,Promise.resolve(p));function h(d){if(t.has(d))return t.get(d);const v=document.createElement("link");v.rel="stylesheet",v.media="not all",v.fetchPriority="high",v.href=d;const V=new Promise(z=>{const ve=Ie=>{window.clearTimeout(we),v.onload=v.onerror=null,Ie||(t.delete(d),v.remove()),z(Ie?v:null)},we=window.setTimeout(()=>ve(!1),12e3);v.onload=()=>ve(!0),v.onerror=()=>ve(!1),document.head.append(v)});return t.set(d,V),V}async function I(d,v){if(!d)return n;const V=new URL(d,document.baseURI).href,z=await h(V);return z||v!==e?z:h(V)}function _(d){d!==p&&(p.media="not all",p.removeAttribute("id"),p===n&&p.remove(),d.isConnected||document.head.append(d),d.id="page-style",d.media="all",p=d)}const G=document.querySelector(".site-loader");function ce(d){d!==document.body.classList.contains("route-loading")&&(document.body.classList.toggle("route-loading",d),w.setAttribute("aria-busy",String(d)),d?(G.hidden=!1,G.setAttribute("role","status"),G.removeAttribute("aria-hidden")):re({revealing:!0}))}function ue(){return typeof Z=="function"?Z():null}function Le(d,v){const V=he.indexOf(d),z=he.indexOf(v);return V<0||z<0?null:z>V?"right":z<V?"left":null}function ge(d){const v=d||"/",z=v.replace(/\\/g,"/").split("/").filter(Boolean),ve=z.length?`/${z[z.length-1]}`:"/";for(const we of Object.values(Ee))if(we.path.replace(/\.html$/,"")===v||we.aliases.includes(v)||we.aliases.includes(ve))return we;return Ee.home}function be(d){const v=Array.isArray(d.aliases)?d.aliases.find(V=>/\.html$/i.test(V)):"";return window.location.protocol==="file:"?(v||d.path).replace(/^\//,""):window.SiteLocales?window.SiteLocales.pathFor(d.path):d.path}function Te(d){const v=K[d.id];return!!(v&&v.themeColor&&v.themeColor.toLowerCase()!=="#ffffff")}function ke(d){if(!d)return!1;const v=K[d.id];return!!(v&&/\bproject-page\b/.test(v.bodyClass||""))}function Ke(d){if(!M.route||M.route.id!=="home"||a&&!d)return;const v=be(Ee.home),V=d?`${v}#portfolio`:v,z=`${window.location.pathname}${window.location.hash}`,ve=V.startsWith("/")?V:`/${V}`;if(z===ve){d&&(a=!1);return}window.history.replaceState({route:Ee.home.id,focus:d?"portfolio":"home"},"",V),d&&(a=!1)}function Re(){return ge(window.location.pathname).id==="home"&&window.location.hash==="#portfolio"}function qe(){return window.matchMedia&&!window.matchMedia("(min-width: 992px)").matches}function Ne(){return window.matchMedia&&!window.matchMedia("(min-width: 992px)").matches}function xe(){if(!Ne()||Re())return;const d=[document.scrollingElement,document.documentElement,document.body,document.querySelector(".project-scroll-shell"),document.querySelector(".about-scroll-shell"),document.querySelector(".page-shell")].filter(Boolean);window.scrollTo({top:0,left:0,behavior:"auto"}),d.forEach(v=>{typeof v.scrollTo=="function"?v.scrollTo({top:0,left:0,behavior:"auto"}):(v.scrollTop=0,v.scrollLeft=0)})}function Ze(){Ne()&&(xe(),requestAnimationFrame(()=>{xe(),requestAnimationFrame(xe)}),window.setTimeout(xe,80),window.setTimeout(xe,260),J().then(xe))}function Be({behavior:d="smooth"}={}){const v=document.getElementById("portfolio");return v?(v.scrollIntoView({behavior:d,block:"start"}),M.route&&M.route.id==="home"&&Ke(!0),!0):!1}function Ve(d,{replace:v=!1}={}){const V=v?"replaceState":"pushState";return window.history[V]({route:d.id},"",be(d)),_e(d,{pushState:!1})}function We({instant:d=!1}={}){const v=()=>{if(qe()&&Be()){g(!1);return}const V=ue();V&&(V.focusProjects(),g(!1))};if(M.route&&M.route.id==="home"){v();return}g(!1,{instant:!0}),_e(Ee.home,{pushState:!0,intoPortfolioFocus:!0,instant:d}).then(V=>{if(!V||qe()&&Be())return;const z=ue();z&&z.focusProjects({instant:!0})})}function Ye(d,v){if((d.getAttribute("href")||"")==="#portfolio")return!0;const z=ge(v.pathname);return v.origin===location.origin&&v.hash==="#portfolio"&&z.id==="home"}async function Ge(d){if(Ae.has(d.id))return Ae.get(d.id);const v=K[d.id];if(!v)throw new Error(`Missing template for route ${d.id}`);return Ae.set(d.id,v),v}function et(d){window.SiteAudio&&(window.SiteAudio.bindInteractiveSounds([".menu-trigger",".language-option",".menu-link",".home-mobile-cta",".home-mobile-project",".home-mobile-footer-social a",".home-mobile-footer-details a",".home-mobile-top"]),d==="home"&&window.SiteAudio.bindInteractiveSounds([".globe-action",".personal-star-button",".project-panel-close",".project-panel-cta"]),d==="contact"&&window.SiteAudio.bindInteractiveSounds([".contact-submit"]),(d==="progressAndCases"||ke({id:d}))&&window.SiteAudio.bindInteractiveSounds([".project-explore-link"]))}async function _e(d,v={}){const{pushState:V=!0,initial:z=!1,intoPortfolioFocus:ve=!1,instant:we=!1}=v,Ie=++e,Xe=d.id==="home",He=!1;if((Xe||Te(d)||He)&&typeof F=="function"&&(await F({globe:Xe||He}),Ie!==e))return!1;const s=await Ge(d);if(Ie!==e)return!1;if(z&&ke(d)){const x=be(d);if(window.location.protocol!=="file:"&&window.location.pathname!==x)return window.location.replace(x),!1}const c=ue(),y=M.route?M.route.id:null,C=I(s.pageStyle,Ie),R=!z&&y==="home"&&document.body.classList.contains("home-projects-focus");window.clearTimeout(ne),["route-leaving","route-pan-exit-left","route-pan-exit-right","route-pan-entering-from-right","route-pan-entering-from-left"].forEach(x=>{document.body.classList.remove(x)});const H=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,ae=y&&y!==d.id?Le(y,d.id):null,te=!z&&!we&&y&&y!==d.id&&!(R&&ae===null)&&!Ne()&&!H;if(R&&ke(d)&&ae&&!Ne()&&!H&&c&&typeof c.closeProjectPanel=="function"&&(c.closeProjectPanel(),await new Promise(x=>window.setTimeout(x,Oe)),Ie!==e))return!1;let j=null;if(te){if(j=ae,j){c&&typeof c.setRouteStarfieldAnchor=="function"&&c.setRouteStarfieldAnchor(ve?"portfolio":d.id,{animate:!0});const x=j==="right"?"route-pan-exit-left":"route-pan-exit-right";if(document.body.classList.add(x),D&&(D.style.opacity="0"),await new Promise(pe=>window.setTimeout(pe,Ce)),Ie!==e)return!1}else if(document.body.classList.add("route-leaving"),await new Promise(x=>window.setTimeout(x,je)),Ie!==e)return!1}const P=!z&&window.setTimeout(()=>{Ie===e&&ce(!0)},te?0:150),q=await C;if(window.clearTimeout(P),Ie!==e)return!1;if(!q)return document.body.classList.remove("route-leaving","route-pan-exit-left","route-pan-exit-right"),y&&(window.history.replaceState({route:y},"",be(M.route)),D&&y==="home"&&(D.style.opacity="1"),c?.setRouteStarfieldAnchor?.(y,{animate:!1})),ce(!1),!1;if(document.body.classList.remove("route-leaving","about-footer-visible","project-footer-visible"),Y(),_(q),ce(!1),u.innerHTML=s.shell,(!z||w.dataset.prerendered!==d.id||s.localizedPages?.[M.lang])&&(w.innerHTML=O(s.localizedPages?.[M.lang]??s.page),delete w.dataset.prerendered),r(w),o(w),document.title=s.title,window.SiteSeo&&window.SiteSeo.apply(s,M.lang),!window.SiteSeo&&S&&s.description&&S.setAttribute("content",s.description),A&&s.themeColor&&A.setAttribute("content",s.themeColor),me.forEach(x=>document.body.classList.remove(x)),s.bodyClass.split(/\s+/).filter(Boolean).forEach(x=>{document.body.classList.add(x)}),j){const x=j==="right"?"route-pan-exit-left":"route-pan-exit-right";document.body.classList.remove(x);const pe=j==="right"?"route-pan-entering-from-right":"route-pan-entering-from-left";document.body.classList.add(pe),ne=window.setTimeout(()=>document.body.classList.remove(pe),$e+100)}if(He?document.body.classList.add("mobile-hero-zone"):document.body.classList.remove("mobile-hero-zone"),M.route=d,B(d.id),ee(M.lang),g(!1,{instant:!0}),D&&(D.style.pointerEvents=Xe||He?"auto":"none"),U&&(U.style.pointerEvents="none"),et(d.id),Xe?(z||W(),d.id==="home"?L(ve?{delayed:!0}:{delayed:R}):j||Q(),c&&(c.show(!0,{animateFromFocus:d.id==="home"&&R}),!j&&typeof c.setRouteStarfieldAnchor=="function"&&c.setRouteStarfieldAnchor(d.id,{animate:!z})),d.id==="home"&&de(),se(),typeof oe=="function"&&oe()):(c&&(He?c.show(!0,{animateFromFocus:!1}):c.show(!1,{keepStars:Te(d)}),!j&&typeof c.setRouteStarfieldAnchor=="function"&&c.setRouteStarfieldAnchor(d.id,{animate:!z})),He&&!z&&W(),!document.body.classList.contains("about-page")&&!(ke(d)&&j)&&Q(),se(),document.body.classList.contains("about-page")&&($(),E()),ke(d)&&(N(),E(),typeof k=="function"&&k()),d.id==="contact"&&(ie(),E(),ye()),typeof oe=="function"&&oe(),He&&typeof X=="function"&&X(d.id)),!z&&V&&window.history.pushState({route:d.id},"",be(d)),document.body.classList.contains("about-page")){const x=document.querySelector(".about-scroll-shell");window.scrollTo({top:0,left:0,behavior:"auto"}),x&&(x.scrollTop=0);const pe=Date.now()+400,Se=()=>{document.body.classList.contains("about-page")&&(x&&x.scrollTop!==0&&(x.scrollTop=0),Date.now()<pe&&requestAnimationFrame(Se))};requestAnimationFrame(Se)}else if(ke(d)){const x=fe();x&&typeof x.scrollTo=="function"?x.scrollTo({top:0,left:0,behavior:"auto"}):x?x.scrollTop=0:window.scrollTo({top:0,left:0,behavior:"auto"})}else window.scrollTo({top:0,left:0,behavior:"auto"});if(z){const x=d.id==="home"&&Re()?`${be(d)}#portfolio`:be(d);window.history.replaceState({route:d.id},"",x)}return window.dispatchEvent(new CustomEvent("site:route-ready",{detail:{path:be(d)}})),!0}function nt(d){const v=d.target.closest("a[href]");if(!v||v.hasAttribute("data-native-link")||v.target&&v.target!=="_self")return;const V=v.getAttribute("href")||"",z=new URL(v.href,window.location.href);if(Ye(v,z)){d.preventDefault(),We();return}if(V.startsWith("#")||z.origin!==window.location.origin||z.hash&&!v.dataset.routeLink)return;const ve=ge(z.pathname);if(Ee[ve.id]){if(d.preventDefault(),M.route&&ve.id===M.route.id&&ge(location.pathname).id===ve.id){if(ve.id==="home"&&document.body.classList.contains("home-projects-focus")){const we=ue();we&&we.returnToHome(),g(!1);return}g(!1);return}g(!1,{instant:!0}),Ve(ve)}}function lt(d){const v=ue();if(d.id!=="home"){const V=we=>document.fonts&&typeof document.fonts.load=="function"?document.fonts.load(we).catch(()=>{}):Promise.resolve(),z=['500 1em "Barlow Condensed"','600 1em "Barlow Condensed"'];return le(Promise.all(z.map(V)),450,()=>{}).then(()=>{typeof re=="function"?re({hideImmediately:!0}):(document.body.classList.remove("is-loading"),document.body.classList.remove("is-revealing"),document.body.classList.add("is-ready")),v&&v.show(!1,{keepStars:Te(d)})}).then(()=>{!window.SiteAudio||!(typeof window.SiteAudio.shouldRestoreAmbient=="function"&&window.SiteAudio.shouldRestoreAmbient())||(typeof window.SiteAudio.restoreAmbient=="function"?window.SiteAudio.restoreAmbient():typeof window.SiteAudio.startAmbient=="function"&&window.SiteAudio.startAmbient(),typeof window.SiteAudio.prime=="function"&&window.SiteAudio.prime())})}return(v?.ready||Promise.resolve()).then(()=>{const V=Math.max(420-performance.now(),0);return new Promise(z=>{window.setTimeout(()=>{typeof re=="function"?re({revealing:!0,markReady:!1,clearLoading:!1}):document.body.classList.add("is-revealing"),v&&v.show(!0),window.setTimeout(()=>{typeof re=="function"?re({revealing:!0}):(document.body.classList.add("is-ready"),document.body.classList.remove("is-loading")),window.SiteAudio&&(typeof window.SiteAudio.startAmbient=="function"&&window.SiteAudio.startAmbient(),typeof window.SiteAudio.prime=="function"&&window.SiteAudio.prime()),z()},340)},V)})})}function ot(){document.addEventListener("click",nt)}function at(){window.addEventListener("popstate",()=>{const d=ge(window.location.pathname),v=ke(M.route),V=d,z=V.id==="home"&&(Re()||v);_e(V,{pushState:!1,intoPortfolioFocus:z}).then(ve=>{if(ve&&z){if(qe()&&Be({behavior:"auto"}))return;const we=ue();we&&we.focusProjects({instant:!0,motionDelay:0})}})})}function it(){if(!window.matchMedia)return;const d=window.matchMedia("(min-width: 992px)");let v=d.matches;const V=()=>{const z=d.matches;z===v||(v=z,!(M.route&&M.route.id==="home"&&(Re()||document.body.classList.contains("home-projects-focus"))))||We({instant:!0})};window.addEventListener("resize",V,{passive:!0}),typeof d.addEventListener=="function"?d.addEventListener("change",V):typeof d.addListener=="function"&&d.addListener(V)}function ct(){it();const d=ge(window.location.pathname);return M.initialRoute=d,a=Re(),_e(d,{pushState:!1,initial:!0}).then(()=>lt(d)).then(()=>{if(Re()||Ze(),Re()){if(qe()&&Be({behavior:"auto"}))return;const v=ue();v&&v.focusProjects()}return d})}return{bindDocumentNavigation:ot,bindHistoryNavigation:at,initialize:ct,navigateToRoute:Ve,normalizePath:ge,syncHomePortfolioUrl:Ke}}window.SiteRouter={preparePageHtml:O,create:T}})(),customElements.define("creator-directory",class extends HTMLElement{connectedCallback(){const m=document.querySelector(".grid-lines"),b=this.querySelector("iframe");if(!m||!b)return;const O=new AbortController,{signal:l}=O,r=()=>{const u=b.contentDocument?.querySelector(".table-frame");if(!u)return;const w=u.getBoundingClientRect(),p=b.getBoundingClientRect(),S=m.getBoundingClientRect();for(const A of["top","bottom","left","right"]){const D=A==="top"||A==="bottom"?"y":"x";m.style.setProperty(`--table-${A}`,`${p[D]+w[A]-S[D]}px`)}},o=new ResizeObserver(r),T=new IntersectionObserver(([u])=>{u.isIntersecting?(r(),window.addEventListener("scroll",r,{capture:!0,passive:!0,signal:l})):(window.removeEventListener("scroll",r,!0),f())});function f(){for(const u of["top","bottom","left","right"])m.style.removeProperty(`--table-${u}`)}b.addEventListener("load",r,{signal:l}),o.observe(b),T.observe(b),this.cleanup=()=>{O.abort(),T.disconnect(),o.disconnect(),f()}}disconnectedCallback(){this.cleanup?.()}}),customElements.define("creator-store-viewport",class extends HTMLElement{connectedCallback(){this.onStoreReady=b=>{const O=this.querySelector("iframe");b.data!=="hoood:phone-gestures-ready"||!O?.src||b.source!==O.contentWindow||b.origin!==new URL(O.src).origin||b.source.postMessage("hoood:enable-phone-gestures",b.origin)},window.addEventListener("message",this.onStoreReady);const m=this.querySelector("iframe");m?.src&&m.contentWindow?.postMessage("hoood:enable-phone-gestures",new URL(m.src).origin),this.observer=new ResizeObserver(([b])=>{const{width:O,height:l}=b.contentRect;if(!O||!l)return;const r=390,o=O/r;this.style.setProperty("--store-width",`${r}px`),this.style.setProperty("--store-height",`${l/o}px`),this.style.setProperty("--store-scale",o)}),this.observer.observe(this)}disconnectedCallback(){window.removeEventListener("message",this.onStoreReady),this.observer.disconnect()}});const galleryMounts=new IntersectionObserver(m=>{for(const{target:b,isIntersecting:O}of m)!O||!b.isConnected||(galleryMounts.unobserve(b),b.mount())},{rootMargin:"480px 0px"});function defineGallery(m,b){customElements.define(m,class extends HTMLElement{connectedCallback(){galleryMounts.observe(this)}async mount(){const O=await b();this.isConnected&&!this.root&&(this.root=O(this))}disconnectedCallback(){galleryMounts.unobserve(this),this.root?.unmount(),this.root=null}})}defineGallery("creator-photo-gallery",async()=>(await import("/assets/accordion-gallery/gallery.js")).mountCreatorGallery),defineGallery("ai-card-stack",async()=>(await import("/assets/card-swap/stack.js")).mountCardStack);const routeShell=document.getElementById("route-shell"),pageRoot=document.getElementById("page-root"),pageStyleLink=document.getElementById("page-style"),metaDescriptionTag=document.getElementById("meta-description"),metaThemeColorTag=document.getElementById("meta-theme-color"),menuTrigger=document.querySelector(".menu-trigger"),menuPanel=document.querySelector(".menu-panel"),menuRouteIds=Array.from(document.querySelectorAll(".menu-nav [data-route-link]"),m=>m.dataset.routeLink),uiInner=document.querySelector(".ui-inner"),languageOptions=Array.from(document.querySelectorAll(".language-option")),starsCanvas=document.getElementById("stars"),starsContext=starsCanvas?starsCanvas.getContext("2d"):null,globeRoot=document.getElementById("globe-root"),reducedMotionQuery=typeof window.matchMedia=="function"?window.matchMedia("(prefers-reduced-motion: reduce)"):null,MENU_CLOSE_DURATION=520,MENU_HOME_REVEAL_DELAY=180,HOME_PIXEL_RATIO_LIMIT=1.5,RUNTIME_SCRIPT_VERSION="20261214-b1",CONTACT_EMAIL="claudiuangheloni@gmail.com",PLACEHOLDER_LINKS=new Set(["https://facebook.com/","https://www.facebook.com/","https://upwork.com/","https://www.upwork.com/","https://linkedin.com/","https://www.linkedin.com/","https://behance.net/","https://www.behance.net/"]);"scrollRestoration"in window.history&&(window.history.scrollRestoration="manual");const MENU_FOCUSABLE_SELECTOR=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])","[tabindex]:not([tabindex='-1'])"].join(", "),PROTECTED_MEDIA_SELECTOR=["img","video","canvas","svg",".project-glitch-media",".project-panel-media-layer",".project-panel-media-screen",".project-panel-media-glitch",".project-panel-media-fracture"].join(", "),uiState={lang:window.SiteLocales.initialLanguage(),route:null,initialRoute:null};window.SiteLocales.syncLoaderLabel(uiState.lang);const siteContent=window.SiteContent||{},translations=siteContent.translations||{},portfolioPins=Array.isArray(siteContent.portfolioPins)?siteContent.portfolioPins:[],portfolioProjectDetails=siteContent.portfolioProjectDetails||{};function getProtectedMediaTarget(m){return!m||!(m instanceof Element)?null:m.closest(PROTECTED_MEDIA_SELECTOR)}function bindMediaProtection(){document.addEventListener("contextmenu",m=>{getProtectedMediaTarget(m.target)&&m.preventDefault()},{capture:!0}),document.addEventListener("dragstart",m=>{getProtectedMediaTarget(m.target)&&m.preventDefault()},{capture:!0})}function isPortfolioActive(){return!!(uiState.route&&(uiState.route.id==="portfolio"||uiState.route.id==="home"&&document.body.classList.contains("home-projects-focus")))}function getProjectPageShell(){return document.querySelector(".project-page .project-scroll-shell")||document.querySelector(".project-page .page-shell")||document.querySelector(".page-shell")}function getAboutPageShell(){return window.matchMedia&&window.matchMedia("(max-width: 700px)").matches?document.scrollingElement||document.documentElement:document.querySelector(".about-page .about-scroll-shell")||document.querySelector(".about-page .page-shell")||document.querySelector(".page-shell")}function getContactPageShell(){return document.scrollingElement||document.documentElement}const siteUtils=window.SiteUtils.create({uiInner,pageRoot,starsCanvas,starsContext,globeRoot,reducedMotionQuery,contactEmail:CONTACT_EMAIL,placeholderLinks:PLACEHOLDER_LINKS,menuFocusableSelector:MENU_FOCUSABLE_SELECTOR}),{captureProjectPanelFocus,configureExternalLinks,createHomeVisualFallback,finalizeSiteLoader,focusFirstProjectPanelElement,getActiveProjectPanel,getProjectPanelFocusableElements,isInternalUrl,isPlaceholderLink,loadScriptOnce,prefersReducedMotion,restoreProjectPanelFocus,setPlaceholderLinkState,setProjectPanelBackgroundInert,waitForWindowLoad,withTimeout}=siteUtils,siteShell=window.SiteShell.create({routeShell,pageRoot,menuTrigger,menuPanel,languageOptions,uiState,translations,menuFocusableSelector:MENU_FOCUSABLE_SELECTOR,menuCloseDuration:MENU_CLOSE_DURATION,menuHomeRevealDelay:MENU_HOME_REVEAL_DELAY,isPortfolioActive}),{bindLanguageOptions,bindMenuInteractions,getMenuFocusableElements,setLanguage,setMenuState,setProjectPanelCloseHandler,updateActiveMenu}=siteShell,sitePageBehaviors=window.SitePageBehaviors.create({getProjectPageShell,getAboutPageShell,getContactPageShell,waitForWindowLoad}),{bindContactForm,bindKeyboardScroll,bindTitleGlitch,getProjectScrollRoot,prepareExploreActionIntro,prepareHomeTitleIntro,preparePageShellIntro,resetRouteBehaviors,revealExploreActionIntro,revealHomeTitleIntro,scheduleProjectScrollIndicatorSetup,setupAboutFooterReveal,setupContactFooterReveal,setupHomeMobileScrollState,setupMobilePlanetHeroScroll,setupProjectFooterReveal,setupRevealBlocks,suppressGridLinesFlashOnce}=sitePageBehaviors;let homeVisuals=createHomeVisualFallback(),homeVisualsHydrated=!1,homeVisualsReadyPromise=null;const siteRouter=window.SiteRouter.create({menuRouteIds,routeShell,pageRoot,pageStyleLink,metaDescriptionTag,metaThemeColorTag,globeRoot,starsCanvas,uiState,routeTemplates:siteContent.routeTemplates||{},routeClassNames:["home-page","portfolio-page","about-page","about-theme-light","progress-and-cases-page","contact-page","project-page","project-page-dark","project-page-swag","project-page-mmhc","psy-project","privacy-page","legal-page"],waitForWindowLoad,withTimeout,configureExternalLinks,getProjectScrollRoot,bindContactForm,bindTitleGlitch,prepareHomeTitleIntro,preparePageShellIntro,resetRouteBehaviors,scheduleProjectScrollIndicatorSetup,setupAboutFooterReveal,setupContactFooterReveal,setupHomeMobileScrollState,setupMobilePlanetHeroScroll,setupProjectFooterReveal,setupRevealBlocks,suppressGridLinesFlashOnce,setLanguage,setMenuState,updateActiveMenu,ensureHomeVisuals:m=>ensureHomeVisualsReady(m),getHomeVisuals:()=>homeVisuals,finalizeSiteLoader}),{bindDocumentNavigation,bindHistoryNavigation,initialize,navigateToRoute,normalizePath,syncHomePortfolioUrl}=siteRouter;function createHomeVisualsInstance(){return!window.SiteHomeVisuals||typeof window.SiteHomeVisuals.create!="function"?createHomeVisualFallback():window.SiteHomeVisuals.create({menuRouteIds,createHomeVisualFallback,focusFirstProjectPanelElement,captureProjectPanelFocus,restoreProjectPanelFocus,isInternalUrl,isPlaceholderLink,setPlaceholderLinkState,setProjectPanelBackgroundInert,prefersReducedMotion,prepareExploreActionIntro,prepareHomeTitleIntro,revealExploreActionIntro,revealHomeTitleIntro,navigateToRoute,normalizePath,syncHomePortfolioUrl,updateActiveMenu,uiState,portfolioPins,portfolioProjectDetails,starsCanvas,starsContext,globeRoot,homePixelRatioLimit:HOME_PIXEL_RATIO_LIMIT,isPortfolioActive})}function wireProjectPanelCloseHandler(){setProjectPanelCloseHandler(()=>{homeVisuals.closeProjectPanel()})}function getRuntimeScriptPath(m){if(window.location.protocol==="file:")return m;const b=m.includes("?")?"&":"?";return`/${m.replace(/^\/+/,"")}${b}v=${RUNTIME_SCRIPT_VERSION}`}function ensureHomeVisualsReady({globe:m=!0}={}){return m?homeVisualsHydrated?m&&homeVisuals.ensureGlobeReady?homeVisuals.ensureGlobeReady().then(()=>homeVisuals):Promise.resolve(homeVisuals):homeVisualsReadyPromise?homeVisualsReadyPromise.then(b=>m&&b.ensureGlobeReady?b.ensureGlobeReady().then(()=>b):b):(homeVisualsReadyPromise=Promise.all([loadScriptOnce("/assets/cache-v1/df65e5cbe6c623810718/home.js"),loadScriptOnce(getRuntimeScriptPath("assets/cache-v1/6b1ab6a622c2884fd7e4/js/three.min.js"))]).then(()=>(homeVisuals.show(!1),homeVisuals=createHomeVisualsInstance(),homeVisualsHydrated=!0,wireProjectPanelCloseHandler(),m&&homeVisuals.ensureGlobeReady?homeVisuals.ensureGlobeReady():Promise.resolve())).then(()=>homeVisuals).catch(b=>(console.warn("Home visual runtime failed to load lazily.",b),homeVisuals=createHomeVisualFallback(),homeVisualsHydrated=!1,wireProjectPanelCloseHandler(),homeVisuals)).finally(()=>{homeVisualsReadyPromise=null}),homeVisualsReadyPromise):Promise.resolve(homeVisuals)}wireProjectPanelCloseHandler(),bindLanguageOptions(),bindMenuInteractions(),bindDocumentNavigation(),bindHistoryNavigation(),bindKeyboardScroll(),bindMediaProtection(),document.addEventListener("keydown",m=>{if(m.key==="Escape"){const b=document.querySelector(".project-panel.is-open .project-panel-close");if(b){b.click();return}if(uiState.route&&uiState.route.id==="home"&&document.body.classList.contains("home-projects-focus")&&!document.body.classList.contains("menu-open")&&homeVisuals.returnToHome()){m.preventDefault();return}}if(m.key==="Tab"){const b=getProjectPanelFocusableElements();if(b.length){const O=getActiveProjectPanel(),l=b[0],r=b[b.length-1],o=document.activeElement;if(m.shiftKey&&(o===l||!O?.contains(o))){m.preventDefault(),r.focus();return}if(!m.shiftKey&&(o===r||!O?.contains(o))){m.preventDefault(),l.focus();return}}}if(m.key==="Tab"&&document.body.classList.contains("menu-open")&&!document.body.classList.contains("menu-closing")){const b=[menuTrigger,...getMenuFocusableElements()],O=b[0],l=b[b.length-1];if(b.length&&O&&l){const r=document.activeElement;if(m.shiftKey&&(r===O||r===menuPanel)){m.preventDefault(),l.focus();return}if(!m.shiftKey&&(r===l||!menuPanel.contains(r))){m.preventDefault(),O.focus();return}}}m.key==="Escape"&&document.body.classList.contains("menu-open")&&setMenuState(!1)}),document.addEventListener("click",m=>{m.target.closest("[data-placeholder-link='true']")&&m.preventDefault()}),window.addEventListener("keydown",m=>{m.key==="Tab"&&document.body.classList.add("using-keyboard")},{passive:!0}),window.addEventListener("pointerdown",()=>{document.body.classList.remove("using-keyboard")},{passive:!0}),window.addEventListener("pointermove",()=>{document.body.classList.remove("pointer-idle"),document.body.classList.add("menu-hover-enabled")},{once:!0,passive:!0}),window.addEventListener("pageshow",m=>{m.persisted&&(suppressGridLinesFlashOnce(),window.dispatchEvent(new Event("resize")))});const initialRoute=normalizePath(window.location.pathname),initializeSite=initialRoute.id==="home"?ensureHomeVisualsReady().then(()=>initialize()):initialize(),initialLoaderFailsafeDelay=initialRoute.id==="home"?5200:2600,initialLoaderFailsafeId=window.setTimeout(()=>{finalizeSiteLoader({hideImmediately:!0})},initialLoaderFailsafeDelay);initializeSite.then(()=>{window.clearTimeout(initialLoaderFailsafeId)}).catch(()=>{window.clearTimeout(initialLoaderFailsafeId),finalizeSiteLoader({hideImmediately:!0})}),window.matchMedia("(max-width: 991px)").addEventListener("change",()=>{document.querySelector(".project-hero-responsive-video video")?.load()}),(()=>{var m=()=>{window.va||(window.va=function(...L){window.vaq||(window.vaq=[]),window.vaq.push(L)})},b="@vercel/analytics",O="2.0.1";function l(){return typeof window<"u"}function r(){try{let L="production";if(L==="development"||L==="test")return"development"}catch{}return"production"}function o(L="auto"){if(L==="auto"){window.vam=r();return}window.vam=L}function T(){return(l()?window.vam:r())||"production"}function f(){return T()==="development"}function u(L){return L.scriptSrc?p(L.scriptSrc):f()?"https://va.vercel-scripts.com/v1/script.debug.js":L.basePath?p(`${L.basePath}/insights/script.js`):"/_vercel/insights/script.js"}function w(L,Q){var Y;let E=L;if(Q)try{E={...(Y=JSON.parse(Q))==null?void 0:Y.analytics,...L}}catch{}o(E.mode);let $={sdkn:b+(E.framework?`/${E.framework}`:""),sdkv:O};return E.disableAutoTrack&&($.disableAutoTrack="1"),E.viewEndpoint&&($.viewEndpoint=p(E.viewEndpoint)),E.eventEndpoint&&($.eventEndpoint=p(E.eventEndpoint)),E.sessionEndpoint&&($.sessionEndpoint=p(E.sessionEndpoint)),f()&&E.debug===!1&&($.debug="false"),E.dsn&&($.dsn=E.dsn),E.endpoint?$.endpoint=E.endpoint:E.basePath&&($.endpoint=p(`${E.basePath}/insights`)),{beforeSend:E.beforeSend,src:u(E),dataset:$}}function p(L){return L.startsWith("http://")||L.startsWith("https://")||L.startsWith("/")?L:`/${L}`}function S(L={debug:!0},Q){var Y;if(!l())return;let{beforeSend:E,src:$,dataset:ye}=w(L,Q);if(m(),E&&((Y=window.va)==null||Y.call(window,"beforeSend",E)),document.head.querySelector(`script[src*="${$}"]`))return;let oe=document.createElement("script");oe.src=$;for(let[k,N]of Object.entries(ye))oe.dataset[k]=N;oe.defer=!0,oe.onerror=()=>{let k=f()?"Please check if any ad blockers are enabled and try again.":"Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.";console.log(`[Vercel Web Analytics] Failed to load script from ${$}. ${k}`)},document.head.appendChild(oe)}function A({route:L,path:Q}){var Y;(Y=window.va)==null||Y.call(window,"pageview",{route:L,path:Q})}var D=()=>{window.si||(window.si=function(...L){window.siq=window.siq||[],window.siq.push(L)})},U="@vercel/speed-insights",M="2.0.0";function K(){return typeof window<"u"}function me(){try{let L="production";if(L==="development"||L==="test")return"development"}catch{}return"production"}function J(){return me()==="development"}function le(L){return L.scriptSrc?ie(L.scriptSrc):J()?"https://va.vercel-scripts.com/v1/speed-insights/script.debug.js":L.dsn?"https://va.vercel-scripts.com/v1/speed-insights/script.js":L.basePath?ie(`${L.basePath}/speed-insights/script.js`):"/_vercel/speed-insights/script.js"}function fe(L,Q){var Y;let E=L;if(Q)try{E={...(Y=JSON.parse(Q))==null?void 0:Y.speedInsights,...L}}catch{}let $={sdkn:U+(E.framework?`/${E.framework}`:""),sdkv:M};return E.sampleRate&&($.sampleRate=E.sampleRate.toString()),E.route&&($.route=E.route),J()&&E.debug===!1&&($.debug="false"),E.dsn&&($.dsn=E.dsn),E.endpoint?$.endpoint=ie(E.endpoint):E.basePath&&($.endpoint=ie(`${E.basePath}/speed-insights/vitals`)),{src:le(E),beforeSend:E.beforeSend,dataset:$}}function ie(L){return L.startsWith("http://")||L.startsWith("https://")||L.startsWith("/")?L:`/${L}`}function de(L={},Q){var Y;if(!K()||L.route===null)return null;D();let{beforeSend:E,src:$,dataset:ye}=fe(L,Q);if(document.head.querySelector(`script[src*="${$}"]`))return null;E&&((Y=window.si)==null||Y.call(window,"beforeSend",E));let oe=document.createElement("script");oe.src=$,oe.defer=!0;for(let[k,N]of Object.entries(ye))oe.dataset[k]=N;return oe.onerror=()=>{console.log(`[Vercel Speed Insights] Failed to load script from ${$}. Please check if any content blockers are enabled and try again.`)},document.head.appendChild(oe),{setRoute:k=>{oe.dataset.route=k??void 0}}}if(location.hostname==="claudiuangheloni.com"){let L=function($){let ye=new URL($.url,location.origin);return ye.search="",ye.hash="",{...$,url:ye.href}},Q=function($){!$||$===E||(E=$,A({path:$,route:$}),Y&&Y.setRoute($))};S({mode:"production",debug:!1,disableAutoTrack:!0,beforeSend:L});let Y=de({debug:!1,beforeSend:L}),E=null;window.addEventListener("site:route-ready",$=>Q($.detail.path)),window.addEventListener("load",()=>Q(location.pathname),{once:!0})}})();
