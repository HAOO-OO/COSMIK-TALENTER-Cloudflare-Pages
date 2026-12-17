(function(){const m=window.AudioContext||window.webkitAudioContext,y="assets/cache-v1/46f9d2a5a681cd9f6318/assets/space-01.mp3",O=.12,c="ca-ambient-enabled";let n=null,t=null,I=null,g=null,u=0,v=!1,p=null,w=E(c)==="false",T=!1,D=!1,Y=!1,M=!1,U=null,pe=null,Z=null,le=null,ne=null,ue=null;function de(){n||m&&(n=new m,I=n.createGain(),t=n.createGain(),I.gain.value=.54,t.gain.value=.62,t.connect(I),I.connect(n.destination),g=X())}function A(){return n?n.currentTime:0}function X(){const s=n.sampleRate*2,S=n.createBuffer(1,s,n.sampleRate),L=S.getChannelData(0);for(let q=0;q<s;q+=1)L[q]=(Math.random()*2-1)*.18;return S}function G(){const s=new Audio(y);return s.preload="auto",s.loop=!0,s.volume=O,s.playsInline=!0,s}function E(s){try{return window.sessionStorage.getItem(s)}catch{return null}}function B(s,S){try{if(S===null||typeof S>"u"){window.sessionStorage.removeItem(s);return}window.sessionStorage.setItem(s,String(S))}catch{}}function ye(){return E(c)==="true"}function te(s){B(c,s?"true":"false")}function k(){if(pe)try{pe.disconnect()}catch{}if(Z)try{Z.disconnect()}catch{}pe=null,Z=null,le=null,ne=null,ue=null}function z(){if(de(),!(!n||!U||ue===U)){k();try{pe=n.createMediaElementSource(U),Z=n.createAnalyser(),Z.fftSize=128,Z.smoothingTimeConstant=.82,le=new Uint8Array(Z.frequencyBinCount),ne=new Uint8Array(Z.fftSize),pe.connect(Z),Z.connect(n.destination),ue=U}catch{k()}}}function ie(){U&&(U.pause(),ue===U&&k(),U.removeAttribute("src"),U.load(),U=null)}function W(){!Y||w||M||(M=!0,T=!0,ie(),U=G(),z(),F())}function J(){de(),z(),!(v&&(!n||n.state==="running"))&&(v=!0,!(!n||n.state==="running")&&(p||(p=n.resume().catch(()=>{}).finally(()=>{p=null}))))}function oe(s=5){if(!U||U.paused||!M||!Z||!le||!ne)return Array.from({length:s},()=>0);Z.getByteFrequencyData(le),Z.getByteTimeDomainData(ne);let S=0,L=0;const q=Math.max(4,Math.floor(le.length*.18));for(let ce=0;ce<ne.length;ce+=1){const he=(ne[ce]-128)/128;S+=he*he}for(let ce=0;ce<q;ce+=1)L+=le[ce];const _=Math.sqrt(S/Math.max(ne.length,1)),ge=L/Math.max(q,1);return Array.from({length:s},(ce,he)=>{const Ae=s===1?.5:he/(s-1),fe=Math.round((Ae*.82+.05)*(le.length-1)),ve=Math.max(2,Math.floor(le.length*.08)),Te=Math.max(0,fe-ve),Le=Math.min(le.length,fe+ve+1);let Ke=0;for(let xe=Te;xe<Le;xe+=1)Ke+=le[xe];const qe=Ke/Math.max(Le-Te,1)/92,Ne=ge/128,Re=_*4.2,Ze=qe*.56+Ne*.18+Re*(.72+Ae*.18);return Math.max(0,Math.min(1,Math.pow(Ze,.72)))})}function h(){T=!1,M=!1,U&&U.pause()}function R(){if(!U){W();return}T=!0,M=!0,z(),F()}function F(){const s=U;s.play().then(()=>{s!==U||w||(te(!0),n?.state==="suspended"&&n.resume().catch(()=>{}))}).catch(()=>{s===U&&s.paused&&(M=!1)})}function Q(){return!!(U&&M&&!U.paused)}function se(){return ye()?(D=!0,T=!0,R(),!0):!1}function Ie(){return Y=!0,D=!0,w=!w,te(!w),a(),w?(h(),!1):(R(),!0)}function Ee(s){if(de(),!n||!t)return;const{frequency:S=440,type:L="sine",duration:q=.12,volume:_=.02,attack:ge=.004,release:ce=.08,detune:he=0}=s,Ae=n.createOscillator(),fe=n.createGain(),ve=A(),Te=ve+q;Ae.type=L,Ae.frequency.setValueAtTime(S,ve),Ae.detune.setValueAtTime(he,ve),fe.gain.setValueAtTime(1e-4,ve),fe.gain.exponentialRampToValueAtTime(Math.max(_,2e-4),ve+ge),fe.gain.exponentialRampToValueAtTime(1e-4,Te+ce),Ae.connect(fe),fe.connect(t),Ae.start(ve),Ae.stop(Te+ce+.02)}function je(s){if(de(),!n||!g||!t)return;const{duration:S=.08,volume:L=.012}=s,q=n.createBufferSource(),_=n.createBiquadFilter(),ge=n.createGain(),ce=A(),he=ce+S;q.buffer=g,q.loop=!0,_.type="bandpass",_.frequency.setValueAtTime(2200,ce),_.Q.setValueAtTime(1.2,ce),ge.gain.setValueAtTime(1e-4,ce),ge.gain.exponentialRampToValueAtTime(Math.max(L,2e-4),ce+.006),ge.gain.exponentialRampToValueAtTime(1e-4,he),q.connect(_),_.connect(ge),ge.connect(t),q.start(ce),q.stop(he+.02)}function be(){const s=performance.now();s<u||(u=s+60,Ee({frequency:7040,type:"square",duration:.008,volume:.05,attack:5e-4,release:.008}),Ee({frequency:9880,type:"sine",duration:.006,volume:.034,attack:5e-4,release:.007,detune:22}),Ee({frequency:12160,type:"sine",duration:.004,volume:.022,attack:5e-4,release:.006,detune:14}),je({duration:.006,volume:.008}))}function re(){Ee({frequency:4680,type:"triangle",duration:.012,volume:.04,attack:7e-4,release:.01}),Ee({frequency:9280,type:"square",duration:.009,volume:.03,attack:5e-4,release:.009}),Ee({frequency:13240,type:"sine",duration:.006,volume:.024,attack:5e-4,release:.006,detune:24}),je({duration:.006,volume:.01})}function Me(s){s.forEach(S=>{document.querySelectorAll(S).forEach(L=>{L.dataset.audioBound!=="true"&&(L.dataset.audioBound="true",L.addEventListener("pointerenter",()=>{J(),be()}),L.addEventListener("click",()=>{J(),re()}))})})}function Be(){const s=()=>{Y=!0,D=!0,J(),T&&!M&&W(),window.removeEventListener("pointerdown",s),window.removeEventListener("keydown",s),window.removeEventListener("touchstart",s)};window.addEventListener("pointerdown",s,{once:!0}),window.addEventListener("keydown",s,{once:!0}),window.addEventListener("touchstart",s,{once:!0})}function e(){!T||!D||R()}document.addEventListener("visibilitychange",()=>{document.hidden||T&&!M&&e()}),window.addEventListener("beforeunload",()=>{ie()}),window.addEventListener("load",()=>{M||se()}),window.addEventListener("pageshow",()=>{M||window.setTimeout(()=>{M||se()},120)});const o=document.createElement("button");o.className="music-toggle",o.type="button",o.setAttribute("aria-label","Mute background music"),o.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M3 9h4l5-4v14l-5-4H3z"/>
    <path class="music-on" d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>
    <path class="music-off" d="m16 9 6 6m0-6-6 6"/>
  </svg>`;function a(){o.setAttribute("aria-pressed",String(w)),o.title=w?"Unmute background music":"Mute background music"}a(),o.addEventListener("click",()=>{J(),Ie()}),document.querySelector(".language-switch")?.before(o),Be(),window.SiteAudio={bindInteractiveSounds:Me,prime:J,playHoverSound:be,playClickSound:re,getAmbientSpectrum:oe,toggleAmbient:Ie,isAmbientPlaying:Q,shouldRestoreAmbient:ye,restoreAmbient:se,startAmbient(){w||(D=!0,T=!0,W())},allowAmbient(){D=!0}}})();function renderHomeRecognition(m){return`<nav class="home-recognition home-recognition-${m}" aria-label="Selected recognition" data-i18n-aria-label="recognitionLabel">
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
  </nav>`}function renderOrbitStars(){return[["acubens","01","One"],["asellus-borealis","02","Two","Motion fragment"],["asellus-australis","03","Three","Archive piece"],["altarf","04","Four","Visual sketch"],["tegmine","05","Five","Private system"],["iota","06","Six","Unreleased concept"]].map(([y,O,c])=>`<li class="personal-star personal-star-${y}">
              <button type="button" class="personal-star-button" aria-label="${O}" data-i18n-aria-label="personalStar${c}Aria">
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
      `},window.SiteContent.translations.en.progressAndCases={footerPage:"MORE CASES",waitForIt:"(AI-DRIVEN)",mobileAboutTitle:"MORE CASES",introKicker:"Viral Content Studio",secondStoryKicker:"Light Mirror",introYear:"2026-",introTitleLine1:"CONTENT PRODUCTION",introTitleLine2:"MANAGEMENT PLATFORM",introBody:"Viral Content Studio helps teams turn saved posts into campaigns that promote their products. Creators can analyze top-performing posts, schedule projects, assign tasks, and quickly find the product assets they need. With AI templates, they can turn product images into campaign visuals and short videos. (Ongoing improvements)"},(function(){const m=window.SiteContent;if(!m||!m.routeTemplates||!m.translations)return;const y="project-page project-page-dark",O="project.css?v=20261214-b1",c="#050608",n=e=>`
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
    <p class="corner-text corner-text-right project-corner-right corner-text-deferred" data-i18n="projectFooter">${t(e)}</p>
  `;function t(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function I(e,o){return[...e,o||""].join(" ").replace(/\s+/g," ").trim()}function g(e){const o=[`--project-glitch-image: url('${e.src}')`];return e.position&&(o.push(`--project-glitch-position: ${e.position}`),o.push(`--project-media-position: ${e.position}`)),e.frameWidth&&o.push(`--project-frame-max-width: ${e.frameWidth}`),t(o.join("; "))}function u(e){const o=e.titleLines||[],a=e.titleAccent||"",s=t(I(o,a)),S=e.logoSrc?`
        <span class="glitch-heading-line project-title-logo-line">
          <img
            class="project-title-logo${e.logoClass?` ${t(e.logoClass)}`:""}"
            src="${t(e.logoSrc)}"
            alt="${t(e.logoAlt||"")}"
            width="${e.logoSize?.[0]??156}"
            height="${e.logoSize?.[1]??121}"
            loading="eager"
            decoding="async"
            style="width: var(--project-title-logo-width, clamp(108px, 12vw, 156px)); height: auto; display: block;"
          >
        </span>
      `:"";return`
      <h1 class="project-contact-heading glitch-heading" data-text="${s}">
        ${S}
        ${o.map((L,q)=>{const _=`projectHeroTitleLine${q+1}`;return a&&q===o.length-1?`
              <span class="glitch-heading-line glitch-heading-line-inline">
                <span data-i18n="${_}">${t(L)}</span>
                <span class="glitch-heading-muted" data-i18n="projectHeroTitleAccent">${t(a)}</span>
              </span>
            `:`<span class="glitch-heading-line" data-i18n="${_}">${t(L)}</span>`}).join("")}
      </h1>
    `}function v(e,o){return`
      <h2 class="project-section-title glitch-heading" data-text="${t(I(e||[]))}">
        ${(e||[]).map((s,S)=>`
          <span class="glitch-heading-line" data-i18n="${o}${S+1}">${t(s)}</span>
        `).join("")}
      </h2>
    `}function p(e){if(e.portraitSrc)return`<div class="project-hero-media project-hero-media-main project-hero-responsive-video">
          <video class="project-hero-video project-glitch-media-base" controls data-lazy-play muted playsinline preload="none" aria-label="${t(e.alt)}">
            <source media="(max-width: 991px)" src="${t(e.portraitSrc)}" type="video/mp4">
            <source src="${t(e.src)}" type="video/mp4">
          </video>
        </div>`;if(e.type==="video"){const o=e.poster?` poster="${t(e.poster)}"`:"";return`
        <div class="project-hero-media project-hero-media-main project-glitch-media project-glitch-media-video">
          <div class="project-glitch-layer project-glitch-layer-a" aria-hidden="true">
            <video class="project-glitch-clone" data-lazy-play muted loop playsinline preload="none" tabindex="-1"${o}>
              <source src="${t(e.src)}" type="video/mp4">
            </video>
          </div>
          <div class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></div>
          <div class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></div>
          <div class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></div>
          <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
          <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
          <video class="project-hero-video project-glitch-media-base" data-lazy-play muted loop playsinline preload="none" aria-label="${t(e.alt||"")}"${o}>
            <source src="${t(e.src)}" type="video/mp4">
          </video>
        </div>
      `}return`
      <figure class="project-hero-media project-hero-media-main project-glitch-media project-glitch-media-image" style="${g(e)}">
        <span class="project-glitch-layer project-glitch-layer-a" aria-hidden="true"></span>
        <span class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></span>
        <span class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></span>
        <span class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></span>
        <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
        <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
        <img class="project-glitch-media-base" src="${t(e.src)}" alt="${t(e.alt||"")}" loading="eager" decoding="async">
      </figure>
    `}function w(e){return(e||[]).map((o,a)=>`
      <div class="project-stat">
        <span class="project-stat-label" data-i18n="projectStatLabel${a+1}">${t(o.label)}</span>
        <span class="project-stat-value" data-i18n="projectStatValue${a+1}">${t(o.value)}</span>
      </div>
    `).join("")}function T(e,o,a){return(e||[]).map((s,S)=>`
      <div class="project-detail-row">
        <span class="project-detail-label" data-i18n="${o}${S+1}">${t(s.label)}</span>
        <span class="project-detail-value" data-i18n="${a}${S+1}">${t(s.value)}</span>
      </div>
    `).join("")}function D(e){if(!e||!Array.isArray(e.items)||!e.items.length)return"";if(e.systemMap)return`
        <section class="project-venues swag-system-map-section reveal-block">
          <div class="project-content-shell project-content-shell-rail">
            <div class="project-copy-column">
              <div class="project-section-head">
                <span class="project-contact-kicker" data-i18n="projectMarksKicker">${t(e.kicker)}</span>
              </div>
              <div class="swag-system-map" aria-label="${t(e.systemMap.aria||e.kicker)}">
                <div class="swag-system-orbit swag-system-orbit-top">
                  ${ne(e.systemMap.nodes.live,"swagSystemLive","swag-system-node-secondary")}
                </div>
                <div class="swag-system-connector-vertical" aria-hidden="true"></div>
                <div class="swag-system-row swag-system-row-core">
                  ${ne(e.systemMap.nodes.marketplace,"swagSystemMarketplace","swag-system-node-side")}
                  <span class="swag-system-connector swag-system-connector-horizontal" aria-hidden="true"></span>
                  ${ne(e.systemMap.nodes.core,"swagSystemCore","swag-system-node-core")}
                  <span class="swag-system-connector swag-system-connector-horizontal" aria-hidden="true"></span>
                  ${ne(e.systemMap.nodes.creator,"swagSystemCreator","swag-system-node-side")}
                </div>
                <div class="swag-system-connector-vertical" aria-hidden="true"></div>
                <div class="swag-system-row swag-system-row-support">
                  ${ne(e.systemMap.nodes.rewards,"swagSystemRewards","swag-system-node-secondary")}
                  <span class="swag-system-connector swag-system-connector-horizontal" aria-hidden="true"></span>
                  ${ne(e.systemMap.nodes.community,"swagSystemCommunity","swag-system-node-secondary")}
                  <span class="swag-system-connector swag-system-connector-horizontal" aria-hidden="true"></span>
                  ${ne(e.systemMap.nodes.swaggy,"swagSystemSwaggy","swag-system-node-secondary")}
                </div>
              </div>
            </div>
          </div>
        </section>
      `;const o=e.items.every(a=>a&&typeof a=="object"&&a.logoSrc);return`
      <section class="project-venues reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="projectMarksKicker">${t(e.kicker)}</span>
            </div>
            <div class="project-venues-grid${o?" project-venues-grid-logos-only":""}">
              ${e.items.map((a,s)=>`
                <div
                  class="project-venue-mark${a&&typeof a=="object"&&a.logoSrc?" project-venue-mark-has-logo":""}"
                  ${a&&typeof a=="object"&&a.logoSrc?`aria-label="${t(a.logoAlt||a.label||"")}"`:`data-i18n="projectMark${s+1}"`}
                >
                  ${a&&typeof a=="object"&&a.logoSrc?`
                      <img
                        class="project-venue-mark-logo${a.logoClass?` ${t(a.logoClass)}`:""}"
                        src="${t(a.logoSrc)}"
                        alt="${t(a.logoAlt||a.label||"")}"
                        loading="lazy"
                        decoding="async"
                      >
                    `:t(a&&typeof a=="object"?a.label:a)}
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </section>
    `}function Y(e){return!e||!Array.isArray(e.items)||!e.items.length?"":`
      <section class="project-recognition reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="projectRecognitionKicker">${t(e.kicker)}</span>
            </div>
            <div class="project-recognition-list">
              ${e.items.map((o,a)=>`
                <article class="project-recognition-item">
                  <h3 data-i18n="projectRecognitionVenue${a+1}">${t(o.venue)}</h3>
                  <p data-i18n="projectRecognitionBody${a+1}">${t(o.body)}</p>
                  <ul>
                    ${(o.entries||[]).map((s,S)=>`
                      <li data-i18n="projectRecognitionItem${a+1}${S+1}">${t(s)}</li>
                    `).join("")}
                  </ul>
                </article>
              `).join("")}
            </div>
          </div>
        </div>
      </section>
    `}function M(e){return(e||[]).map((o,a)=>`
        <article class="project-framework-item">
          <span class="project-framework-index">${String(a+1).padStart(2,"0")}</span>
          <h3 data-i18n="projectFrameworkItem${a+1}Title">${t(o.title)}</h3>
          <p data-i18n="projectFrameworkItem${a+1}Body">${t(o.body)}</p>
        </article>
      `).join("")}function U(e,o=""){const a=e.imageClass?`${t(e.imageClass)} project-glitch-media-base`:"project-glitch-media-base";return`
      <figure class="${["project-gallery-card","project-glitch-media","project-glitch-media-image",o].filter(Boolean).join(" ")}" style="${g(e)}">
        <span class="project-glitch-layer project-glitch-layer-a" aria-hidden="true"></span>
        <span class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></span>
        <span class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></span>
        <span class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></span>
        <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
        <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
        <img class="${a}" src="${t(e.src)}" alt="${t(e.alt||"")}" loading="lazy" decoding="async">
      </figure>
    `}function pe(e){return(e||[]).map(o=>{if(o.type==="demo")return`<div class="project-gallery-media-band reveal-block">
          <iframe class="project-mobile-demo" data-lazy-src="${t(o.src)}" title="${t(o.title)}" loading="lazy"></iframe>
        </div>`;if(o.layout==="pair"&&Array.isArray(o.items)&&o.items.length===2){const a=[];return o.frameWidth&&a.push(`--project-frame-max-width: ${o.frameWidth}`),`
          <div class="project-gallery-media-band project-gallery-media-band-pair reveal-block">
            <div class="project-gallery-pair-shell"${a.length?` style="${t(a.join("; "))}"`:""}>
              ${o.items.map((s,S)=>U(s,`project-gallery-card-pair project-gallery-card-pair-${S+1}`)).join("")}
            </div>
          </div>
        `}return`
        <div class="project-gallery-media-band reveal-block">
          ${U(o,"project-gallery-card-full")}
        </div>
      `}).join("")}function Z(e,o="projectGalleryFocus"){return!e||!e.kicker||!e.href||!e.label?"":`
      <div class="project-gallery-focus reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-gallery-focus-nav">
              <p class="project-gallery-focus-title" data-i18n="${t(o)}Kicker">
                <span class="project-explore-link-label">${t(e.kicker)}</span>
              </p>
              <a
                class="project-explore-link project-explore-link-next project-gallery-focus-url"
                href="${t(e.href)}"
                target="_blank"
                rel="noreferrer noopener"
                data-i18n="${t(o)}Label"
              >
                <span class="project-explore-link-label">${t(e.label)}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    `}function le(e,o="projectFortunas"){if(!e||!e.logoSrc||!Array.isArray(e.variations)||!e.variations.length)return"";const a=e.typography||{},s=S=>`
      <img
        class="project-fortunas-variation"
        src="${t(S.src)}"
        alt="${t(S.alt||"")}"
        loading="lazy"
        decoding="async"
      >
    `;return`
      <div class="project-fortunas-identity reveal-block">
        <div class="project-fortunas-logo-hero">
          <img
            src="${t(e.logoSrc)}"
            alt="${t(e.logoAlt||"")}"
            width="1000"
            height="1000"
            loading="lazy"
            decoding="async"
          >
        </div>

        <span class="project-brand-divider" aria-hidden="true"></span>

        <section class="project-fortunas-variations">
          <p class="project-brand-label" data-i18n="${t(o)}VariationLabel">${t(e.variationLabel||"01. Logo variations")}</p>
          <div class="project-fortunas-variation-grid">
            ${e.variations.map(s).join("")}
          </div>
        </section>

        <span class="project-brand-divider" aria-hidden="true"></span>

        <section class="project-fortunas-type">
          <p class="project-brand-label" data-i18n="${t(o)}TypographyLabel">${t(a.label||"02. Typography")}</p>
          <div class="project-brand-type-grid">
            <div class="project-brand-type-sample" aria-hidden="true">Aa</div>
            <div class="project-brand-type-specimen">
              <p class="project-brand-type-name" data-i18n="${t(o)}Typeface">${t(a.typeface||"Averia Serif")}</p>
              <p class="project-brand-type-letters" aria-label="${t(a.typeface||"Averia Serif")} alphabet sample">
                ABCDEFGHIJKLMN<br>
                OPQRSTUVWXYZ<br>
                0123456789
              </p>
              <p class="project-brand-type-meta">
                <span data-i18n="${t(o)}Weight">${t(a.weight||"Regular")}</span>
                <span data-i18n="${t(o)}Case">${t(a.caseLabel||"All caps")}</span>
              </p>
            </div>
          </div>
        </section>
      </div>
    `}function ne(e,o,a){return`
      <article class="swag-system-node ${a}">
        <h3 data-i18n="${o}Title">${t(e.title)}</h3>
        <p data-i18n="${o}Body">${t(e.body)}</p>
      </article>
    `}function ue(e,o="projectOrchard"){if(!e||!e.logoSrc)return"";const a=e.typography||{};return`
      <div class="project-fortunas-identity project-orchard-identity reveal-block">
        <div class="project-fortunas-logo-hero project-orchard-logo-hero">
          <img
            class="project-orchard-logo"
            src="${t(e.logoSrc)}"
            alt="${t(e.logoAlt||"")}"
            width="1000"
            height="1000"
            loading="lazy"
            decoding="async"
          >
        </div>

        <span class="project-brand-divider" aria-hidden="true"></span>

        <section class="project-fortunas-type project-orchard-type">
          <p class="project-brand-label" data-i18n="${t(o)}TypographyLabel">${t(a.label||"01. Typography")}</p>
          <div class="project-brand-type-grid">
            <div class="project-brand-type-sample" aria-hidden="true">Aa</div>
            <div class="project-brand-type-specimen">
              <p class="project-brand-type-name" data-i18n="${t(o)}Typeface">${t(a.typeface||"Cormorant Garamond")}</p>
              <p class="project-brand-type-letters" aria-label="${t(a.typeface||"Cormorant Garamond")} alphabet sample">
                ABCDEFGHIJKLMN<br>
                OPQRSTUVWXYZ<br>
                0123456789
              </p>
              <p class="project-brand-type-meta">
                <span data-i18n="${t(o)}Weight">${t(a.weight||"Bold")}</span>
                <span data-i18n="${t(o)}Case">${t(a.caseLabel||"Title case / uppercase")}</span>
              </p>
            </div>
          </div>
        </section>
      </div>
    `}function de(e){if(!e||!e.iconSrc||!e.wordmarkSrc)return"";const o=e.typography||{};return`
      <div class="project-brand-identity reveal-block">
        <div class="project-brand-wordmark-hero">
          <img
            src="${t(e.wordmarkSrc)}"
            alt="${t(e.wordmarkAlt||"")}"
            width="976"
            height="111"
            loading="lazy"
            decoding="async"
          >
        </div>

        <span class="project-brand-divider" aria-hidden="true"></span>

        <div class="project-brand-grid">
          <section class="project-brand-cell project-brand-cell-icon">
            <p class="project-brand-label" data-i18n="projectBrandIdentityIconLabel">${t(e.iconLabel||"01. Icon")}</p>
            <img
              class="project-brand-icon"
              src="${t(e.iconSrc)}"
              alt="${t(e.iconAlt||"")}"
              width="153"
              height="152"
              loading="lazy"
              decoding="async"
            >
          </section>

          <section class="project-brand-cell project-brand-cell-wordmark">
            <p class="project-brand-label" data-i18n="projectBrandIdentityWordmarkLabel">${t(e.wordmarkLabel||"02. Wordmark")}</p>
            <img
              class="project-brand-wordmark"
              src="${t(e.wordmarkSrc)}"
              alt="${t(e.wordmarkAlt||"")}"
              width="976"
              height="111"
              loading="lazy"
              decoding="async"
            >
          </section>
        </div>

        <span class="project-brand-divider" aria-hidden="true"></span>

        <section class="project-brand-typography">
          <p class="project-brand-label" data-i18n="projectBrandIdentityTypographyLabel">${t(o.label||"03. Typography")}</p>
          <div class="project-brand-type-grid">
            <div class="project-brand-type-sample" aria-hidden="true">Aa</div>
            <div class="project-brand-type-specimen">
              <p class="project-brand-type-name" data-i18n="projectBrandIdentityTypeface">${t(o.typeface||"Adobe Devanagari")}</p>
              <p class="project-brand-type-letters" aria-label="${t(o.typeface||"Adobe Devanagari")} alphabet sample">
                ABCDEFGHIJKLMN<br>
                OPQRSTUVWXYZ<br>
                0123456789
              </p>
              <p class="project-brand-type-meta">
                <span data-i18n="projectBrandIdentityWeight">${t(o.weight||"Regular")}</span>
                <span data-i18n="projectBrandIdentityCase">${t(o.caseLabel||"All caps")}</span>
              </p>
            </div>
          </div>
        </section>
      </div>
    `}function A(e){return!e||!Array.isArray(e.icons)||!e.icons.length?"":`
      <section class="project-drinks-icons">
        <div class="project-content-shell project-content-shell-rail reveal-block">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="projectDrinksIconsKicker">${t(e.kicker)}</span>
            </div>
            <p class="project-overview-lead" data-i18n="projectDrinksIconsBody">${t(e.body)}</p>
            <div class="project-drinks-icons-grid">
              ${e.icons.map(o=>`
                <figure
                  class="project-drinks-icon"
                  aria-label="${t(o.label)}"
                  style="--icon-width: ${t(o.width)}; --icon-height: ${t(o.height)};"
                >
                  <img
                    src="${t(o.src)}"
                    alt="${t(o.label)}"
                    loading="lazy"
                    decoding="async"
                  >
                </figure>
              `).join("")}
            </div>
          </div>
        </div>
      </section>
    `}function X(e,o,a="projectFortunas"){return e?`
      <section class="project-gallery project-fortunas-work ${a==="projectOrchard"?"project-orchard-work":"project-fortunas-row-work"}">
        <div class="project-content-shell project-content-shell-rail reveal-block">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="${t(a)}Kicker">${t(e.kicker)}</span>
            </div>
            ${E(e.intro,`${a}Intro`)}
          </div>
        </div>
        ${Z(e.focus,`${a}Focus`)}
        <div class="project-gallery-media-band">
          ${e.identity&&e.identity.layout==="orchard"?ue(e.identity,a):le(e.identity,a)}
        </div>
        <div class="project-gallery-media-stack">
          ${pe(o)}
        </div>
      </section>
    `:""}function G(e){return(e||[]).map((o,a)=>`
      <p data-i18n="projectOutcomeItem${a+1}">${t(o)}</p>
    `).join("")}function E(e,o="projectGalleryIntro"){return`
      <div class="project-gallery-intro">
        ${(Array.isArray(e)?e:[e]).filter(Boolean).map((s,S)=>`
          <p class="project-overview-lead" data-i18n="${t(o)}${S+1}">${t(s)}</p>
        `).join("")}
      </div>
    `}function B(e){return!e||!Array.isArray(e.items)||!e.items.length?"":`
      <section class="project-overview project-credits reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="projectCreditsKicker">${t(e.kicker)}</span>
            </div>
            <div class="project-detail-table">
              ${T(e.items,"projectCreditLabel","projectCreditValue")}
            </div>
          </div>
        </div>
      </section>
    `}function ye(e){const o=e.previous||{href:e.href||"/#portfolio",label:e.link,i18nKey:"projectExploreLink"},a=e.next||null;return`
      <section class="project-explore reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <nav class="project-explore-nav" aria-label="Project navigation">
              <a
                class="project-explore-link project-explore-link-prev"
                href="${t(o.href)}"
                data-i18n="${t(o.i18nKey||"projectExplorePrevious")}"
              >
                <span class="project-explore-link-label">${t(o.label)}</span>
              </a>
              ${a?`
                <a
                  class="project-explore-link project-explore-link-next"
                  href="${t(a.href)}"
                  data-i18n="${t(a.i18nKey||"projectExploreNext")}"
                >
                  <span class="project-explore-link-label">${t(a.label)}</span>
                </a>
              `:""}
            </nav>
          </div>
        </div>
      </section>
    `}function te(e){return e?`
      <section class="swag-problem-solution reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              ${e.titleLines?v(e.titleLines,"swagProblemHeading"):`<span class="project-contact-kicker" data-i18n="swagProblemKicker">${t(e.kicker)}</span>`}
            </div>
            <div class="swag-problem-grid">
              <article class="swag-problem-item swag-problem-item-muted">
                <span class="swag-problem-index">01</span>
                <h3 data-i18n="swagProblemTitle">${t(e.problem.title)}</h3>
                <p data-i18n="swagProblemBody">${t(e.problem.body)}</p>
              </article>
              <article class="swag-problem-item">
                <span class="swag-problem-index">02</span>
                <h3 data-i18n="swagSolutionTitle">${t(e.solution.title)}</h3>
                <p data-i18n="swagSolutionBody">${t(e.solution.body)}</p>
              </article>
              ${e.opportunity?`<article class="swag-problem-item swag-problem-item-wide">
                <span class="swag-problem-index">03</span>
                <h3 data-i18n="swagOpportunityTitle">${t(e.opportunity.title)}</h3>
                <p data-i18n="swagOpportunityBody">${t(e.opportunity.body)}</p>
              </article>`:""}
            </div>
          </div>
        </div>
      </section>
    `:""}function k(e){return!e||!e.imageSrc?"":`
      <section class="swag-pitch-deck reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="swagPitchKicker">${t(e.kicker)}</span>
            </div>
            <p class="project-overview-lead" data-i18n="swagPitchIntro">${t(e.intro)}</p>
            ${e.siteUrl&&document.documentElement.lang==="en"?`<div class="expansion-page-nav"><a href="${t(e.siteUrl)}" target="_blank" rel="noopener noreferrer">Open PARDX.AI website &gt;</a></div>`:""}
          </div>
        </div>
        <div class="swag-pitch-media-band">
          <figure class="swag-pitch-frame">
            <img src="${t(e.imageSrc)}"${e.mobileImageSrc?` srcset="${t(e.mobileImageSrc)} 960w, ${t(e.imageSrc)} ${e.imageWidth}w" sizes="(max-width: 991px) 94vw, 85vw"`:""} alt="${t(e.imageAlt||e.kicker)}" width="${Number(e.imageWidth)||1920}" height="${Number(e.imageHeight)||840}" fetchpriority="high" decoding="async">
          </figure>
        </div>
      </section>
    `}function z(e){return!e||!e.imageSrc?"":`
      <section class="swag-app-screens reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="swagAppScreensKicker">${t(e.kicker)}</span>
            </div>
            <p class="project-overview-lead" data-i18n="swagAppScreensIntro">${t(e.intro)}</p>
          </div>
        </div>
        <div class="swag-app-screens-media-band">
          <figure class="swag-app-screens-frame">
            <img src="${t(e.imageSrc)}" alt="${t(e.imageAlt||e.kicker)}" width="${Number(e.imageWidth)||1500}" height="${Number(e.imageHeight)||2373}" loading="lazy" decoding="async">
          </figure>
        </div>
      </section>
    `}function ie(e,o){return(e||[]).map((a,s)=>`
        <article class="project-framework-item">
          <span class="project-framework-index">${String(s+1).padStart(2,"0")}</span>
          <h3 data-i18n="${o}Item${s+1}Title">${t(a.title)}</h3>
          <p data-i18n="${o}Item${s+1}Body">${t(a.body)}</p>
        </article>
      `).join("")}function W(e,o){return(e||[]).map((a,s)=>{const S=`${o}${s+1}`;return`
        <section class="project-framework project-module reveal-block">
          <div class="project-content-shell project-content-shell-rail">
            <div class="project-copy-column">
              ${a.kicker?`<div class="project-section-head">
                <span class="project-contact-kicker" data-i18n="${S}Kicker">${t(a.kicker)}</span>
              </div>`:""}
              ${a.lead?`<p class="project-overview-lead project-module-lead" data-i18n="${S}Lead">${t(a.lead)}</p>`:""}
              <div class="project-framework-grid">
                ${v(a.titleLines,`${S}TitleLine`)}
                <div class="project-framework-list">
                  ${ie(a.items,S)}
                </div>
              </div>
            </div>
          </div>
        </section>
      `}).join("")}function J(e,o,a){return(e||[]).map((s,S)=>{const L=`${a}${S+1}`,q=o&&o[S]||[];return`
        <section class="project-gallery project-screen-narrative">
          <div class="project-content-shell project-content-shell-rail reveal-block">
            <div class="project-copy-column">
              <div class="project-section-head">
                <span class="project-contact-kicker" data-i18n="${L}Kicker">${t(s.kicker)}</span>
              </div>
              ${E(s.intro,`${L}Intro`)}
            </div>
          </div>
          <div class="project-gallery-media-stack">
            ${pe(q)}
          </div>
        </section>
      `}).join("")}function oe(e,o){return`
      <article class="swag-phone-story">
        <div class="swag-phone-frame">
          <span class="swag-phone-notch" aria-hidden="true"></span>
          <div class="swag-phone-screen">
            <div class="swag-screen-status">
              <span data-i18n="swagMobileStatus${o+1}">${t(e.status)}</span>
              <span>${o+1<10?`0${o+1}`:o+1}</span>
            </div>
            <div class="swag-screen-hero">
              <span data-i18n="swagMobileScreen${o+1}">${t(e.screen)}</span>
            </div>
            <div class="swag-screen-lines" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div class="swag-screen-action" data-i18n="swagMobileAction${o+1}">${t(e.action)}</div>
          </div>
        </div>
        <div class="swag-phone-copy">
          <span class="swag-problem-index">${o+1<10?`0${o+1}`:o+1}</span>
          <h3 data-i18n="swagMobilePhaseTitle${o+1}">${t(e.title)}</h3>
          <p data-i18n="swagMobilePhaseBody${o+1}">${t(e.body)}</p>
        </div>
      </article>
    `}function h(e,o){if(!e)return"";const a=e.number||`${o+1<10?"0":""}${o+1}`,s=o+1,S=(e.additionalImages||[]).map(_=>`
                <img hidden src="${t(_.src)}" alt="${t(_.alt)}" width="${_.width}" height="${_.height}" loading="lazy" decoding="async">`).join("");return`
      <section class="${["swag-mobile-chapter",`swag-mobile-chapter-${String(a).toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,e.imageLayout==="screenshot"?"swag-mobile-chapter-screenshot":"",e.visualSide==="right"?"swag-mobile-chapter-visual-right":"","reveal-block"].filter(Boolean).join(" ")}">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="swag-mobile-chapter-shell">
              <figure class="swag-mobile-chapter-visual"${S?' data-chapter-gallery aria-live="polite"':""}>
                <img src="${t(e.imageSrc)}"${/\/(ai-site-builder|product-angles)\.webp$/.test(e.imageSrc)?` srcset="${t(e.imageSrc.replace(".webp","-mobile.webp"))} 960w, ${t(e.imageSrc)} 2280w" sizes="(max-width: 480px) 95vw, (max-width: 991px) 92vw, 75vw"`:""} alt="${t(e.imageAlt||e.title)}" width="${Number(e.imageWidth)||1500}" height="${Number(e.imageHeight)||1125}" loading="lazy" decoding="async">${S}${S?`
                <button type="button" class="chapter-slide-prev chapter-arrow-hidden" aria-label="Previous screenshot"></button>
                <button type="button" class="chapter-slide-next" aria-label="Next screenshot"></button>`:""}
              </figure>
              <div class="swag-mobile-chapter-copy">
                <div class="project-section-head">
                  <span class="project-contact-kicker" data-i18n="swagMobileChapter${s}Number">${t(a)}</span>
                </div>
                <h3 data-i18n="swagMobileChapter${s}Title">${t(e.title)}</h3>
                <p data-i18n="swagMobileChapter${s}Body">${t(e.body)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `}function R(e){if(!e)return"";const o=e.chapters||[],a=`
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="swagMobileKicker">${t(e.kicker)}</span>
            </div>
            <div class="swag-mobile-head">
              ${v(e.titleLines,"swagMobileTitleLine")}
              ${e.intro?`<p class="project-overview-lead" data-i18n="swagMobileIntro">${t(e.intro)}</p>`:""}
            </div>
            ${e.creatorGallery?'<div class="swag-mobile-proof-grid"><creator-photo-gallery></creator-photo-gallery></div>':e.imageSrc?`
              <div class="swag-mobile-proof-grid">
                <figure class="swag-mobile-proof-frame">
                  <img src="${t(e.imageSrc)}" alt="${t(e.imageAlt||"")}" width="${Number(e.imageWidth)||1672}" height="${Number(e.imageHeight)||1101}" loading="lazy" decoding="async">
                </figure>
              </div>
            `:""}
            ${e.creatorCases?`
              <div class="project-section-head">
                <span class="project-contact-kicker" data-i18n="creatorCasesKicker">${t(e.creatorCases.kicker)}</span>
              </div>
              <div class="swag-mobile-head">
                ${v(e.creatorCases.titleLines,"creatorCasesTitleLine")}
              </div>
              <div class="swag-mobile-proof-grid creator-store-phones" data-chapter-gallery aria-label="Creator storefronts" aria-live="polite">
                ${e.creatorCases.stores.map((s,S)=>`
                  <figure${S===0?' class="store-current"':""}>
                    <div class="creator-store-phone"><div class="creator-store-screen">
                      <div class="creator-store-status" aria-hidden="true"><b>9:41</b><span>▴ ▰</span></div>
                      <creator-store-viewport><iframe data-lazy-src="${t(s.url)}" title="${t(s.name)} storefront" loading="lazy"></iframe></creator-store-viewport>
                    </div></div>
                    <figcaption><a href="${t(s.url)}" target="_blank" rel="noopener noreferrer">${t(s.name)} <span aria-hidden="true">↗</span></a></figcaption>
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
        ${e.introAfterChapters?"":a}
        ${e.conclusion?`
          <div class="project-content-shell project-content-shell-rail reveal-block swag-mobile-proof-copy">
            <div class="project-copy-column">
              <div class="project-section-head">
                <span class="project-contact-kicker" data-i18n="swagMobileConclusionKicker">00</span>
              </div>
              ${E(e.conclusion,"swagMobileConclusion")}
            </div>
          </div>
        `:""}
        ${o.map(h).join("")}
        ${e.introAfterChapters?a:""}
        ${e.showCardSwap?"<ai-card-stack></ai-card-stack>":""}
        ${z(e.appScreens)}
      </section>
    `}function F(e,o,a){if(o&&(e[`${a}Kicker`]=o.kicker,(Array.isArray(o.intro)?o.intro:[o.intro]).forEach((s,S)=>{e[`${a}Intro${S+1}`]=s}),o.focus&&(e[`${a}FocusKicker`]=o.focus.kicker,e[`${a}FocusLabel`]=o.focus.label),o.identity)){const s=o.identity,S=s.typography||{};e[`${a}VariationLabel`]=s.variationLabel||"01. Logo variations",e[`${a}TypographyLabel`]=S.label||"02. Typography",e[`${a}Typeface`]=S.typeface||"Averia Serif",e[`${a}Weight`]=S.weight||"Regular",e[`${a}Case`]=S.caseLabel||"All caps"}}function Q(e,o){o&&(o.problemSolution&&(o.problemSolution.titleLines?o.problemSolution.titleLines.forEach((a,s)=>{e[`swagProblemHeading${s+1}`]=a}):e.swagProblemKicker=o.problemSolution.kicker,e.swagProblemTitle=o.problemSolution.problem.title,e.swagProblemBody=o.problemSolution.problem.body,e.swagSolutionTitle=o.problemSolution.solution.title,e.swagSolutionBody=o.problemSolution.solution.body,o.problemSolution.opportunity&&(e.swagOpportunityTitle=o.problemSolution.opportunity.title,e.swagOpportunityBody=o.problemSolution.opportunity.body)),o.pitchDeck&&(e.swagPitchKicker=o.pitchDeck.kicker,e.swagPitchIntro=o.pitchDeck.intro),o.mobile&&(e.swagMobileKicker=o.mobile.kicker,e.swagMobileIntro=o.mobile.intro,e.swagMobileConclusionKicker="00",(Array.isArray(o.mobile.conclusion)?o.mobile.conclusion:[o.mobile.conclusion]).filter(Boolean).forEach((a,s)=>{e[`swagMobileConclusion${s+1}`]=a}),(o.mobile.titleLines||[]).forEach((a,s)=>{e[`swagMobileTitleLine${s+1}`]=a}),o.mobile.creatorCases&&(e.creatorCasesKicker=o.mobile.creatorCases.kicker,o.mobile.creatorCases.titleLines.forEach((a,s)=>{e[`creatorCasesTitleLine${s+1}`]=a})),(o.mobile.chapters||[]).forEach((a,s)=>{e[`swagMobileChapter${s+1}Number`]=a.number||`${s+1<10?"0":""}${s+1}`,e[`swagMobileChapter${s+1}Title`]=a.title,e[`swagMobileChapter${s+1}Body`]=a.body}),o.mobile.appScreens&&(e.swagAppScreensKicker=o.mobile.appScreens.kicker,e.swagAppScreensIntro=o.mobile.appScreens.intro)))}function se(e,o,a){(o||[]).forEach((s,S)=>{const L=`${a}${S+1}`;e[`${L}Kicker`]=s.kicker,(s.titleLines||[]).forEach((q,_)=>{e[`${L}TitleLine${_+1}`]=q}),s.lead!=null&&(e[`${L}Lead`]=s.lead),(s.items||[]).forEach((q,_)=>{e[`${L}Item${_+1}Title`]=q.title,e[`${L}Item${_+1}Body`]=q.body})})}function Ie(e,o,a){(o||[]).forEach((s,S)=>{const L=`${a}${S+1}`;e[`${L}Kicker`]=s.kicker,(Array.isArray(s.intro)?s.intro:[s.intro]).filter(Boolean).forEach((q,_)=>{e[`${L}Intro${_+1}`]=q})})}function Ee(e){const o={projectFooter:e.footer,projectHeroKicker:e.hero.kicker,projectHeroTitleAccent:e.hero.titleAccent||"",projectOverviewKicker:e.overview?.kicker,projectOverviewLead:e.overview?.lead,projectFrameworkKicker:e.framework?.kicker,projectOutcomeKicker:e.outcomes?.kicker,projectExploreLink:e.explore.link};if((e.hero.titleLines||[]).forEach((a,s)=>{o[`projectHeroTitleLine${s+1}`]=a}),(e.overview?.stats||[]).forEach((a,s)=>{o[`projectStatLabel${s+1}`]=a.label,o[`projectStatValue${s+1}`]=a.value}),(e.overview?.details||[]).forEach((a,s)=>{o[`projectDetailLabel${s+1}`]=a.label,o[`projectDetailValue${s+1}`]=a.value}),e.marks&&Array.isArray(e.marks.items)&&e.marks.items.length&&(o.projectMarksKicker=e.marks.kicker,e.marks.items.forEach((a,s)=>{o[`projectMark${s+1}`]=a&&typeof a=="object"?a.label:a}),e.marks.systemMap&&e.marks.systemMap.nodes&&[["live","swagSystemLive"],["marketplace","swagSystemMarketplace"],["core","swagSystemCore"],["creator","swagSystemCreator"],["rewards","swagSystemRewards"],["community","swagSystemCommunity"],["swaggy","swagSystemSwaggy"]].forEach(([s,S])=>{const L=e.marks.systemMap.nodes[s];L&&(o[`${S}Title`]=L.title,o[`${S}Body`]=L.body)})),e.recognition&&Array.isArray(e.recognition.items)&&e.recognition.items.length&&(o.projectRecognitionKicker=e.recognition.kicker,e.recognition.items.forEach((a,s)=>{o[`projectRecognitionVenue${s+1}`]=a.venue,o[`projectRecognitionBody${s+1}`]=a.body,(a.entries||[]).forEach((S,L)=>{o[`projectRecognitionItem${s+1}${L+1}`]=S})})),e.gallery&&(o.projectGalleryKicker=e.gallery.kicker,o.projectGalleryIntro=Array.isArray(e.gallery.intro)?e.gallery.intro.join(" "):e.gallery.intro,(Array.isArray(e.gallery.intro)?e.gallery.intro:[e.gallery.intro]).forEach((a,s)=>{o[`projectGalleryIntro${s+1}`]=a})),e.gallery&&e.gallery.focus&&(o.projectGalleryFocusKicker=e.gallery.focus.kicker,o.projectGalleryFocusLabel=e.gallery.focus.label),F(o,e.fortunasWork,"projectFortunas"),F(o,e.orchardWork,"projectOrchard"),Q(o,e.swag),e.mobileIntro&&Q(o,{mobile:e.mobileIntro}),e.gallery&&e.gallery.brandIdentity){const a=e.gallery.brandIdentity,s=a.typography||{};o.projectBrandIdentityIconLabel=a.iconLabel||"01. Icon",o.projectBrandIdentityWordmarkLabel=a.wordmarkLabel||"02. Wordmark",o.projectBrandIdentityTypographyLabel=s.label||"03. Typography",o.projectBrandIdentityTypeface=s.typeface||"Adobe Devanagari",o.projectBrandIdentityWeight=s.weight||"Regular",o.projectBrandIdentityCase=s.caseLabel||"All caps"}return e.drinksIcons&&(o.projectDrinksIconsKicker=e.drinksIcons.kicker,o.projectDrinksIconsBody=e.drinksIcons.body),(e.framework?.titleLines||[]).forEach((a,s)=>{o[`projectFrameworkTitleLine${s+1}`]=a}),(e.framework?.items||[]).forEach((a,s)=>{o[`projectFrameworkItem${s+1}Title`]=a.title,o[`projectFrameworkItem${s+1}Body`]=a.body}),(e.outcomes?.titleLines||[]).forEach((a,s)=>{o[`projectOutcomeTitleLine${s+1}`]=a}),(e.outcomes?.items||[]).forEach((a,s)=>{o[`projectOutcomeItem${s+1}`]=a}),e.credits&&Array.isArray(e.credits.items)&&e.credits.items.length&&(o.projectCreditsKicker=e.credits.kicker,e.credits.items.forEach((a,s)=>{o[`projectCreditLabel${s+1}`]=a.label,o[`projectCreditValue${s+1}`]=a.value})),e.explore&&e.explore.previous&&(o.projectExplorePrevious=e.explore.previous.label),e.explore&&e.explore.next&&(o.projectExploreNext=e.explore.next.label),se(o,e.modules,"projectModule"),se(o,e.modulesLate,"projectModuleLate"),Ie(o,e.narratives,"projectNarrative"),o}function je(e){return`<footer class="site-mobile-footer">
    <img src="assets/${e?"t-mark-white.svg":"logo.svg"}" alt="${e?"COSMIC TALENTER":"Claudiu Angheloni logo"}" width="44" height="44" decoding="async">
    <div class="home-mobile-footer-bottom">
      <p><span class="home-mobile-copyright-symbol">&copy;</span><span data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span> <span class="home-mobile-footer-sep" aria-hidden="true">&bull;</span> <a class="home-mobile-footer-legal" href="/privacy.html" data-i18n="privacyLink">Privacy Policy</a></p>
      <button class="home-mobile-top" type="button" data-home-back-top aria-label="Back to top">
        <span aria-hidden="true"></span>
      </button>
    </div>
    </footer>`}function be(e,o="en"){const a=e.locales[o],s=a.hero.rail||e.rail,S=a.hero.media||e.heroMedia,L=a.gallery?.media??e.gallery,q=["aiSystem","projectMmhc"].includes(e.routeId);return{route:e.routeId,path:e.path,aliases:e.aliases.slice(),bodyClass:e.bodyClass||y,pageStyle:O,title:e.title,description:e.description,themeColor:c,shell:n(a.footer),page:`
        <div class="page-shell">
          <div class="project-scroll-shell">
            <main class="project-layout">
              <section class="project-intro">
                <div class="project-contact-layout">
                  <aside class="project-contact-rail" aria-hidden="true">
                    <div class="project-contact-rail-stack">
                      <div class="project-contact-rail-word">${t(s.primary)}</div>
                      ${s.secondary?`<div class="project-contact-rail-divider"></div>
                      <div class="project-contact-rail-word project-contact-rail-word-secondary">${t(s.secondary)}</div>`:""}
                    </div>
                  </aside>

                  <section class="project-contact-content">
                    <div class="project-contact-intro reveal-block is-visible">
                      <div class="project-contact-intro-meta">
                        <span class="project-contact-kicker" data-i18n="projectHeroKicker">${t(a.hero.kicker)}</span>
                      </div>

                      ${a.hero.brandMark?`<img class="project-hero-brand-mark" src="${t(a.hero.brandMark.src)}" alt="${t(a.hero.brandMark.alt)}" width="16235" height="14305" decoding="async">`:""}
                      <div class="project-contact-stage">
                        <div class="project-contact-stage-head">
                          ${u(a.hero)}
                          <p class="project-contact-watermark" aria-hidden="true">${t(a.hero.watermark)}</p>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              </section>

              ${S?`<section class="project-hero-media-section reveal-block is-visible">
                <div class="project-hero-media-band">
                  ${p(S)}
                </div>
              </section>`:""}

              ${a.overview?`<section class="project-overview reveal-block">
                <div class="project-content-shell project-content-shell-rail">
                  <div class="project-copy-column">
                    <div class="project-section-head">
                      <span class="project-contact-kicker" data-i18n="projectOverviewKicker">${t(a.overview.kicker)}</span>
                    </div>
                    <div class="project-overview-grid">
                      <p class="project-overview-lead" data-i18n="projectOverviewLead">${t(a.overview.lead)}</p>
                      <div class="project-overview-stats">
                        ${w(a.overview.stats)}
                      </div>
                    </div>

                    <div class="project-detail-table">
                      ${T(a.overview.details,"projectDetailLabel","projectDetailValue")}
                    </div>
                  </div>
                </div>
              </section>`:""}

              ${a.overview?.media?`<div class="project-gallery-media-stack">${pe(a.overview.media)}</div>`:""}
              ${R(a.mobileIntro)}
              ${te(a.swag&&a.swag.problemSolution)}

              ${D(a.marks)}

              ${Y(a.recognition)}

              ${a.framework?`<section class="project-framework reveal-block">
                <div class="project-content-shell project-content-shell-rail">
                  <div class="project-copy-column">
                    <div class="project-section-head">
                      <span class="project-contact-kicker" data-i18n="projectFrameworkKicker">${t(a.framework.kicker)}</span>
                    </div>
                    <div class="project-framework-grid">
                      ${v(a.framework.titleLines,"projectFrameworkTitleLine")}
                      <div class="project-framework-list">
                        ${M(a.framework.items)}
                      </div>
                    </div>
                  </div>
                </div>
              </section>`:""}

              ${W(a.modules,"projectModule")}

              ${a.gallery?`<section class="project-gallery">
                ${a.gallery.kicker||a.gallery.intro?`<div class="project-content-shell project-content-shell-rail reveal-block">
                  <div class="project-copy-column">
                    <div class="project-section-head">
                      <span class="project-contact-kicker" data-i18n="projectGalleryKicker">${t(a.gallery.kicker)}</span>
                    </div>
                    ${E(a.gallery.intro)}
                  </div>
                </div>`:""}
                ${Z(a.gallery.focus)}
                <div class="project-gallery-media-band">
                  ${de(a.gallery.brandIdentity)}
                </div>
                ${L?.length?`<div class="project-gallery-media-stack">
                  ${pe(L)}
                </div>`:""}
              </section>`:""}

              ${J(a.narratives,e.narrativeGalleries,"projectNarrative")}

              ${k(a.swag&&a.swag.pitchDeck)}

              ${W(a.modulesLate,"projectModuleLate")}

              ${A(a.drinksIcons)}

              ${X(a.fortunasWork,e.fortunasGallery)}
              ${X(a.orchardWork,e.orchardGallery||e.fortunasGallery,"projectOrchard")}

              ${R(a.swag&&a.swag.mobile)}

              ${a.outcomes?`<section class="project-outcomes reveal-block">
                <div class="project-content-shell project-content-shell-rail">
                  <div class="project-copy-column">
                    <div class="project-section-head">
                      <span class="project-contact-kicker" data-i18n="projectOutcomeKicker">${t(a.outcomes.kicker)}</span>
                    </div>
                    <div class="project-outcomes-grid">
                      ${v(a.outcomes.titleLines,"projectOutcomeTitleLine")}
                      <div class="project-outcomes-list">
                        ${G(a.outcomes.items)}
                      </div>
                    </div>
                  </div>
                </div>
              </section>`:""}

              ${B(a.credits)}

              ${ye(a.explore)}
            </main>
            ${je(q)}
          </div>
        </div>
      `}}const re={number:"01",title:"AI STORE BUILDER & THEMES",body:"Quickly build an online store for your brand with AI. Choose from a range of themes to give your storefront its own look.",imageLayout:"screenshot",imageSrc:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/ai-site-builder.webp",additionalImages:[{src:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/store-theme-templates.webp",alt:"Store theme picker with previews for Day Edit, Form Factor and Ridge Notes",width:2280,height:1545}],imageWidth:2280,imageHeight:1545,imageAlt:"AI site builder showing the generated NOVA storefront homepage in dark mode"},Me={number:"02",title:"AI IMAGE GENERATION",body:"Generate consistent product photos on a white background and show each item from multiple angles. Create and edit product images with one click.",imageLayout:"screenshot",imageSrc:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/product-angles.webp",imageWidth:2280,imageHeight:1545,imageAlt:"A backpack on a white background with front, angled and rotating views",additionalImages:[{src:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/product-variants.webp",alt:"Product image editor showing a blue backpack and color options for each SKU",width:2280,height:1545}],visualSide:"right"},Be=[{routeId:"aiSystem",path:"/ai-system.html",aliases:["/ai-system.html"],title:"AI SYSTEM",description:"Explore AI tools for building storefronts, listing products, running campaigns and managing international orders.",bodyClass:"project-page project-page-dark project-page-swag",rail:{primary:"AI",secondary:"SYSTEM"},locales:{en:{footer:"GLOBAL AI OPS",hero:{rail:{primary:"GLOBAL",secondary:"AI OPS"},brandMark:{src:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/yuanbao-white.svg",alt:"Yuanbao"},kicker:"AI Site Building / Product Listing / Ad Campaigns / Store Operations / AI Agents / Creative Assets / Pricing / Campaign Delivery / Inspection Submission and Quality Reports / Email Marketing (EDM) / Theme Customization / Planning / Logistics",titleLines:["AI GROWTH","ENGINE"],titleAccent:"",watermark:"ITERATION"},swag:{pitchDeck:{kicker:"AI-powered commerce ecosystem",siteUrl:"https://preview.pardx.cn/",intro:"Creators and brands can launch and grow a global business in one place. AI helps them build storefronts, select products, create content, run ads, manage daily operations, serve customers and coordinate cross-border shipping.",imageSrc:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/commerce-ecosystem.webp",mobileImageSrc:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/commerce-ecosystem-mobile.webp",imageWidth:1920,imageHeight:1480,imageAlt:"Fourteen AI commerce screens covering storefronts, products, ads, email, operations, inspections, market research and shipping"},mobile:{kicker:"More AI tools",titleLines:["MORE AI","OPERATIONS WORKFLOWS"],intro:"Track store performance with AI dashboards, run agent workflows, submit products for inspection and receive quality reports, research new markets, and manage cross-border shipping through cloud warehouses.",introAfterChapters:!0,chapters:[re,Me,{number:"03",title:"AI PRODUCT LISTING & LOCAL PRICING",body:"Use AI to select products and list them in your store. Adapt product descriptions and prices to each market.",imageLayout:"screenshot",imageSrc:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/product-listings.webp",imageWidth:2280,imageHeight:1545,imageAlt:"Three product listing drafts imported from a website",additionalImages:[{src:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/localized-pricing.webp",alt:"Localized product names and selling prices for three items",width:2280,height:1545}]},{number:"4",title:"AI AD CAMPAIGNS",body:"Plan campaigns and allocate your ad budget with AI. Use performance data to refine your strategy and get more conversions from your spend. Create ad visuals and copy faster with AI assistance.",imageLayout:"screenshot",visualSide:"right",imageSrc:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/ad-planning.webp",imageWidth:2280,imageHeight:1545,imageAlt:"AI planning tools for Meta ad budgets, audiences and creative",additionalImages:[{src:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/ad-performance.webp",alt:"Campaign dashboard showing ad spend, purchases and return on ad spend",width:2280,height:1545},{src:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/ad-creative.webp",alt:"Ad editor with product imagery, copy and a backpack ad preview",width:2280,height:1545}]},{number:"5",title:"AI EMAIL SUPPORT & EDM TEMPLATES",body:"Use AI to handle customer inquiries and reply faster. Build professional marketing emails with templates for product launches, cart reminders and restock alerts.",imageLayout:"screenshot",imageSrc:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/email-support.webp",imageWidth:2280,imageHeight:1545,imageAlt:"Email support ticket for an order tracking inquiry with an AI reply assistant",additionalImages:[{src:"assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/email-templates.webp",alt:"Marketing email template library with launches, welcome emails and reminders",width:2280,height:1545}]},{...Me,number:"6"}],showCardSwap:!0}},explore:{link:"Explore my work",previous:{href:"/",label:"HOME"},next:{href:"/project-mmhc.html",label:"HOOOD"}}}}},{routeId:"projectMmhc",path:"/project-mmhc.html",aliases:["/projects/mmhc","/projects/mmhc/","/project-mmhc.html"],title:"HOOOD",description:"HOOOD helps creators launch their own stores, produce content with AI and source products through the Chinese supply chain.",bodyClass:"project-page project-page-dark project-page-mmhc",rail:{primary:"PROJECT",secondary:"FOUR"},locales:{en:{footer:"HOOOD",hero:{rail:{primary:"HOOOD"},logoSrc:"assets/recognition/hoood-white.svg",logoAlt:"HOOOD",logoClass:"project-title-logo-hoood",logoSize:[400,400],media:{src:"assets/portfolio/mmhc/hoood-en-landscape.mp4",portraitSrc:"assets/portfolio/mmhc/hoood-en-portrait.mp4",alt:"HOOOD Expert Distribution System"},kicker:"AI operations platform / UX strategy / EXPERT STORE PROMOTION",titleLines:["EXPERT","DISTRIBUTION","SYSTEM"],titleAccent:"(AI)",watermark:"2026-"},mobileIntro:{kicker:"AI CONTENT GENERATION SHOWCASE",titleLines:["AI-GENERATED","CREATOR LOOKS"],intro:"",creatorGallery:!0,creatorCases:{kicker:"CASE STUDIES",titleLines:["FEATURED CREATOR","CASE STUDIES"],stores:[{name:"M1KEWARDROBE",url:"https://m1kewardrobe.hoood.com/"},{name:"BEBEEPROUVETTEE",url:"https://bebeeprouvettee.hoood.com/"},{name:"SCARLETT",url:"https://scarlett.hoood.com/"}]}},overview:{media:[{type:"demo",src:"assets/portfolio/mmhc/mobile-demo/#ai-assistant",title:"HOOOD interactive mobile demo"}],kicker:"Overview",lead:"HOOOD gives creators worldwide one place to run an independent store, manage it with AI and source products from suppliers in China. Creators can quickly launch a store, select and list products, create content, run marketing campaigns and analyze sales. These tools help them earn from their content and grow their business globally.",stats:[{label:"Positioning",value:"Global distribution system for creators"},{label:"GOAL OF DEVELOPMENT",value:"The rules are transparent, contributors share the profits, and the experts are envisioned to participate in governance. By leveraging expert content, fan consensus, and dissemination to explain the premium prices of trendy items."}],details:[{label:"Scope",value:"Independent storefronts, AI assistants, AI image and video generation, AI product selection and listing, AI-powered operations analytics, smart dashboards, supply chain management, global marketing and promotion, and commission payouts."},{label:"Core idea",value:"Empower Every Creator to Earn."}]},swag:{problemSolution:{titleLines:["REFLECTION ON","THE CURRENT SITUATION"],problem:{title:"Turning influence into income",body:"Creators already have an audience. AI can help them use the same approach to set up stores, select products, create content and support customers. As Chinese suppliers expand abroad, creators can connect their stores to those supply chains."},solution:{title:"Operating data and emerging opportunities",body:"As creators run their stores, HOOOD is gathering a growing volume of operating data and identifying business opportunities that emerge in practice."},opportunity:{title:"An opening in overseas markets",body:"In overseas markets, creators who sell through content still lack independent stores they can run and a way to connect sales, fulfillment and settlement. Feedback from these opportunities will show how large the opening is."}}},modules:[{titleLines:["HOOOD","GROWTH PLAN"],items:[{title:"Validate the model with creators",body:"HOOOD has already signed 100 creators and helped them get started. In North America, the team is working alongside them to test the store model over a full month."},{title:"Automate store setup and operations",body:"Once the pilot validates the model, HOOOD will automate more of the work of opening and running stores to reach 500 creator stores."},{title:"Grow through creator referrals",body:"Creators will introduce other creators to HOOOD to grow the network to 5,000 stores."},{title:"Expand into new markets and categories",body:"HOOOD aims to reach 50,000 creator stores by entering more markets and offering more product categories."}]}],explore:{link:"Explore my work",previous:{href:"/ai-system.html",label:"GLOBAL AI OPS"},next:{href:"/hoood.html",label:"PSYLOS1"}}}}}];m.caseStudies=Object.create(null),Be.forEach(e=>{m.caseStudies[e.routeId]=e,m.routeTemplates[e.routeId]=be(e),m.translations.en[e.routeId]=Ee(e.locales.en)}),Object.assign(m.routeTemplates.hoood,{bodyClass:"project-page project-page-dark psy-project",pageStyle:"/psylos1.css?v=20261214-b1",shell:n(m.routeTemplates.hoood.title),page:`<div class="page-shell"><div class="project-scroll-shell"><main class="project-layout psy-reference"><section class="project-intro">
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
    </main>`+je(!0)+"</div></div>"})})();class StorePreview extends HTMLElement{connectedCallback(){import("/assets/store-features/motion.js"),import("/assets/overseas-marketing/case.js"),import("/assets/fulfilment/demo.js"),import("/assets/outlook.js"),import("/assets/scroll-focus.js"),this.mobileLayout=matchMedia("(max-width: 991px)"),this.sizing=new ResizeObserver(c=>{for(const{target:n,contentRect:t}of c){if(!t.width)continue;const I=n.querySelector("iframe"),g=n.closest(".retail-mobile")?390:1280,u=t.width/g;I.style.width=g+"px",I.style.height=t.height/u+"px",I.style.transform="scale("+u+")"}}),this.querySelectorAll(".retail-screen").forEach(c=>this.sizing.observe(c));const y=c=>{this.dataset.featured=c;for(const n of this.querySelectorAll(".retail-zone"))n.inert=this.mobileLayout.matches||!n.classList.contains("retail-"+c),n.querySelector("iframe").tabIndex=n.inert?-1:0};let O=null;this.syncPreviewMode=()=>{O=null,this.querySelectorAll("[data-wheel-active]").forEach(c=>c.removeAttribute("data-wheel-active")),y("desktop")},this.syncPreviewMode(),this.mobileLayout.addEventListener("change",this.syncPreviewMode),this.onpointerdown=c=>{!this.mobileLayout.matches||!c.isPrimary||c.button!==0||(O={id:c.pointerId,x:c.clientX,y:c.clientY},c.target.setPointerCapture(c.pointerId))},this.onpointerup=c=>{if(O?.id!==c.pointerId)return;const n=c.clientX-O.x,t=c.clientY-O.y;O=null,Math.abs(n)>=40&&Math.abs(n)>Math.abs(t)*1.2&&y(n<0?"mobile":"desktop")},this.onlostpointercapture=c=>{O?.id===c.pointerId&&(O=null)};for(const c of this.querySelectorAll(".retail-edge")){const n=()=>y(c.classList.contains("edge-left")?"desktop":"mobile");c.onpointerenter=t=>{!this.mobileLayout.matches&&t.pointerType==="mouse"&&n()},c.onclick=n}}disconnectedCallback(){this.sizing.disconnect(),this.mobileLayout.removeEventListener("change",this.syncPreviewMode)}}customElements.define("psy-store-preview",StorePreview),(function(){function m({uiInner:y,pageRoot:O,starsCanvas:c,starsContext:n,globeRoot:t,reducedMotionQuery:I,contactEmail:g,placeholderLinks:u,menuFocusableSelector:v}){let p=null;const w=new Map;let T=0;function D(){return!!(I&&I.matches)}function Y(){return new Promise(k=>{if(document.readyState==="complete"){k();return}window.addEventListener("load",()=>k(),{once:!0})})}function M(k,z,ie){let W=0;return Promise.race([k.finally(()=>{W&&(window.clearTimeout(W),W=0)}),new Promise(J=>{W=window.setTimeout(()=>{W=0,typeof ie=="function"&&ie(),J()},z)})])}function U(k){if(!k||k==="#")return!0;try{const z=new URL(k,window.location.href);return u.has(z.origin+`${z.pathname.endsWith("/")?z.pathname:`${z.pathname}/`}`)}catch{return!1}}function pe(k,z,ie="Link coming soon"){if(k){if(z){k.setAttribute("aria-disabled","true"),k.dataset.placeholderLink="true",k.title=ie;return}k.removeAttribute("aria-disabled"),k.removeAttribute("title"),delete k.dataset.placeholderLink}}function Z(k,z){document.querySelectorAll(k).forEach(ie=>{const W=ie.getAttribute("href"),J=U(W);pe(ie,J,z)})}function le(k){if(!k||k==="#")return!1;try{return new URL(k,window.location.href).origin===window.location.origin}catch{return!1}}function ne({name:k,email:z,phone:ie,message:W}){const J=encodeURIComponent(`Contact request from ${k||"Website visitor"}`),oe=encodeURIComponent([`Name: ${k||"-"}`,`Email: ${z||"-"}`,`Phone: ${ie||"-"}`,"",W||"-"].join(`
`));window.location.href=`mailto:${g}?subject=${J}&body=${oe}`}function ue(){return document.querySelector(".project-panel.is-open")}function de(){const k=ue();return k?Array.from(k.querySelectorAll(v)).filter(z=>z.hasAttribute("disabled")||z.getAttribute("aria-hidden")==="true"?!1:z.tabIndex!==-1):[]}function A(k){[y,O].forEach(z=>{z&&("inert"in z&&(z.inert=k),z.setAttribute("aria-hidden",k?"true":"false"))})}function X(){const[k]=de();k&&k.focus()}function G(){p=document.activeElement instanceof HTMLElement?document.activeElement:null}function E(){p&&typeof p.focus=="function"&&p.focus(),p=null}function B(){const k=()=>({x:Math.random(),y:Math.random(),radius:Math.random()>.88?Math.random()*.7+.42:Math.pow(Math.random(),2.2)*.48+.04,alpha:Math.random()>.84?Math.random()*.2+.14:Math.pow(Math.random(),1.5)*.2+.012,pulseOffset:Math.random()*Math.PI*2,twinkle:Math.random()>.65,twinkleOffset:Math.random()*Math.PI*2,twinkleSpeed:Math.random()*65e-5+.00105,twinkleStrength:Math.random()*.42+.94}),z=Array.from({length:3e3},k),ie=Array.from({length:3e3},k);let W=0,J=!1,oe=!1;function h(){return document.querySelector(".project-page .project-scroll-shell")||document.querySelector(".project-page .page-shell")||document.querySelector(".page-shell")}function R(){return Math.min(window.devicePixelRatio||1,1.5)}function F(){if(!c||!n)return;const je=window.innerWidth,be=window.innerHeight,re=R();c.width=Math.floor(je*re),c.height=Math.floor(be*re),c.style.width=`${je}px`,c.style.height=`${be}px`,n.setTransform(re,0,0,re,0,0)}function Q(je){if(!c||!n)return;const be=window.innerWidth,re=window.innerHeight,Me=document.body.classList.contains("project-page"),Be=Me||document.body.classList.contains("contact-page"),e=Me?h():null,o=e&&e.scrollTop||0,a=Be?ie:z,s=!1;if(n.clearRect(0,0,be,re),s){const L=n.createLinearGradient(be*.2,0,be*.88,0);L.addColorStop(0,"rgba(5,6,8,0)"),L.addColorStop(.48,"rgba(5,6,8,0.05)"),L.addColorStop(1,"rgba(5,6,8,0.24)"),n.fillStyle=L,n.fillRect(0,0,be,re);const q=n.createLinearGradient(0,re*.28,0,re);q.addColorStop(0,"rgba(5,6,8,0)"),q.addColorStop(.56,"rgba(5,6,8,0.03)"),q.addColorStop(1,"rgba(5,6,8,0.11)"),n.fillStyle=q,n.fillRect(0,0,be,re)}const S=(L,q,_,ge=0)=>{if(_<-8||_>re+8)return;const ce=.84+Math.sin(je*18e-5+L.pulseOffset+ge+q*.0016)*.1,he=L.twinkle?(Math.sin(je*L.twinkleSpeed+L.twinkleOffset+ge)+1)*.5:1,Ae=L.twinkle?.5-Math.cos(he*Math.PI)*.5:1,fe=L.twinkle?1-Math.pow(1-Ae,1.7):1,ve=L.twinkle?Math.min(fe*L.twinkleStrength,1.72):ce,Te=Math.min(L.alpha*ve*1.56,.72);if(!(Te<.002)&&(n.fillStyle=`rgba(255,255,255,${Te})`,n.beginPath(),n.arc(q,_,L.radius,0,Math.PI*2),n.fill(),L.twinkle)){const Le=Math.pow(fe,1.55)*.085;if(Le<=.002)return;n.fillStyle=`rgba(255,255,255,${Le})`,n.beginPath(),n.arc(q,_,L.radius+.8,0,Math.PI*2),n.fill()}};if(e){const L=Math.floor(o/re);for(let q=L-1;q<=L+1;q+=1){const _=(q%997+997)%997,ge=_*.173%1,ce=q*re-o;for(const he of a){const Ae=(he.x+ge)%1*be,fe=he.y*re+ce;S(he,Ae,fe,_*.31)}}return}for(const L of a)S(L,L.x*be,L.y*re)}function se(je){if(!J){W=0;return}Q(je),W=window.requestAnimationFrame(se)}function Ie(){J||(J=!0,F(),oe||(window.addEventListener("resize",F,{passive:!0}),oe=!0),W||(W=window.requestAnimationFrame(se)))}function Ee(){oe&&(window.removeEventListener("resize",F),oe=!1),J=!1,W&&(window.cancelAnimationFrame(W),W=0)}return{ready:Promise.resolve(),focusProjects(){return!1},returnToHome(){return!1},closeProjectPanel(){return!1},setRouteStarfieldAnchor(){},show(je,{keepStars:be=!1}={}){if(c){const re=je||be;c.style.opacity=re?"1":"0",c.style.visibility=re?"visible":"hidden",re?Ie():n&&(Ee(),n.clearRect(0,0,window.innerWidth,window.innerHeight))}t&&(t.style.opacity="0",t.style.visibility="hidden")}}}function ye(k){if(!k)return Promise.reject(new Error("Missing script src"));if(w.has(k))return w.get(k);const z=document.querySelector(`script[src="${k}"]`);if(z){const W=Promise.resolve(z);return w.set(k,W),W}const ie=new Promise((W,J)=>{const oe=document.createElement("script");oe.src=k,oe.async=!0,oe.onload=()=>W(oe),oe.onerror=()=>{w.delete(k),J(new Error(`Failed to load script: ${k}`))},document.head.appendChild(oe)});return w.set(k,ie),ie}function te({revealing:k=!1,markReady:z=!0,clearLoading:ie=!0,hideImmediately:W=!1}={}){const J=document.body;if(J&&(k?J.classList.add("is-revealing"):J.classList.remove("is-revealing"),z&&J.classList.add("is-ready"),ie&&J.classList.remove("is-loading")),!z&&!W)return;const oe=document.querySelector(".site-loader");if(!oe)return;oe.setAttribute("aria-hidden","true"),T&&(window.clearTimeout(T),T=0);const h=()=>{J.classList.contains("route-loading")||(oe.hidden=!0)};if(W){h();return}oe.hidden=!1,T=window.setTimeout(()=>{T=0,h()},700)}return{captureProjectPanelFocus:G,configureExternalLinks:Z,createHomeVisualFallback:B,finalizeSiteLoader:te,focusFirstProjectPanelElement:X,getActiveProjectPanel:ue,getProjectPanelFocusableElements:de,isInternalUrl:le,isPlaceholderLink:U,openContactMailto:ne,prefersReducedMotion:D,restoreProjectPanelFocus:E,setPlaceholderLinkState:pe,setProjectPanelBackgroundInert:A,loadScriptOnce:ye,waitForWindowLoad:Y,withTimeout:M}}window.SiteUtils={create:m}})(),(function(){function m({routeShell:y,pageRoot:O,menuTrigger:c,menuPanel:n,languageOptions:t,uiState:I,translations:g,menuFocusableSelector:u,menuCloseDuration:v,menuHomeRevealDelay:p,isPortfolioActive:w}){const T=window.matchMedia("(max-width: 991px)");let D=0,Y=0,M=null,U=null;function pe(){window.clearTimeout(Y),document.body.classList.remove("menu-home-reveal")}function Z(h){[y,O].forEach(R=>{R&&("inert"in R&&(R.inert=h),R.setAttribute("aria-hidden",h?"true":"false"))})}function le(){return n?Array.from(n.querySelectorAll(u)).filter(h=>h.hasAttribute("disabled")||h.getAttribute("aria-hidden")==="true"?!1:h.tabIndex!==-1):[]}function ne(){const[h]=le();if(h){h.focus();return}c.focus()}function ue(){const h=document.activeElement,F=(h===document.body||h===document.documentElement||n&&n.contains(h))&&M?M:null;F&&typeof F.focus=="function"&&F.focus(),M=null}function de(){return I.route&&I.route.id==="home"&&!document.body.classList.contains("home-projects-focus")&&!document.body.classList.contains("home-returning-from-focus")}function A(h,R){const F=g[h]||g.en;return{...g.en.common,...g.en[R],...F.common||{},...F[R]||{}}}function X(){return A(I.lang,I.route?I.route.id:"home")}function G(h=X()){const R=document.body.classList.contains("menu-open")&&!document.body.classList.contains("menu-closing"),F=R?"Close menu":"Open menu",Q=R?h.menuClose:h.menuOpen;c.setAttribute("aria-label",Q||F);const se=y.querySelector(".corner-text-right[data-i18n], .corner-text-right [data-i18n], .contact-social-link-label[data-i18n]");se&&(se.textContent=R?h.menu:h[se.dataset.i18n]),ye()}function E(h){document.querySelectorAll("[data-i18n]").forEach(R=>{const F=R.dataset.i18n;h[F]&&(R.textContent=h[F],R.hasAttribute("data-sync-text")&&(R.dataset.text=h[F]))}),document.querySelectorAll("[data-i18n-placeholder]").forEach(R=>{const F=R.dataset.i18nPlaceholder;h[F]&&R.setAttribute("placeholder",h[F])}),document.querySelectorAll("[data-i18n-aria-label]").forEach(R=>{const F=R.dataset.i18nAriaLabel;h[F]&&R.setAttribute("aria-label",h[F])})}function B(){document.querySelectorAll(".glitch-heading").forEach(h=>{const R=Array.from(h.querySelectorAll(".glitch-heading-line")),Q=(R.length?R.map(se=>se.innerText).join(" "):h.innerText).replace(/\s+/g," ").trim();h.dataset.text=Q})}function ye(){document.querySelectorAll(".corner-text").forEach(h=>{const R=h.textContent.replace(/\r/g,"").trim();h.dataset.cornerText=R})}function te(h){I.lang=h,document.documentElement.lang=h;const R=X();E(R),window.SiteLocales.translateLabels(h),G(R),W(),window.SiteLocales&&window.SiteLocales.localizeLinks(),window.SiteSeo&&I.route&&window.SiteSeo.apply(window.SiteContent.routeTemplates[I.route.id],h),B(),window.dispatchEvent(new CustomEvent("site:language-change",{detail:{lang:h}}))}function k(h){document.querySelectorAll("[data-route-link]").forEach(R=>{const F=R.dataset.routeLink,Q=w()?F==="portfolio":F===h;R.classList.toggle("is-active",Q)})}function z(h){U=typeof h=="function"?h:null}function ie(h,{instant:R=!1}={}){if(window.clearTimeout(D),pe(),h){U&&document.body.classList.contains("project-panel-open")&&U(),M=document.activeElement instanceof HTMLElement?document.activeElement:c,document.documentElement.classList.remove("menu-closing"),document.body.classList.remove("menu-closing"),document.documentElement.classList.add("menu-open"),document.body.classList.add("menu-open"),Z(!0),c.setAttribute("aria-expanded","true"),n.setAttribute("aria-hidden","false"),G(),requestAnimationFrame(()=>{document.body.classList.contains("menu-open")&&!document.body.classList.contains("menu-closing")&&ne()});return}const F=document.body.classList.contains("menu-open"),Q=document.body.classList.contains("menu-closing");if(R){document.documentElement.classList.remove("menu-open","menu-closing"),document.body.classList.remove("menu-open","menu-closing"),Z(!1),c.setAttribute("aria-expanded","false"),n.setAttribute("aria-hidden","true"),G(),ue();return}if(!F&&!Q){Z(!1),c.setAttribute("aria-expanded","false"),n.setAttribute("aria-hidden","true"),G(),ue();return}document.documentElement.classList.add("menu-closing"),document.body.classList.add("menu-closing"),c.setAttribute("aria-expanded","false"),n.setAttribute("aria-hidden","false"),G(),de()&&(Y=window.setTimeout(()=>{document.body.classList.contains("menu-closing")&&document.body.classList.add("menu-home-reveal")},p)),D=window.setTimeout(()=>{document.documentElement.classList.remove("menu-open","menu-closing"),document.body.classList.remove("menu-open","menu-closing"),pe(),Z(!1),n.setAttribute("aria-hidden","true"),ue()},v)}function W(){t.forEach(h=>{const R=h.dataset.lang===I.lang;h.classList.toggle("is-active",R),T.matches?(h.removeAttribute("aria-pressed"),h.setAttribute("aria-label",h.dataset.lang==="en"?"EN, switch to Chinese":"CN，切换到英文")):(h.setAttribute("aria-pressed",String(R)),h.setAttribute("aria-label",h.dataset.lang==="en"?"EN":"简体中文"))})}function J(){T.addEventListener("change",W),t.forEach(h=>{h.addEventListener("click",()=>{const R=T.matches&&h.dataset.lang===I.lang,F=R?t.find(se=>se!==h):h,Q=R&&document.activeElement===h;window.SiteLocales.remember(F.dataset.lang),te(F.dataset.lang),Q&&F.focus({preventScroll:!0})})})}function oe(){const h=c.closest(".ui-inner"),R=window.matchMedia("(prefers-reduced-motion: reduce)");h.addEventListener("pointerdown",Q=>{if(!T.matches||R.matches||Q.pointerType==="mouse")return;Q.target.closest(".language-switch, .music-toggle, .menu-trigger")?.classList.add("show-control-line")},{passive:!0});const F=Q=>{Q.animationName==="mobile-control-line"&&Q.target.classList.remove("show-control-line")};h.addEventListener("animationend",F),h.addEventListener("animationcancel",F),c.addEventListener("click",()=>{const Q=document.body.classList.contains("menu-open")&&!document.body.classList.contains("menu-closing");ie(!Q)}),n.addEventListener("click",Q=>{Q.target===n&&ie(!1)})}return{bindLanguageOptions:J,bindMenuInteractions:oe,getMenuFocusableElements:le,setLanguage:te,setMenuState:ie,setProjectPanelCloseHandler:z,updateActiveMenu:k}}window.SiteShell={create:m}})(),(function(){async function m(c,n,t){if(c.hasAttribute("data-sliding"))return;const I=c.classList.contains("creator-store-phones");if(I&&!matchMedia("(max-width: 991px)").matches)return;const g=Array.from(c.querySelectorAll(I?":scope > figure":":scope > img")),u=g.findIndex(M=>I?M.classList.contains("store-current"):!M.hidden),v=Math.max(0,Math.min(g.length-1,u+n));if(v===u)return;const p=g[u],w=g[v],T=c.querySelector(".chapter-slide-prev"),D=c.querySelector(".chapter-slide-next");function Y(M){T.classList.toggle("chapter-arrow-hidden",M===0),D.classList.toggle("chapter-arrow-hidden",M===g.length-1)}c.setAttribute("data-sliding","");try{I?(c.querySelector(".store-interactive")?.classList.remove("store-interactive"),p.classList.replace("store-current","store-outgoing"),w.classList.add("store-current")):(w.loading="eager",await w.decode(),w.hidden=!1);const M=t&&document.activeElement===t;if(Y(v),M&&t.classList.contains("chapter-arrow-hidden")&&(v===0?D:T).focus({preventScroll:!0}),!window.matchMedia("(prefers-reduced-motion: reduce)").matches){const U={duration:460,easing:"cubic-bezier(.4, 0, .2, 1)"},pe={transform:"translateX(0)",opacity:1};await Promise.all([p.animate([pe,{transform:`translateX(${-n*36}%)`,opacity:0}],U).finished,w.animate([{transform:`translateX(${n*36}%)`,opacity:0},pe],U).finished])}I?p.classList.remove("store-outgoing"):p.hidden=!0}catch{I?(w.classList.remove("store-current"),p.classList.replace("store-outgoing","store-current")):w.hidden=!0,Y(u)}finally{c.removeAttribute("data-sliding")}}document.addEventListener("click",c=>{const n=c.target.closest?.("[data-chapter-gallery] > button");n&&m(n.parentElement,n.classList.contains("chapter-slide-next")?1:-1,n)}),document.addEventListener("focusin",c=>{c.target.matches?.("creator-store-viewport iframe")&&c.target.parentElement.classList.add("store-interactive")});let y=null;document.addEventListener("pointerdown",c=>{document.querySelector("creator-store-viewport.store-interactive")?.classList.remove("store-interactive");const n=c.target.closest?.(".creator-store-phones[data-chapter-gallery]");if(n&&(!matchMedia("(max-width: 991px)").matches||c.target.closest("a,button")))return;const t=n||c.target.closest?.("[data-chapter-gallery] > img:not([hidden])")?.parentElement;if(!t||!c.isPrimary||c.button!==0||t.hasAttribute("data-sliding"))return;const I=c.target.closest("creator-store-viewport");t.setPointerCapture(c.pointerId),y={gallery:t,screen:I,pointerId:c.pointerId,x:c.clientX,y:c.clientY}}),document.addEventListener("pointerup",c=>{if(!y||c.pointerId!==y.pointerId)return;const{gallery:n,screen:t,x:I,y:g}=y;y=null;const u=c.clientX-I,v=c.clientY-g;t&&Math.hypot(u,v)<7&&t.classList.add("store-interactive"),!(Math.abs(u)<52||Math.abs(u)<Math.abs(v)*1.2)&&m(n,u<0?1:-1,null)}),document.addEventListener("lostpointercapture",c=>{y?.pointerId===c.pointerId&&(y=null)}),document.addEventListener("dragstart",c=>{c.target.matches?.("[data-chapter-gallery] > img")&&c.preventDefault()});function O({getProjectPageShell:c,getAboutPageShell:n,getContactPageShell:t,waitForWindowLoad:I}){let g=null,u=null,v=null,p=null,w=null,T=null,D=0,Y=0,M=null,U=0,pe=!1,Z=null,le=null,ne=null,ue=null,de=null,A=null,X=null,G=null,E=null,B=0,ye=0,te=null,k=null,z=0,ie=0,W=!1,J=!1,oe=null,h=null;const F=document.createElement("canvas").getContext("2d");function Q(i,r){if(!i)return;const{translations:l}=window.SiteContent;i.dataset.i18n=r,i.textContent=l[document.documentElement.lang]?.contact?.[r]||l.en.contact[r]}function se(i,r,l){i&&(Q(i,r),i.dataset.state=l)}async function Ie(i){try{return await i.json()}catch{return{}}}function Ee(i){return Le(i)?Math.max(window.scrollY,document.documentElement.scrollTop||0,document.body.scrollTop||0):i&&i.scrollTop||0}function je(i,r){if(Le(i)){window.scrollTo({top:r,left:0,behavior:"auto"});return}i&&(i.scrollTop=r)}function be(){return document.body.classList.contains("project-page")&&window.matchMedia&&!window.matchMedia("(min-width: 992px)").matches}function re(){te&&window.removeEventListener("touchstart",te),k&&window.removeEventListener("touchmove",k),te=null,k=null,z=0,ie=0,W=!1,J=!1}function Me(){if(re(),!be())return;const i=()=>Ee(c());te=r=>{if(!be()||r.touches.length!==1||document.body.classList.contains("menu-open")){W=!1;return}const l=r.touches[0];z=l.clientY,ie=l.clientX,W=i()<=1},k=r=>{if(!W||J||r.touches.length!==1)return;const l=r.touches[0],f=l.clientY-z,C=Math.abs(l.clientX-ie);if(i()>1||C>56){W=!1;return}f>132&&(J=!0,window.location.reload())},window.addEventListener("touchstart",te,{passive:!0}),window.addEventListener("touchmove",k,{passive:!0})}function Be(i,r){const l=r.viewportHeight||window.innerHeight,f=Math.min(Math.max(Math.round(l*.12),72),128);switch(i.key){case"ArrowDown":return{delta:f};case"ArrowUp":return{delta:-f};case"PageDown":return{delta:Math.round(l*.78)};case"PageUp":return{delta:-Math.round(l*.78)};case"Home":return{target:0};case"End":return{target:r.maxScroll};default:return null}}function e(i){if(!i||!(i instanceof Element))return!1;const r=["input","textarea","select","[contenteditable='true']","[role='textbox']","[role='spinbutton']","[role='slider']","[role='combobox']","[role='listbox']"].join(",");return!!i.closest(r)}function o(i){return i.defaultPrevented||i.altKey||i.ctrlKey||i.metaKey||document.body.classList.contains("menu-open")||document.querySelector(".project-panel.is-open")?!1:!e(i.target)}function a(){return document.body.classList.contains("project-page")||document.body.classList.contains("about-page")?We():document.scrollingElement||document.documentElement}function s(i,r){const l=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,f=Ee(i),C=r-f;if(window.cancelAnimationFrame(Y),M=i,U=r,l||Math.abs(C)<1){je(i,r),Y=0;return}const $=Math.min(Math.max(Math.abs(C)*1.9,220),430),H=window.performance.now(),ae=j=>1-Math.pow(1-j,3),ee=j=>{const P=Math.min((j-H)/$,1),N=ae(P);if(je(i,f+C*N),P<1){Y=window.requestAnimationFrame(ee);return}Y=0};Y=window.requestAnimationFrame(ee)}function S(){pe||(pe=!0,window.addEventListener("keydown",i=>{if(!o(i))return;const r=a(),l=Ye(r);if(!l||l.maxScroll<=0)return;const f=Be(i,l);if(!f)return;i.preventDefault();const C=Y&&M===l.root?U:l.scrollTop,$=typeof f.target=="number"?f.target:C+f.delta,H=Math.min(Math.max($,0),l.maxScroll);s(l.root,H)},{passive:!1}))}function L(i){if(!i)return 0;const r=window.getComputedStyle(i),l=Number.parseFloat(r.fontSize)||0;let f=Number.parseFloat(r.lineHeight);if(Number.isFinite(f)||(f=l*1.2),!F)return Math.max((f-l)*.5,0);const C=r.fontStyle||"normal",$=r.fontVariant||"normal",H=r.fontWeight||"400",ae=r.fontFamily||"sans-serif";F.font=`${C} ${$} ${H} ${l}px ${ae}`,F.textBaseline="alphabetic";const ee=(i.textContent||"").trim()||"H",j=F.measureText(ee),P=j.fontBoundingBoxAscent||l,N=j.fontBoundingBoxDescent||l*.2,x=j.actualBoundingBoxAscent||P,ke=Math.max(f-(P+N),0)*.5+Math.max(P-x,0);return Number.isFinite(ke)?ke:0}function q(){ne&&(window.removeEventListener("resize",ne),ne=null),ue&&(window.removeEventListener("site:language-change",ue),ue=null)}function _(){const i=c();Z&&i&&i.removeEventListener("scroll",Z),le&&window.removeEventListener("resize",le),Z=null,le=null}function ge(){if(!document.body.classList.contains("about-page"))return;const i=Array.from(document.querySelectorAll(".about-story, .about-profile-services, .about-practice"));if(i.length){if(window.innerWidth<=1100){i.forEach(r=>r.style.removeProperty("--about-marker-top"));return}i.forEach(r=>{const l=r.querySelector(":scope > .about-story-intro .about-story-year"),f=r.querySelector(":scope > .glitch-heading");if(!l||!f)return;const C=r.getBoundingClientRect(),$=f.querySelector(".glitch-heading-line"),H=($||f).getBoundingClientRect(),ae=L($||f),ee=L(l),j=H.top+ae,P=Math.max(j-C.top-ee,0);r.style.setProperty("--about-marker-top",`${P.toFixed(2)}px`)})}}function ce(){if(!document.body.classList.contains("about-page")){q();return}q(),ne=()=>{requestAnimationFrame(ge)},ue=()=>{requestAnimationFrame(()=>{requestAnimationFrame(ge)})},window.addEventListener("resize",ne,{passive:!0}),window.addEventListener("site:language-change",ue),requestAnimationFrame(()=>{requestAnimationFrame(ge)}),document.fonts&&typeof document.fonts.ready?.then=="function"&&document.fonts.ready.then(()=>{ge()}),I().then(()=>{ge()})}function he(){const i=Array.from(document.querySelectorAll(".reveal-block"));if(!i.length)return;const r=document.body.classList.contains("about-page"),l=document.body.classList.contains("project-page");r&&ce(),l&&_();let f=null;function C(){const $=r&&window.matchMedia&&window.matchMedia("(max-width: 700px)").matches,H=document.body.classList.contains("project-page")?c():document.body.classList.contains("about-page")?$?null:n():null;function ae(){if(!H)return{top:0,bottom:window.innerHeight,height:window.innerHeight};const j=H.getBoundingClientRect();return{top:j.top,bottom:j.bottom,height:j.height||window.innerHeight}}function ee(j){const P=ae(),N=j.getBoundingClientRect(),x=P.bottom-Math.max(P.height*(r?0:l?.3:.22),r?0:l?180:120),me=P.top+Math.max(P.height*(r?.12:l?.1:.06),r?56:l?48:24),ke=N.top<=x&&N.bottom>=me;return ke&&j.classList.add("is-visible"),ke}if(l){const j=i.filter(N=>!N.classList.contains("is-visible"));if(!j.length)return;const P=()=>{if(!document.body.classList.contains("project-page"))return;const N=ae(),x=N.bottom-Math.max(N.height*.18,140),me=N.top+Math.max(N.height*.08,36),ke=H?H.scrollTop+H.clientHeight>=H.scrollHeight-64:window.scrollY+window.innerHeight>=(document.documentElement.scrollHeight||0)-64;j.forEach(Oe=>{if(Oe.classList.contains("is-visible"))return;const De=Oe.getBoundingClientRect(),dt=De.top<=x&&De.bottom>=me,Ce=ke&&De.top<N.bottom&&De.bottom>N.top;(dt||Ce)&&Oe.classList.add("is-visible")}),j.every(Oe=>Oe.classList.contains("is-visible"))&&_()};Z=P,le=()=>{requestAnimationFrame(P)},H&&H.addEventListener("scroll",Z,{passive:!0}),window.addEventListener("resize",le,{passive:!0}),requestAnimationFrame(()=>{requestAnimationFrame(P)}),window.setTimeout(P,140);return}if(!("IntersectionObserver"in window)){i.forEach(j=>j.classList.add("is-visible")),$&&document.querySelectorAll(".about-practice-item").forEach(j=>{j.classList.add("is-visible")});return}if(f=new IntersectionObserver(j=>{j.forEach(P=>{P.isIntersecting&&(P.target.classList.add("is-visible"),f.unobserve(P.target))})},{root:H,threshold:r?.28:l?.24:.3,rootMargin:r?"0px":l?"0px 0px -26% 0px":"0px 0px -20% 0px"}),i.forEach(j=>{ee(j)||f.observe(j)}),$){const j=Array.from(document.querySelectorAll(".about-practice-item"));if(!j.length)return;const P=new IntersectionObserver(N=>{N.forEach(x=>{x.isIntersecting&&(x.target.classList.add("is-visible"),P.unobserve(x.target))})},{root:null,threshold:.42,rootMargin:"0px 0px -18% 0px"});j.forEach(N=>{const x=N.getBoundingClientRect();if(x.top<=window.innerHeight*.74&&x.bottom>=window.innerHeight*.12){N.classList.add("is-visible");return}P.observe(N)})}}if(r&&document.fonts&&typeof document.fonts.ready?.then=="function"){i.forEach($=>$.classList.remove("is-visible")),document.fonts.ready.then(()=>{document.body.classList.contains("about-page")&&requestAnimationFrame(()=>{requestAnimationFrame(C)})});return}C()}function Ae(){const i=X;de&&(window.removeEventListener("scroll",de),window.removeEventListener("resize",de),i?.removeEventListener?.("scroll",de),i?.removeEventListener?.("scrollend",de),de=null),A=null,B&&(cancelAnimationFrame(B),B=0),G&&(G.disconnect(),G=null),E&&(document.querySelector("[data-home-back-top]")?.removeEventListener("click",E),E=null),document.body.classList.remove("home-mobile-scrolled"),document.body.classList.remove("home-mobile-dark-zone"),document.body.classList.remove("home-mobile-globe-off"),document.body.classList.remove("home-mobile-chrome-hidden"),document.body.classList.remove("home-mobile-chrome-bar"),document.body.style.removeProperty("--home-mobile-globe-opacity"),X=null}function fe(){oe&&(h&&h!==window?(h.removeEventListener("scroll",oe),h.removeEventListener("scrollend",oe)):(window.removeEventListener("scroll",oe),window.removeEventListener("scrollend",oe)),oe=null),h=null,document.body.classList.remove("mobile-hero-zone"),document.body.classList.remove("mobile-hero-scrolled");const i=document.getElementById("globe-root");i&&!(window.matchMedia&&window.matchMedia("(min-width: 992px)").matches)&&(i.style.removeProperty("transition"),i.style.removeProperty("opacity"),i.style.removeProperty("pointer-events"))}function ve(i){if(fe(),!window.matchMedia||window.matchMedia("(min-width: 992px)").matches)return;const r=document.getElementById("globe-root");if(!r)return;let l;document.body.classList.contains("about-page")?l=window.matchMedia("(max-width: 700px)").matches?window:document.querySelector(".about-scroll-shell")||window:l=window;const f=window.innerHeight,C=Math.min(92,f*.11),H=Math.max(280,f*.42)-C;r.style.transition="opacity 120ms linear";const ae=Math.max(f*.24,160);function ee(){const j=l===window?window.scrollY||0:l.scrollTop||0,P=Math.min(Math.max((j-C)/H,0),1),N=(1-P).toFixed(3);r.style.opacity=N,r.style.pointerEvents=P>=1?"none":"auto",document.body.classList.toggle("mobile-hero-scrolled",j>ae),j<f-1?document.body.classList.add("mobile-hero-zone"):document.body.classList.remove("mobile-hero-zone")}l.addEventListener("scroll",ee,{passive:!0}),l.addEventListener("scrollend",ee,{passive:!0}),oe=ee,h=l,r.style.opacity="1",r.style.pointerEvents="auto",document.body.classList.remove("mobile-hero-scrolled"),document.body.classList.add("mobile-hero-zone")}function Te(){return document.body.classList.contains("home-page")?document.scrollingElement||document.documentElement||document.body:We()}function Le(i){return i===document.scrollingElement||i===document.documentElement||i===document.body}function Ke(i){return i.scrollTop||window.scrollY||0}function $e(){const r=document.getElementById("globe-root")?.getBoundingClientRect?.().height||0;return Math.round(r)||document.documentElement.clientHeight||window.innerHeight||1}function qe(){B||(B=requestAnimationFrame(()=>{typeof A=="function"?A():B=0}))}function Ne(){const i=Array.from(document.querySelectorAll(".home-mobile-stat-value[data-count-to]"));if(!i.length)return;const r=l=>{if(l.dataset.countAnimated==="true")return;l.dataset.countAnimated="true";const f=Number.parseInt(l.dataset.countTo||"0",10),C=l.dataset.countSuffix||"",$=f>100?1250:960,H=performance.now(),ae=ee=>{const j=Math.min((ee-H)/$,1),P=1-Math.pow(1-j,3),N=Math.round(f*P);l.textContent=`${N}${C}`,l.style.setProperty("--stat-roll",String(j)),j<1&&requestAnimationFrame(ae)};l.textContent=C?`0${C}`:"0",requestAnimationFrame(ae)};if(!("IntersectionObserver"in window)){i.forEach(r);return}G=new IntersectionObserver(l=>{l.forEach(f=>{f.isIntersecting&&(r(f.target),G?.unobserve(f.target))})},{threshold:.42}),i.forEach(l=>G.observe(l))}function Re(){if(Ae(),!(document.body.classList.contains("home-page")||document.body.classList.contains("about-page")||document.body.classList.contains("contact-page")||document.body.classList.contains("project-page")))return;X=Te();const r=document.body.classList.contains("home-page");ye=r&&(X.scrollTop||window.scrollY)||0;const l=()=>{if(B=0,!(document.body.classList.contains("home-page")||document.body.classList.contains("about-page")||document.body.classList.contains("contact-page")||document.body.classList.contains("project-page"))){Ae();return}const $=X||Te(),H=Ke($),ae=H-ye,ee=document.body.classList.contains("home-page")&&!document.body.classList.contains("portfolio-page"),j=$e(),P=ee?document.querySelector(".home-mobile-projects"):null,N=P?Le($)?P.getBoundingClientRect().top+H-88:P.offsetTop-88:Number.POSITIVE_INFINITY,x=Math.min(92,j*.11),me=Math.max(280,j*.42),ke=Math.min(Math.max((H-x)/(me-x),0),1),Oe=ee?(1-ke).toFixed(3):"1";document.body.style.setProperty("--home-mobile-globe-opacity",Oe),document.body.classList.toggle("home-mobile-scrolled",H>Math.max(j*.24,160)),document.body.classList.toggle("home-mobile-dark-zone",ee&&H>=N),document.body.classList.toggle("home-mobile-globe-off",ee&&ke>=1),H<=24?(document.body.classList.remove("home-mobile-chrome-hidden"),document.body.classList.remove("home-mobile-chrome-bar")):ae>6?(document.body.classList.add("home-mobile-chrome-hidden"),document.body.classList.remove("home-mobile-chrome-bar")):ae<-4?(document.body.classList.remove("home-mobile-chrome-hidden"),document.body.classList.add("home-mobile-chrome-bar")):H>24&&!document.body.classList.contains("home-mobile-chrome-bar")&&document.body.classList.add("home-mobile-chrome-hidden"),ye=H};A=l,de=qe;const f=document.querySelector("[data-home-back-top]");f&&(E=()=>{const C=Te();C.scrollTo({top:0,behavior:"smooth"}),Le(C)&&window.scrollTo({top:0,behavior:"smooth"})},f.addEventListener("click",E)),X&&!Le(X)&&(X.addEventListener("scroll",de,{passive:!0}),X.addEventListener("scrollend",de,{passive:!0})),window.addEventListener("scroll",de,{passive:!0}),window.addEventListener("resize",de,{passive:!0}),r?l():(document.body.style.setProperty("--home-mobile-globe-opacity","1"),ye=0),Ne()}function Ze(){const i=document.querySelector(".page-shell");i&&(i.classList.remove("is-page-shell-visible"),i.classList.add("page-shell-intro-pending"),requestAnimationFrame(()=>{i.classList.remove("page-shell-intro-pending"),i.classList.add("is-page-shell-visible")}))}function xe(){document.body.classList.add("home-grid-transition"),window.setTimeout(function(){document.body.classList.remove("home-grid-transition")},300)}function Ue(){const i=[],r=document.body.classList.contains("project-page")?c():document.body.classList.contains("about-page")?n():document.querySelector(".page-shell"),l=document.getElementById("page-root"),f=document.scrollingElement||document.documentElement;return document.body.classList.contains("project-page")?([r].forEach(C=>{!C||i.includes(C)||i.push(C)}),i):document.body.classList.contains("about-page")?([r].forEach(C=>{!C||i.includes(C)||i.push(C)}),i):([r,l,f,document.documentElement,document.body].forEach(C=>{!C||i.includes(C)||i.push(C)}),i)}function We(){if(document.body.classList.contains("project-page"))return c()||document.scrollingElement||document.documentElement;if(document.body.classList.contains("about-page"))return n()||document.scrollingElement||document.documentElement;if(document.body.classList.contains("contact-page")&&t)return t()||document.scrollingElement||document.documentElement;const i=Ue();let r=null,l=0;return i.forEach(f=>{const C=f===document.documentElement?window.innerHeight:f.clientHeight,$=f.scrollHeight||0,H=Math.max($-C,0);H>l+4&&(r=f,l=H)}),r||document.scrollingElement||document.documentElement}function Ye(i){const r=i||We(),l=i?[i]:Ue(),f=[];l.forEach(P=>{const N=P===document.documentElement||P===document.body?window.innerHeight:P.clientHeight,x=P.scrollHeight||0,me=P===document.documentElement||P===document.body?Math.max(window.scrollY,document.documentElement.scrollTop||0,document.body.scrollTop||0):P.scrollTop,ke=Math.max(x-N,0);f.push({root:P,viewportHeight:N,scrollHeight:x,scrollTop:me,maxScroll:ke})});const C=f.filter(P=>P.scrollTop>1&&P.maxScroll>0).sort((P,N)=>N.scrollTop-P.scrollTop);if(C.length)return C[0];const $=f.filter(P=>P.maxScroll>0).sort((P,N)=>N.maxScroll-P.maxScroll);if($.length)return $[0];const H=f[0];if(H)return H;const ae=r===document.documentElement||r===document.body?window.innerHeight:r.clientHeight,ee=r.scrollHeight||0,j=r===document.documentElement||r===document.body?Math.max(window.scrollY,document.documentElement.scrollTop||0,document.body.scrollTop||0):r.scrollTop;return{root:r,viewportHeight:ae,scrollHeight:ee,scrollTop:j,maxScroll:Math.max(ee-ae,0)}}function Ge(){if(!g)return;const i=n();i&&i.removeEventListener("scroll",g),Ue().forEach(r=>{r&&r!==window&&r.removeEventListener("scroll",g)}),window.removeEventListener("scroll",g),window.removeEventListener("resize",g),g=null}function et(i){I().then(()=>{requestAnimationFrame(()=>requestAnimationFrame(()=>{i===g&&i()}))})}function _e(){document.body.classList.remove("about-footer-visible"),Ge();const i=document.querySelector(".about-content > :last-child"),r=n();if(!i){document.body.classList.add("about-footer-visible");return}g=()=>{if(!document.body.classList.contains("about-page"))return;const{root:l,viewportHeight:f,scrollTop:C,scrollHeight:$}=Ye(r),H=C+f,ae=i.getBoundingClientRect(),ee=l===document.documentElement||l===document.body?window.innerHeight:l.getBoundingClientRect().bottom,j=H>=$-56||ae.bottom<=ee-8;document.body.classList.toggle("about-footer-visible",j)},r&&r.addEventListener("scroll",g,{passive:!0}),window.addEventListener("resize",g,{passive:!0}),et(g)}function nt(){document.body.classList.remove("contact-footer-visible"),Ge();const i=document.querySelector(".contact-form-wrap")||document.querySelector(".contact-layout");if(!i){document.body.classList.add("contact-footer-visible");return}g=()=>{if(!document.body.classList.contains("contact-page"))return;const{root:r}=Ye(),l=i.getBoundingClientRect(),f=r===document.documentElement||r===document.body?window.innerHeight:r.getBoundingClientRect().bottom,$=l.bottom<=f-150;document.body.classList.toggle("contact-footer-visible",$)},window.addEventListener("scroll",g,{passive:!0}),window.addEventListener("resize",g,{passive:!0}),et(g)}function ct(){document.body.classList.remove("project-footer-visible"),Ge();const i=document.querySelector(".project-explore");if(!i){document.body.classList.add("project-footer-visible");return}g=()=>{if(!document.body.classList.contains("project-page"))return;const{root:r,viewportHeight:l,scrollTop:f,scrollHeight:C}=Ye(),$=f+l,H=i.getBoundingClientRect(),ae=r===document.documentElement||r===document.body?window.innerHeight:r.getBoundingClientRect().bottom,ee=$>=C-56||H.bottom<=ae-8;document.body.classList.toggle("project-footer-visible",ee)},Ue().forEach(r=>{r&&r!==window&&r.addEventListener("scroll",g,{passive:!0})}),window.addEventListener("scroll",g,{passive:!0}),window.addEventListener("resize",g,{passive:!0}),et(g)}function ot(i){return i===document.scrollingElement||i===document.documentElement||i===document.body?window:i}function at(){return document.body.classList.contains("project-page")?{routeClass:"project-page",indicatorSelector:".project-scroll-indicator",trackSelector:".project-scroll-indicator-track",thumbSelector:".project-scroll-indicator-thumb",scrollRoot:c(),baseOpacity:.82,minThumbHeight:72,progressSelector:".project-scroll-indicator-progress"}:document.body.classList.contains("about-page")?{routeClass:"about-page",indicatorSelector:".about-scroll-indicator",trackSelector:".about-scroll-indicator-track",thumbSelector:".about-scroll-indicator-thumb",scrollRoot:n(),baseOpacity:.82,minThumbHeight:72,progressSelector:".about-scroll-indicator-progress"}:document.body.classList.contains("contact-page")?{routeClass:"contact-page",indicatorSelector:".contact-scroll-indicator",trackSelector:".contact-scroll-indicator-track",thumbSelector:".contact-scroll-indicator-thumb",scrollRoot:t?t():null,baseOpacity:.82,minThumbHeight:72,progressSelector:".contact-scroll-indicator-progress"}:null}function it(){D&&(window.clearInterval(D),D=0);const i=at();if(u){const l=i?i.scrollRoot:null;l&&ot(l).removeEventListener("scroll",u),u=null}v&&(window.removeEventListener("resize",v),v=null);const r=i?document.querySelector(i.indicatorSelector):null;r&&p&&r.removeEventListener("pointerdown",p),w&&(window.removeEventListener("pointermove",w),w=null),T&&(window.removeEventListener("pointerup",T),window.removeEventListener("pointercancel",T),T=null),p=null}function lt(){it();const i=at();if(!i)return;const{routeClass:r,indicatorSelector:l,trackSelector:f,thumbSelector:C,scrollRoot:$,baseOpacity:H,minThumbHeight:ae,progressSelector:ee}=i,j=document.querySelector(l),P=j?j.querySelector(f):null,N=j?j.querySelector(C):null,x=ee?document.querySelector(ee):null;if(!j||!P||!N||!$)return;const me=()=>{if(!document.body.classList.contains(r)||r==="contact-page"&&/route-pan|route-leaving/.test(document.body.className))return;const Ce=$.clientHeight,Fe=$.scrollHeight||0,Je=$.scrollTop||0,ze=Math.max(Fe-Ce,0),Qe=P.clientHeight;if(Qe<=0||ze<=0){j.style.opacity="0",N.style.opacity="0",N.style.height="72px",N.style.transform="translate3d(0, 0, 0)",x&&(x.textContent="00");return}j.style.opacity=String(H);const st=Math.min(Qe,Math.max(Ce/Fe*Qe,ae)),rt=Math.max(Qe-st,0),Ve=Math.min(Math.max(Je/ze,0),1),tt=Math.round(rt*Ve);N.style.opacity="1",N.style.height=`${Math.round(st)}px`,N.style.transform=`translate3d(0, ${tt}px, 0)`,x&&(x.textContent=String(Math.round(Ve*100)).padStart(2,"0"))};u=me,v=me,p=Ce=>{if(!document.body.classList.contains(r))return;Ce.preventDefault();const Fe=P.getBoundingClientRect(),Je=N.getBoundingClientRect().height||72,ze=Math.max(($.scrollHeight||0)-$.clientHeight,0);if(Fe.height<=0||ze<=0)return;const Qe=N.getBoundingClientRect(),st=Ce.clientY-Qe.top,rt=Ve=>{const tt=Math.max(Fe.height-Je,0);if(tt<=0){$.scrollTop=0;return}const pt=Math.min(Math.max(Ve-Fe.top-st,0),tt)/tt;$.scrollTop=pt*ze,me()};rt(Ce.clientY),w=Ve=>{Ve.preventDefault(),rt(Ve.clientY)},T=()=>{window.removeEventListener("pointermove",w),window.removeEventListener("pointerup",T),window.removeEventListener("pointercancel",T),w=null,T=null},window.addEventListener("pointermove",w,{passive:!1}),window.addEventListener("pointerup",T,{passive:!0}),window.addEventListener("pointercancel",T,{passive:!0})},ot($).addEventListener("scroll",u,{passive:!0}),window.addEventListener("resize",v,{passive:!0}),j.addEventListener("pointerdown",p),me();let ke=$.scrollTop||0,Oe=$.scrollHeight||0,De=$.clientHeight||0;const dt=()=>{const Ce=document.body.classList.contains("contact-page");if(!document.body.classList.contains("project-page")&&!Ce)return;const Fe=$.scrollTop||0,Je=$.scrollHeight||0,ze=$.clientHeight||0;(Ce||Fe!==ke||Je!==Oe||ze!==De)&&(ke=Fe,Oe=Je,De=ze,me())};D=window.setInterval(dt,50),window.setTimeout(me,120),window.setTimeout(me,320)}function d(){const i=()=>{!document.body.classList.contains("project-page")&&!document.body.classList.contains("about-page")&&!document.body.classList.contains("contact-page")||lt()};i(),requestAnimationFrame(()=>{requestAnimationFrame(i)}),window.setTimeout(i,120),window.setTimeout(i,420),I().then(i)}function b(){const i=document.querySelector(".title-glitch");if(!i)return;let r=0;const l=C=>{const $=i.getBoundingClientRect(),H=C.clientX-$.left,ae=C.clientY-$.top;i.style.setProperty("--mx",`${H}px`),i.style.setProperty("--my",`${ae}px`)},f=C=>{l(C),window.clearTimeout(r),i.classList.remove("is-touch-glitch"),i.offsetWidth,i.classList.add("is-touch-glitch"),r=window.setTimeout(()=>{i.classList.remove("is-touch-glitch")},920)};i.addEventListener("pointerenter",l),i.addEventListener("pointermove",l),i.addEventListener("pointerdown",f),i.addEventListener("pointerleave",()=>{i.style.removeProperty("--mx"),i.style.removeProperty("--my")})}let V=0;function K({delayed:i=!1}={}){const r=document.querySelector(".title-glitch"),l=document.querySelector(".hero-subtitle");!r||!l||([r,l].forEach(f=>{f.classList.remove("is-title-visible"),f.classList.add("title-intro-pending")}),window.clearTimeout(V),i?V=window.setTimeout(()=>{document.querySelector(".title-glitch.title-intro-pending")&&!document.body.classList.contains("home-projects-focus")&&Se()},3e3):requestAnimationFrame(()=>{Se()}))}function we(){const i=document.querySelector(".globe-action");i&&(i.classList.add("globe-action-pending"),i.classList.remove("is-globe-action-visible"))}function Se(){window.clearTimeout(V);const i=document.querySelector(".title-glitch"),r=document.querySelector(".hero-subtitle");!i||!r||([i,r].forEach(l=>{l.classList.remove("is-title-visible")}),i.offsetWidth,r.offsetWidth,[i,r].forEach(l=>{l.classList.remove("title-intro-pending"),l.classList.add("is-title-visible")}))}function Pe(){const i=document.querySelector(".globe-action");i&&(i.classList.remove("globe-action-pending"),i.classList.add("is-globe-action-visible"))}function Xe(){const i=document.querySelector("[data-mail-form]");if(!i||i.dataset.mailBound==="true")return;i.dataset.mailBound="true";const r=i.querySelector("[data-form-status]"),l=i.querySelector(".contact-submit"),f=l?l.querySelector(".contact-submit-label"):null;let C=0;i.addEventListener("submit",async $=>{$.preventDefault(),window.clearTimeout(C);const H=new FormData(i),ae=String(H.get("name")||"").trim(),ee=String(H.get("email")||"").trim(),j=String(H.get("phone")||"").trim(),P=String(H.get("message")||"").trim(),N=String(H.get("company")||"").trim(),x=String(H.get("website")||"").trim();if(!i.reportValidity())return;let me=!1;l&&(l.disabled=!0,l.classList.add("is-sending")),Q(f,"formSending"),se(r,"formSending","sending");try{const ke=await fetch("/api/contact",{method:"POST",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({name:ae,email:ee,phone:j,message:P,company:N,website:x})}),Oe=await Ie(ke);if(!ke.ok||Oe.ok===!1){const De=Oe.error==="not_configured"?"formConfigError":"formError";se(r,De,"error");return}i.reset(),me=!0,se(r,"formSuccess","success"),f&&(Q(f,"formSent"),C=window.setTimeout(()=>{Q(f,"send")},4200))}catch{se(r,"formError","error")}finally{l&&(l.disabled=!1,l.classList.remove("is-sending")),me||Q(f,"send")}})}function He(){Ge(),_(),q(),re(),Ae(),fe(),it()}return{bindContactForm:Xe,bindKeyboardScroll:S,bindTitleGlitch:b,getProjectScrollRoot:We,prepareExploreActionIntro:we,prepareHomeTitleIntro:K,preparePageShellIntro:Ze,resetRouteBehaviors:He,revealExploreActionIntro:Pe,revealHomeTitleIntro:Se,scheduleProjectScrollIndicatorSetup:d,setupAboutFooterReveal:_e,setupContactFooterReveal:nt,setupHomeMobileScrollState:Re,setupProjectPullRefreshFallback:Me,setupProjectFooterReveal:ct,setupRevealBlocks:he,suppressGridLinesFlashOnce:xe,setupMobilePlanetHeroScroll:ve}}window.SitePageBehaviors={create:O}})(),(function(){const m={home:{en:["Brand & Product Designer | Claudiu Angheloni","Brand identity, UI/UX and product design by Claudiu Angheloni. Explore hospitality branding, digital products and design systems, and discuss your project."]},contact:{en:["Contact for Branding & Product Design | Claudiu Angheloni","Discuss your brand identity, website or digital product with Claudiu Angheloni. Share your project, timeline and the design support you need."]},privacy:{en:["Privacy Policy | Claudiu Angheloni","How this website handles contact information, privacy-friendly website analytics and performance measurements."]}};m.progressAndCases={en:["MORE CASES","Explore Viral Content Studio, MA WORLD and Light Mirror."]},m.projectMmhc={en:["HOOOD","HOOOD helps creators launch their own stores, produce content with AI and source products through the Chinese supply chain."]},m.hoood={en:["PSYLOS1","Emerging streetwear brands, from local supply to overseas customers."]};const y=location.protocol==="https:"&&!["localhost","127.0.0.1","[::1]"].includes(location.hostname);function O(n){const t=(n||"/").replace(/^\/index\.html$/,"/");return y?t.replace(/\.html$/,""):t}function c(){const n=Object.values(window.SiteContent.routeTemplates).map(t=>O(t.path));document.querySelectorAll("a[href]").forEach(t=>{const I=t.getAttribute("href");if(!I||I.startsWith("#"))return;const g=new URL(I,document.baseURI);if(g.origin!==location.origin)return;const u=O(g.pathname);n.includes(u)&&t.setAttribute("href",u+g.search+g.hash)})}Object.values(window.SiteContent.routeTemplates).forEach(n=>{const t=m[n.route]?.en;t&&([n.title,n.description]=t)}),window.SiteLocales={metadata:m,pathFor:O,localizeLinks:c}})(),(function(){var g;window.SiteContent.translations.zh={common:{menu:"菜单",menuOpen:"打开菜单",menuClose:"关闭菜单",home:"首页",about:"关于我们",portfolio:"作品展示",contact:"联系我们",languageSwitcher:"切换语言",primaryMenu:"主菜单",cornerLeft:`精益
求精`,privacyLink:"隐私政策"},hoood:{projectFooter:"PSYLOS1"},home:{userDistribution:"用户分布",recognitionLabel:"精选品牌",recognitionFeatured:"精选作品",cornerRight:"欢迎！",globeHint:"拖动旋转",personalConstellationLabel:"集团星轨",personalConstellationKicker:"集团星轨",portfolioEscHintLine1:"拖动地球旋转视角。",portfolioEscHintLine2:"看看我们的用户分布在哪里。",portfolioEscHintLine3:"按 ESC 返回首页。",mobileProjectsKicker:"项目",mobileProjectsTitle:"项目展示",mobileFooterKicker:"联系",mobileFooterTitle:"聊聊合作",mobileFooterSocialTitle:"社交媒体",portfolioProjectsIntro:"探索 AI 运营、达人店铺、跨境零售与内容制作工具。"},contact:{kicker:"很高兴收到你的消息",heroLine1:"跟我们聊聊",heroLine2:"你的想法！",emailValue:"ysy@psylos1.com",locationValue:"杭州市滨江区",fieldName:"姓名",fieldNamePlaceholder:"小明",fieldCompany:"公司",fieldCompanyPlaceholder:"HOOOD",fieldEmail:"电子邮箱",fieldEmailPlaceholder:"cosmictalenter@gmail.com",fieldPhone:"电话",fieldPhonePlaceholder:"000 000 000 000",fieldMessage:"留言",fieldMessagePlaceholder:`你好，

想和你们聊聊下一个项目。`,formNote:"请简单介绍一下项目、时间安排和需要的支持。",formSending:"发送中…",formSuccess:"感谢来信，消息已发送。",formError:"发送失败，请重试或直接发邮件给我们。",formConfigError:"暂时无法在线发送，请直接发邮件给我们。",formSent:"已发送",send:"发送",socialFacebook:"Facebook",socialCta:"聊聊合作！"},privacy:{cornerPrivacy:`隐私
政策`,privacyKicker:"法律声明",privacyTitle:"隐私政策",privacyUpdated:"最后更新于 2026 年 12 月 14 日",privacyOperatedBy:"本网站的运营方为",privacyIntro:"本政策说明你访问网站或通过联系表单与我们联系时，我们如何收集和使用个人信息。",privacyS1Kicker:"收集",privacyS2Kicker:"用途",privacyS3Kicker:"法律依据",privacyS4Kicker:"服务商",privacyS5Kicker:"保存期限",privacyS6Kicker:"你的权利",privacyS7Kicker:"追踪技术",privacyS8Kicker:"更新",privacyS9Kicker:"联系",privacyS1Title:"我们收集哪些信息",privacyS1Lead:"使用联系表单时，我们可能收集以下信息：",privacyS1Item1:"姓名",privacyS1Item2:"电子邮箱",privacyS1Item3:"留言内容",privacyS1Item4:"你主动提供的其他信息",privacyS1Body:"为保障网站安全和正常运行，我们也可能收集少量技术信息，包括 IP 地址、浏览器类型、设备信息及基本服务器日志。",privacyS2Title:"信息用途",privacyS2Lead:"你提供的信息仅用于以下目的：",privacyS2Item1:"回复留言",privacyS2Item2:"讨论潜在项目或合作",privacyS2Item3:"介绍我们的服务",privacyS2Item4:"维护网站的基本功能与安全",privacyS2Body:"我们不会出于营销目的出售、出租或向第三方分享你的个人信息。",privacyS3Title:"处理信息的法律依据",privacyS3Body1:"我们处理表单信息是为了回复咨询，并在适用时为建立业务关系或签订合同做准备。",privacyS3Body2:"为保障网站安全、性能和可靠性，我们可能基于合法利益处理技术信息。",privacyS4Title:"第三方服务",privacyS4Lead:"我们可能使用以下可信的第三方服务来运营和维护网站：",privacyS4Item1:"Vercel（网站托管）",privacyS4Item2:"Resend（表单邮件发送）",privacyS4Body1:"服务商仅在提供服务所必需的范围内处理有限的信息。",privacyS4Body2:"我们通过 Vercel Web Analytics 统计访问量、来源、设备类型和所在国家，并通过 Vercel Speed Insights 衡量加载和交互性能。这些工具不使用分析类 Cookie。表单内容不会发送至分析服务，统计前会移除网址中的查询参数和片段。",privacyS5Title:"数据保存期限",privacyS5Body1:"表单消息仅在回复咨询、跟进潜在合作和保留业务记录所合理需要的期限内保存。",privacyS5Body2:"不再需要的信息将在合理期限内删除。",privacyS6Title:"你的权利",privacyS6Lead:"如果你位于欧盟，根据《通用数据保护条例》（GDPR），你享有以下权利：",privacyS6Item1:"访问个人数据",privacyS6Item2:"更正不准确的信息",privacyS6Item3:"请求删除个人数据",privacyS6Item4:"限制或反对处理个人数据",privacyS6Item5:"请求获取个人数据副本",privacyS6Body1:"如需行使上述权利，请联系：",privacyS6Body2:"你也可以向当地数据保护机构投诉。",privacyS7Title:"Cookie",privacyS7Body1:"网站可能使用保障基本功能和安全所必需的 Cookie 或类似技术。",privacyS7Body2:"邮件服务商接受表单请求后，服务器日志只记录该事件，不记录留言、姓名、邮箱或电话号码。这些记录与网站访问统计相互独立。",privacyS8Title:"政策变更",privacyS8Body1:"本隐私政策可能不定期更新。",privacyS8Body2:"本页将始终提供最新版本。",privacyS9Title:"联系我们",privacyS9Body1:"如对隐私政策或个人信息的处理方式有疑问，请联系：",privacyS9EmailLabel:"邮箱："},progressAndCases:{footerPage:"更多案例",waitForIt:"(AI 驱动)",mobileAboutTitle:"更多案例",introKicker:"爆款内容工作室",secondStoryKicker:"光镜",introYear:"2026–",introTitleLine1:"内容制作",introTitleLine2:"管理平台",introBody:"团队可以把收藏的帖子转化为商品推广方案。创作者能分析热门内容、排期、分派任务并快速查找商品素材，还能借助 AI 模板，把商品图制作成宣传海报和短视频。（持续更新中）"},aiSystem:{projectFooter:"全球 AI 运营",projectHeroKicker:"AI 建站 / 商品上架 / 广告投放 / 店铺运营 / AI 智能体 / 创意素材 / 定价 / 活动执行 / 送检与质检报告 / 邮件营销 / 主题定制 / 策划 / 物流",projectExploreLink:"浏览作品",projectHeroTitleLine1:"AI 增长",projectHeroTitleLine2:"引擎",swagPitchKicker:"AI 电商生态",swagPitchIntro:"创作者和品牌可以在同一个平台开展全球业务。AI 协助建站、选品、制作内容、投放广告、运营店铺、接待顾客和安排跨境物流。",swagMobileKicker:"更多 AI 工具",swagMobileIntro:"通过 AI 看板跟踪店铺表现，运行智能体工作流，提交商品送检并获取质检报告，调研新市场，通过云仓管理跨境配送。",swagMobileTitleLine1:"更多 AI",swagMobileTitleLine2:"运营流程",projectExplorePrevious:"首页",swagMobileChapter1Title:`AI
建站与主题`,swagMobileChapter1Body:"用 AI 快速搭建品牌网店，选择适合的主题，打造独特的店铺风格。",swagMobileChapter2Title:`AI
图像生成`,swagMobileChapter2Body:"一键生成和编辑风格统一的白底商品图，从多个角度展示商品细节。",swagMobileChapter3Title:`AI 上架与
本地定价`,swagMobileChapter3Body:"用 AI 选品并上架，针对不同市场调整商品描述和价格。",swagMobileChapter4Title:`AI
广告投放`,swagMobileChapter4Body:"用 AI 规划广告活动、分配预算、制作素材和撰写文案。根据投放数据调整策略，提高转化率。",swagMobileChapter5Title:`AI 邮件客服
与营销模板`,swagMobileChapter5Body:"用 AI 快速回复顾客咨询，利用模板制作新品发布、购物车提醒和到货通知邮件。",swagMobileChapter6Title:`AI
图像生成`,swagMobileChapter6Body:"一键生成和编辑风格统一的白底商品图，从多个角度展示商品细节。"},projectMmhc:{projectFooter:"HOOOD",projectHeroKicker:"AI 运营平台 / 用户体验策略 / 达人店铺推广",projectHeroTitleAccent:"(AI)",projectOverviewKicker:"项目概览",projectOverviewLead:"HOOOD 让全球创作者拥有自己的独立店铺，用 AI 运营，直接对接中国供应商。从开店、选品、上架，到内容制作、营销和销售分析，创作者可以在一个平台完成日常工作，把内容转化为收入。",projectExploreLink:"浏览作品",projectHeroTitleLine1:"达人",projectHeroTitleLine2:"分销",projectHeroTitleLine3:"系统",projectStatLabel1:"项目定位",projectStatValue1:"面向全球创作者的分销系统",projectStatLabel2:"发展目标",projectStatValue2:"公开平台规则，让贡献者分享收益，并逐步邀请达人参与治理。通过达人内容、粉丝认同与传播，让消费者理解潮流单品的溢价。",projectDetailLabel1:"业务范围",projectDetailValue1:"独立店铺、AI 助手、图像与视频生成、智能选品和上架、运营分析、数据看板、供应链管理、全球推广和佣金结算。",projectDetailLabel2:"核心理念",projectDetailValue2:"让每位创作者都能获得收入。",swagProblemHeading1:"行业现状",swagProblemHeading2:"与思考",swagProblemTitle:"让影响力转化为收入",swagProblemBody:"创作者已拥有自己的受众。AI 能协助开店、选品、制作内容和接待顾客。随着中国供应商走向海外，创作者也能让店铺直接对接这些供应链。",swagSolutionTitle:"从运营数据中发现机会",swagSolutionBody:"随着更多创作者开始经营店铺，HOOOD 正在积累运营数据，从实际经营中发现新的商业机会。",swagOpportunityTitle:"海外市场的机会",swagOpportunityBody:"海外内容创作者仍缺少可自主运营的店铺，也难以打通销售、履约和结算流程。市场反馈将帮助团队判断这一需求的规模。",swagMobileKicker:"AI 内容生成展示",swagMobileIntro:"",swagMobileConclusionKicker:"00",swagMobileTitleLine1:"AI 生成",swagMobileTitleLine2:"达人穿搭",creatorCasesKicker:"案例研究",creatorCasesTitleLine1:"精选达人",creatorCasesTitleLine2:"案例展示",projectExplorePrevious:"全球 AI 运营",projectExploreNext:"PSYLOS1",projectModule1TitleLine1:"HOOOD",projectModule1TitleLine2:"增长计划",projectModule1Item1Title:"与达人共同验证模式",projectModule1Item1Body:"HOOOD 已签约并协助 100 位达人入驻。团队正与北美达人一起开展为期一个月的店铺运营测试。",projectModule1Item2Title:"自动化开店与运营",projectModule1Item2Body:"试点验证后，HOOOD 将进一步自动化开店和运营流程，目标是支持 500 家达人店铺。",projectModule1Item3Title:"通过达人推荐扩大规模",projectModule1Item3Body:"鼓励达人邀请更多创作者加入，将店铺数量拓展到 5,000 家。",projectModule1Item4Title:"拓展新市场和新品类",projectModule1Item4Body:"通过进入更多市场、增加商品品类，HOOOD 计划将达人店铺扩展到 50,000 家。"}};const m={home:["COSMIK TALENTER GROUP｜品牌出海与数字体验","探索全球品牌、AI 运营、达人分销与跨境零售项目。"],contact:["联系我们","与我们聊聊项目和合作。"],privacy:["隐私政策","了解网站如何处理个人信息。"],aiSystem:["全球 AI 运营","用 AI 管理店铺、商品与广告投放。"],projectMmhc:["HOOOD｜达人分销系统","为全球创作者提供独立店铺、AI 运营和中国供应链服务。"],hoood:["PSYLOS1｜全球潮流服饰平台","帮助新锐潮牌进入海外市场。"],progressAndCases:["更多案例","探索爆款内容工作室、MA WORLD 与光镜。"]},y=new Map(Object.entries({"Independent retail / Supply chain / Overseas marketing":"独立零售 / 供应链 / 海外营销",GLOBAL:"全球",STREETWEAR:"潮流服饰",PLATFORM:"平台","User Voting >":"用户投票 >","HOOD: From Content to Purchase >":"HOOD：从内容到购买 >",Overview:"项目概览","PSYLOS1 helps emerging streetwear brands enter overseas markets. It starts with a signature piece and works with local creators and media to show how people wear it. Shoppers can buy the piece through the PSYLOS1 store, while wholesale partners bring it to local retailers.":"PSYLOS1 帮助新锐潮牌进入海外市场。团队从一件代表单品入手，邀请当地创作者和媒体展示穿搭。消费者可在品牌集合店直接购买，批发伙伴则将商品带到当地零售店。",Positioning:"项目定位","Brand development and overseas retail for emerging streetwear labels.":"为新锐潮牌提供品牌发展与海外零售服务。","Market focus":"目标市场","North American streetwear is the starting point for international expansion.":"从北美街头潮流市场起步，逐步走向全球。",Scope:"业务范围","Independent retail, overseas content and advertising, brand supply and fulfilment.":"独立零售、海外内容与广告投放、品牌供货和订单履约。","For shoppers":"消费者体验","Distinctive designs at accessible prices, discovered through styling stories and the communities that share them.":"通过穿搭故事和社群分享，发现价格亲民、设计独特的单品。","PSYLOS1 / Storefront":"PSYLOS1 / 在线商店","Open PSYLOS1 store ↗":"进入 PSYLOS1 商店 ↗","Product catalog":"商品目录","Categories & tags":"分类与标签","Catalog & Tags Demo":"目录标签演示",Mobile:"移动端","Most Loved":"人气单品","Snap & Scan":"拍照识别","Brand directory":"品牌目录","Overseas marketing":"海外营销","Overseas content":"海外内容","and advertising":"与广告投放","Local creators introduce a piece through styling. Paid campaigns carry the collection to new audiences and lead shoppers back to the store.":"当地创作者用穿搭介绍单品，付费推广让更多人发现整个系列。","Organic social":"自然传播","75,644 likes · 55 comments":"75,644 次点赞 · 55 条评论","Snapshot · 13 Dec 2026":"数据截至 2026 年 12 月 13 日","Open post ↗":"查看帖子 ↗","10,598 likes · 26 comments":"10,598 次点赞 · 26 条评论","20,632 likes · 44 comments":"20,632 次点赞 · 44 条评论","Paid promotion":"付费推广","247,951 views":"247,951 次浏览","178 saves · 0 comments":"178 次收藏 · 0 条评论","Open Pin ↗":"查看图片 ↗",Storefront:"在线商店","Dolly Bae · Pink satin fang-heel":"Dolly Bae · 粉色缎面尖牙跟鞋","Open store ↗":"进入商店 ↗","Supply network":"供应网络","Brand supply":"品牌供货","and fulfilment":"与订单履约","Brand partners bring their products and supply networks. PSYLOS1 coordinates cross-border logistics so collections can reach customers overseas.":"品牌伙伴提供商品和供应网络，PSYLOS1 统筹跨境物流、支付和广告投放。","PSYLOS1 / Supply network":"PSYLOS1 / 供应网络","Platform overview":"平台概览","Brand partnerships":"品牌合作","Where brands come in":"品牌如何参与","Independent labels bring their products and existing supply networks to PSYLOS1.":"独立品牌带着自己的商品和现有供应网络入驻 PSYLOS1。","Partnership terms":"合作模式","Exclusive rights or semi-managed operations":"独家授权或半托管运营",Inventory:"库存","Brands can retain stock under the agreed terms.":"品牌可按协议自行保管库存。","Cross-border operations":"跨境运营","What PSYLOS1 handles":"PSYLOS1 的职责","PSYLOS1 pools services across brands so each label can reach overseas buyers through a shared operation.":"PSYLOS1 整合各品牌所需的服务，通过共享运营体系触达海外买家。",Logistics:"物流",Payments:"支付","Ad placement":"广告投放","Overseas distribution":"海外分销","Two routes to market":"两种销售渠道","Online retail":"线上零售","The independent store takes orders directly from shoppers.":"独立站直接接收消费者订单。",Wholesale:"批发","Wholesale partners purchase stock and distribute it through local channels.":"批发伙伴采购商品后，通过当地渠道分销。","Market outlook":"市场展望","Bringing independent labels to North America":"让独立品牌走进北美","PSYLOS1 starts with a signature piece. Local creators show shoppers how to wear it, while the online store and wholesale partners give emerging labels a way to reach buyers overseas.":"PSYLOS1 从代表单品切入，由当地创作者演示穿搭，再通过线上商店和批发伙伴帮助新锐品牌触达海外买家。","Pink Satin Fang-Heel":"粉色缎面尖牙跟鞋","MORE CASES":"更多案例","PROJECT PLAN":"项目计划","MA WORLD uses generative AI to curate stories and products inspired by East Asian underground subcultures. At its center are two virtual siblings, a brother and sister with distinct personalities, interests and ways of dressing. Their story unfolds on Instagram, where followers can discover products sold through the project's own online store. Once the team confirms that the stories attract an audience and lead to sales, it plans to explore brand partnerships, character merchandise, licensing and interactive entertainment.":"MA WORLD 以东亚地下亚文化为灵感，用生成式 AI 策划故事与商品。故事的主角是一对虚拟兄妹，他们的个性、爱好和穿衣风格各不相同。粉丝可以在 Instagram 追更，前往独立站购买故事里的商品。待内容吸引到稳定受众并带来销售后，团队计划探索品牌合作、角色周边、授权和互动娱乐。","Open MA WORLD >":"进入 MA WORLD >","Open INS · MAw0r1d >":"查看 Instagram · MAw0r1d >","Open INS · MA Wardrobe >":"查看 Instagram · MA Wardrobe >","Open Viral Content Studio >":"进入爆款内容工作室（需本地） >","View Feature Examples >":"查看功能示例 >","(IN FOCUS)":"(聚焦)","A WORKSPACE FOR":"贯穿拍摄全程的","THE ENTIRE PHOTO SHOOT":"协作空间","Light Mirror brings photographers, stylists, and clients into one workspace. Before the shoot, the team can link visual references and wardrobe details to each shot. Afterward, photographers can compare edits side by side and send their picks to the client for review. Light Mirror saves the approved version for delivery, so the photographer can keep exploring other edits. (Ongoing improvements)":"光镜让摄影师、造型师和客户在同一空间协作。拍摄前，团队可为每个镜头关联参考图与服装细节。拍摄后，摄影师可并排比较不同修图版本，挑选后交给客户审核。系统会保留已确认的交付版本，摄影师也可以继续尝试其他方案。（持续更新中）","Open Light Mirror >":"进入光镜 >","Watch video >":"查看视频 >",CONTACT:"联系我们","Brand export":"品牌出海","Affiliate System":"达人分销系统","Influencer Affiliate System":"达人分销系统","Golf apparel brand":"高尔夫服饰品牌","AI Growth Engine":"AI 增长引擎","GLOBAL AI OPS":"全球 AI 运营","Viral Content Studio / MA WORLD / Light Mirror":"爆款内容工作室 / MA WORLD / 光镜","AI OPS":"AI 运营",ITERATION:"迭代","Open PARDX.AI website >":"访问 PARDX.AI 官网 >","LET'S":"聊聊",TALK:"合作","HELLO!":"你好！",PRIVACY:"隐私",POLICY:"政策",Scroll:"滚动","MAKE IDEALS COME TRUE":"让理想成真"}));for(const[u,v]of Object.entries(m)){const p=(g=window.SiteLocales.metadata)[u]??(g[u]={});p.zh=v}window.SiteContent.translations.en.hoood={projectFooter:"PSYLOS1"},window.SiteContent.translations.en.home.userDistribution="USER DISTRIBUTION!";const O="cosmik.language";window.SiteLocales.initialLanguage=()=>{const u=new URLSearchParams(location.search).get("lang");if(u==="zh"||u==="en"){try{localStorage.setItem(O,u)}catch{}return u}try{return localStorage.getItem(O)==="zh"?"zh":"en"}catch{return"en"}};const c=document.querySelector(".site-loader");function n(u){if(!c)return;const v=u==="zh"?"加载中":"Loading";c.lang=u,c.setAttribute("aria-label",v),c.querySelectorAll(".site-loader-label-base, .site-loader-label-layer").forEach(p=>{p.textContent!==v&&(p.textContent=v)})}window.SiteLocales.syncLoaderLabel=n;const t=new WeakMap;window.SiteLocales.translateLabels=u=>{n(u);const v=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let p=v.nextNode();p;p=v.nextNode()){if(t.has(p)&&(p.data=t.get(p),t.delete(p)),u!=="zh")continue;const w=y.get(p.data.trim().replace(/\s+/g," "));!w||p.parentElement.closest("script,style,svg,[data-i18n]")||(t.set(p,p.data),p.data=p.data.replace(/\S[\s\S]*\S|\S/,w))}document.querySelectorAll(".home-recognition-meta, .hero-subtitle").forEach(p=>{p.lang=u})};const I=document.querySelector('.language-option[data-lang="en"]');if(I){const u=I.cloneNode(!1);u.dataset.lang="zh",u.lang="zh-Hans",u.textContent="CN",u.setAttribute("aria-label","简体中文"),I.lang="en",I.after(u)}window.SiteLocales.remember=u=>{try{localStorage.setItem(O,u)}catch{}const v=new URL(location.href);v.searchParams.has("lang")&&(v.searchParams.set("lang",u),history.replaceState(history.state,"",v))}})(),(function(){const m="https://cosmictalenter.com",y=m+"/assets/og-image.jpg",O={"@type":"Person","@id":m+"/#person",name:"Claudiu Angheloni",url:m+"/",jobTitle:"Brand Designer, Product Designer and Creative Director",sameAs:["https://www.linkedin.com/in/claudiu-angheloni/","https://www.behance.net/claudiuangheloni"],knowsAbout:["Brand Design","Product Design","UI/UX Design","Visual Identity","Design Systems","Web Design","Creative Direction"]};function c(t,I="en"){const g=window.SiteLocales,u=m+(g?g.pathFor(t.path):t.path),v=t.bodyClass?.split(/\s+/).includes("project-page"),p=window.SiteLocales&&window.SiteLocales.metadata[t.route]?.[I],w=p?p[0]:t.title,T=p?p[1]:t.description,D={...O};t.route==="contact"&&delete D.sameAs;const Y={"@context":"https://schema.org","@graph":[D,{"@type":t.route==="contact"?"ContactPage":"WebPage","@id":u+"#webpage",url:u,name:w,description:T,inLanguage:I,about:{"@id":O["@id"]},...v?{mainEntity:{"@id":u+"#work"}}:{}}]};return v&&Y["@graph"].push({"@type":"CreativeWork","@id":u+"#work",url:u,name:w.replace(/\s*\|\s*Claudiu Angheloni$/,""),description:T,creator:{"@id":O["@id"]},inLanguage:I}),{title:w,url:u,schema:Y,tags:{description:T,"og:title":w,"og:description":T,"og:url":u,"og:type":v?"article":"website","og:locale":"en_US","og:image":y,"twitter:title":w,"twitter:description":T,"twitter:image":y}}}function n(t,I=document.documentElement.lang||"en"){const g=c(t,I);document.title=g.title;let u=document.querySelector('link[rel="canonical"]');u||(u=document.createElement("link"),u.rel="canonical",document.head.appendChild(u)),u.href=g.url,window.SiteLocales&&["en","x-default"].forEach(p=>{let w=document.querySelector(`link[rel="alternate"][hreflang="${p}"]`);w||(w=document.createElement("link"),w.rel="alternate",w.hreflang=p,document.head.appendChild(w)),w.href=g.url});for(const[p,w]of Object.entries(g.tags)){const T=p.startsWith("og:")?"property":"name";let D=document.querySelector(`meta[${T}="${p}"]`);D||(D=document.createElement("meta"),D.setAttribute(T,p),document.head.appendChild(D)),D.setAttribute("content",w)}let v=document.getElementById("site-structured-data");v||(document.querySelectorAll('script[type="application/ld+json"]').forEach(p=>p.remove()),v=document.createElement("script"),v.id="site-structured-data",v.type="application/ld+json",document.head.appendChild(v)),v.textContent=JSON.stringify(g.schema)}window.SiteSeo={getMetadata:c,apply:n}})(),(function(){function m(g){return Object.fromEntries(Object.entries(g).map(([u,v])=>[u,{id:u,path:v.path||`/${u}.html`,aliases:Array.isArray(v.aliases)&&v.aliases.length?v.aliases:[`/${u}.html`]}]))}let y=null;function O(g){return typeof g!="string"||g.indexOf("--project-glitch-image")!==-1&&(g=g.replace(/style="([^"]*)"/gi,(u,v)=>{const p=v.match(/--project-glitch-image:\s*url\(([^)]*)\)/i);if(!p)return u;let w=p[1].trim();if(w=w.replace(/^(?:&#0*39;|&#x0*27;|&apos;|&quot;|['"])/i,""),w=w.replace(/(?:&#0*39;|&#x0*27;|&apos;|&quot;|['"])$/i,""),w=w.trim(),!w)return u;const T=v.replace(/--project-glitch-image:\s*url\([^)]*\)/i,"--project-glitch-image: none");return'data-lazy-glitch="'+w.replace(/"/g,"&quot;")+'" style="'+T+'"'})),g}let c;function n(g){c?.();const u=g.querySelectorAll("video[data-lazy-play]");if(!u.length)return;const v=new Set,p=new Set(u),w=Y=>{v.has(Y)&&!document.hidden?p.delete(Y)&&Y.play().catch(()=>{}):Y.paused||(p.add(Y),Y.pause())},T=new IntersectionObserver(Y=>{for(const{target:M,isIntersecting:U}of Y)U?v.add(M):v.delete(M),w(M)});u.forEach(Y=>T.observe(Y));const D=()=>u.forEach(w);document.addEventListener("visibilitychange",D),c=()=>{T.disconnect(),document.removeEventListener("visibilitychange",D),u.forEach(Y=>Y.pause()),c=null}}function t(g){if(y&&(y.disconnect(),y=null),!g)return;const u=g.querySelectorAll("[data-lazy-src], [data-lazy-glitch], [data-lazy-poster]");if(!u.length)return;const v=p=>{p.dataset.lazyPoster&&(p.poster=p.dataset.lazyPoster,delete p.dataset.lazyPoster);const w=p.getAttribute("data-lazy-src");w&&(p.setAttribute("src",w),p.removeAttribute("data-lazy-src"));const T=p.getAttribute("data-lazy-glitch");if(T){p.style.setProperty("--project-glitch-image","url('"+T+"')"),p.removeAttribute("data-lazy-glitch");const D=p.querySelector("img[data-lazy-src]");D&&(D.setAttribute("src",D.getAttribute("data-lazy-src")),D.removeAttribute("data-lazy-src"),y&&y.unobserve(D))}};if(typeof IntersectionObserver!="function"){u.forEach(v);return}y=new IntersectionObserver((p,w)=>{p.forEach(T=>{T.isIntersecting&&(v(T.target),w.unobserve(T.target))})},{rootMargin:"360px 0px",threshold:0}),u.forEach(p=>y.observe(p))}function I({menuRouteIds:g,routeShell:u,pageRoot:v,pageStyleLink:p,metaDescriptionTag:w,metaThemeColorTag:T,globeRoot:D,starsCanvas:Y,uiState:M,routeTemplates:U,routeClassNames:pe,waitForWindowLoad:Z,withTimeout:le,getProjectScrollRoot:ne,bindContactForm:ue,bindTitleGlitch:de,prepareHomeTitleIntro:A,preparePageShellIntro:X,resetRouteBehaviors:G,scheduleProjectScrollIndicatorSetup:E,setupAboutFooterReveal:B,setupContactFooterReveal:ye,setupHomeMobileScrollState:te,setupProjectPullRefreshFallback:k,setupProjectFooterReveal:z,setupRevealBlocks:ie,suppressGridLinesFlashOnce:W,setupMobilePlanetHeroScroll:J,setLanguage:oe,setMenuState:h,updateActiveMenu:R,ensureHomeVisuals:F,getHomeVisuals:Q,finalizeSiteLoader:se}){const Ie=m(U),Ee=new Map,je=560,be=["privacy",...g];let re;const Me=1e3,Be=1600,e=360;let o=0,a=!1;const s=new Map,S=p.getAttribute("href")?document.createElement("link"):p;S.rel="stylesheet",S.removeAttribute("href"),p!==S&&p.sheet&&s.set(p.href,Promise.resolve(p));function L(d){if(s.has(d))return s.get(d);const b=document.createElement("link");b.rel="stylesheet",b.media="not all",b.fetchPriority="high",b.href=d;const V=new Promise(K=>{const we=Pe=>{window.clearTimeout(Se),b.onload=b.onerror=null,Pe||(s.delete(d),b.remove()),K(Pe?b:null)},Se=window.setTimeout(()=>we(!1),12e3);b.onload=()=>we(!0),b.onerror=()=>we(!1),document.head.append(b)});return s.set(d,V),V}async function q(d,b){if(!d)return S;const V=new URL(d,document.baseURI).href,K=await L(V);return K||b!==o?K:L(V)}function _(d){d!==p&&(p.media="not all",p.removeAttribute("id"),p===S&&p.remove(),d.isConnected||document.head.append(d),d.id="page-style",d.media="all",p=d)}const ge=document.querySelector(".site-loader");function ce(d){d!==document.body.classList.contains("route-loading")&&(document.body.classList.toggle("route-loading",d),v.setAttribute("aria-busy",String(d)),d?(ge.hidden=!1,ge.setAttribute("role","status"),ge.removeAttribute("aria-hidden")):se({revealing:!0}))}function he(){return typeof Q=="function"?Q():null}function Ae(d,b){const V=be.indexOf(d),K=be.indexOf(b);return V<0||K<0?null:K>V?"right":K<V?"left":null}function fe(d){const b=d||"/",K=b.replace(/\\/g,"/").split("/").filter(Boolean),we=K.length?`/${K[K.length-1]}`:"/";for(const Se of Object.values(Ie))if(Se.path.replace(/\.html$/,"")===b||Se.aliases.includes(b)||Se.aliases.includes(we))return Se;return Ie.home}function ve(d){const b=Array.isArray(d.aliases)?d.aliases.find(V=>/\.html$/i.test(V)):"";return window.location.protocol==="file:"?(b||d.path).replace(/^\//,""):window.SiteLocales?window.SiteLocales.pathFor(d.path):d.path}function Te(d){const b=U[d.id];return!!(b&&b.themeColor&&b.themeColor.toLowerCase()!=="#ffffff")}function Le(d){if(!d)return!1;const b=U[d.id];return!!(b&&/\bproject-page\b/.test(b.bodyClass||""))}function Ke(d){if(!M.route||M.route.id!=="home"||a&&!d)return;const b=ve(Ie.home),V=d?`${b}#portfolio`:b,K=`${window.location.pathname}${window.location.hash}`,we=V.startsWith("/")?V:`/${V}`;if(K===we){d&&(a=!1);return}window.history.replaceState({route:Ie.home.id,focus:d?"portfolio":"home"},"",V),d&&(a=!1)}function $e(){return fe(window.location.pathname).id==="home"&&window.location.hash==="#portfolio"}function qe(){return window.matchMedia&&!window.matchMedia("(min-width: 992px)").matches}function Ne(){return window.matchMedia&&!window.matchMedia("(min-width: 992px)").matches}function Re(){if(!Ne()||$e())return;const d=[document.scrollingElement,document.documentElement,document.body,document.querySelector(".project-scroll-shell"),document.querySelector(".about-scroll-shell"),document.querySelector(".page-shell")].filter(Boolean);window.scrollTo({top:0,left:0,behavior:"auto"}),d.forEach(b=>{typeof b.scrollTo=="function"?b.scrollTo({top:0,left:0,behavior:"auto"}):(b.scrollTop=0,b.scrollLeft=0)})}function Ze(){Ne()&&(Re(),requestAnimationFrame(()=>{Re(),requestAnimationFrame(Re)}),window.setTimeout(Re,80),window.setTimeout(Re,260),Z().then(Re))}function xe({behavior:d="smooth"}={}){const b=document.getElementById("portfolio");return b?(b.scrollIntoView({behavior:d,block:"start"}),M.route&&M.route.id==="home"&&Ke(!0),!0):!1}function Ue(d,{replace:b=!1}={}){const V=b?"replaceState":"pushState";return window.history[V]({route:d.id},"",ve(d)),_e(d,{pushState:!1})}function We({instant:d=!1}={}){const b=()=>{if(qe()&&xe()){h(!1);return}const V=he();V&&(V.focusProjects(),h(!1))};if(M.route&&M.route.id==="home"){b();return}h(!1,{instant:!0}),_e(Ie.home,{pushState:!0,intoPortfolioFocus:!0,instant:d}).then(V=>{if(!V||qe()&&xe())return;const K=he();K&&K.focusProjects({instant:!0})})}function Ye(d,b){if((d.getAttribute("href")||"")==="#portfolio")return!0;const K=fe(b.pathname);return b.origin===location.origin&&b.hash==="#portfolio"&&K.id==="home"}async function Ge(d){if(Ee.has(d.id))return Ee.get(d.id);const b=U[d.id];if(!b)throw new Error(`Missing template for route ${d.id}`);return Ee.set(d.id,b),b}function et(d){window.SiteAudio&&(window.SiteAudio.bindInteractiveSounds([".menu-trigger",".language-option",".menu-link",".home-mobile-cta",".home-mobile-project",".home-mobile-footer-social a",".home-mobile-footer-details a",".home-mobile-top"]),d==="home"&&window.SiteAudio.bindInteractiveSounds([".globe-action",".personal-star-button",".project-panel-close",".project-panel-cta"]),d==="contact"&&window.SiteAudio.bindInteractiveSounds([".contact-submit"]),(d==="progressAndCases"||Le({id:d}))&&window.SiteAudio.bindInteractiveSounds([".project-explore-link"]))}async function _e(d,b={}){const{pushState:V=!0,initial:K=!1,intoPortfolioFocus:we=!1,instant:Se=!1}=b,Pe=++o,Xe=d.id==="home",He=!1;if((Xe||Te(d)||He)&&typeof F=="function"&&(await F({globe:Xe||He}),Pe!==o))return!1;const r=await Ge(d);if(Pe!==o)return!1;if(K&&Le(d)){const x=ve(d);if(window.location.protocol!=="file:"&&window.location.pathname!==x)return window.location.replace(x),!1}const l=he(),f=M.route?M.route.id:null,C=q(r.pageStyle,Pe),$=!K&&f==="home"&&document.body.classList.contains("home-projects-focus");window.clearTimeout(re),["route-leaving","route-pan-exit-left","route-pan-exit-right","route-pan-entering-from-right","route-pan-entering-from-left"].forEach(x=>{document.body.classList.remove(x)});const H=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,ae=f&&f!==d.id?Ae(f,d.id):null,ee=!K&&!Se&&f&&f!==d.id&&!($&&ae===null)&&!Ne()&&!H;if($&&Le(d)&&ae&&!Ne()&&!H&&l&&typeof l.closeProjectPanel=="function"&&(l.closeProjectPanel(),await new Promise(x=>window.setTimeout(x,e)),Pe!==o))return!1;let j=null;if(ee){if(j=ae,j){l&&typeof l.setRouteStarfieldAnchor=="function"&&l.setRouteStarfieldAnchor(we?"portfolio":d.id,{animate:!0});const x=j==="right"?"route-pan-exit-left":"route-pan-exit-right";if(document.body.classList.add(x),D&&(D.style.opacity="0"),await new Promise(me=>window.setTimeout(me,Me)),Pe!==o)return!1}else if(document.body.classList.add("route-leaving"),await new Promise(x=>window.setTimeout(x,je)),Pe!==o)return!1}const P=!K&&window.setTimeout(()=>{Pe===o&&ce(!0)},ee?0:150),N=await C;if(window.clearTimeout(P),Pe!==o)return!1;if(!N)return document.body.classList.remove("route-leaving","route-pan-exit-left","route-pan-exit-right"),f&&(window.history.replaceState({route:f},"",ve(M.route)),D&&f==="home"&&(D.style.opacity="1"),l?.setRouteStarfieldAnchor?.(f,{animate:!1})),ce(!1),!1;if(document.body.classList.remove("route-leaving","about-footer-visible","project-footer-visible"),G(),_(N),ce(!1),u.innerHTML=r.shell,(!K||v.dataset.prerendered!==d.id||r.localizedPages?.[M.lang])&&(v.innerHTML=O(r.localizedPages?.[M.lang]??r.page),delete v.dataset.prerendered),n(v),t(v),document.title=r.title,window.SiteSeo&&window.SiteSeo.apply(r,M.lang),!window.SiteSeo&&w&&r.description&&w.setAttribute("content",r.description),T&&r.themeColor&&T.setAttribute("content",r.themeColor),pe.forEach(x=>document.body.classList.remove(x)),r.bodyClass.split(/\s+/).filter(Boolean).forEach(x=>{document.body.classList.add(x)}),j){const x=j==="right"?"route-pan-exit-left":"route-pan-exit-right";document.body.classList.remove(x);const me=j==="right"?"route-pan-entering-from-right":"route-pan-entering-from-left";document.body.classList.add(me),re=window.setTimeout(()=>document.body.classList.remove(me),Be+100)}if(He?document.body.classList.add("mobile-hero-zone"):document.body.classList.remove("mobile-hero-zone"),M.route=d,R(d.id),oe(M.lang),h(!1,{instant:!0}),D&&(D.style.pointerEvents=Xe||He?"auto":"none"),Y&&(Y.style.pointerEvents="none"),et(d.id),Xe?(K||W(),d.id==="home"?A(we?{delayed:!0}:{delayed:$}):j||X(),l&&(l.show(!0,{animateFromFocus:d.id==="home"&&$}),!j&&typeof l.setRouteStarfieldAnchor=="function"&&l.setRouteStarfieldAnchor(d.id,{animate:!K})),d.id==="home"&&de(),ie(),typeof te=="function"&&te()):(l&&(He?l.show(!0,{animateFromFocus:!1}):l.show(!1,{keepStars:Te(d)}),!j&&typeof l.setRouteStarfieldAnchor=="function"&&l.setRouteStarfieldAnchor(d.id,{animate:!K})),He&&!K&&W(),!document.body.classList.contains("about-page")&&!(Le(d)&&j)&&X(),ie(),document.body.classList.contains("about-page")&&(B(),E()),Le(d)&&(z(),E(),typeof k=="function"&&k()),d.id==="contact"&&(ue(),E(),ye()),typeof te=="function"&&te(),He&&typeof J=="function"&&J(d.id)),!K&&V&&window.history.pushState({route:d.id},"",ve(d)),document.body.classList.contains("about-page")){const x=document.querySelector(".about-scroll-shell");window.scrollTo({top:0,left:0,behavior:"auto"}),x&&(x.scrollTop=0);const me=Date.now()+400,ke=()=>{document.body.classList.contains("about-page")&&(x&&x.scrollTop!==0&&(x.scrollTop=0),Date.now()<me&&requestAnimationFrame(ke))};requestAnimationFrame(ke)}else if(Le(d)){const x=ne();x&&typeof x.scrollTo=="function"?x.scrollTo({top:0,left:0,behavior:"auto"}):x?x.scrollTop=0:window.scrollTo({top:0,left:0,behavior:"auto"})}else window.scrollTo({top:0,left:0,behavior:"auto"});if(K){const x=d.id==="home"&&$e()?`${ve(d)}#portfolio`:ve(d);window.history.replaceState({route:d.id},"",x)}return window.dispatchEvent(new CustomEvent("site:route-ready",{detail:{path:ve(d)}})),!0}function nt(d){const b=d.target.closest("a[href]");if(!b||b.hasAttribute("data-native-link")||b.target&&b.target!=="_self")return;const V=b.getAttribute("href")||"",K=new URL(b.href,window.location.href);if(Ye(b,K)){d.preventDefault(),We();return}if(V.startsWith("#")||K.origin!==window.location.origin||K.hash&&!b.dataset.routeLink)return;const we=fe(K.pathname);if(Ie[we.id]){if(d.preventDefault(),M.route&&we.id===M.route.id&&fe(location.pathname).id===we.id){if(we.id==="home"&&document.body.classList.contains("home-projects-focus")){const Se=he();Se&&Se.returnToHome(),h(!1);return}h(!1);return}h(!1,{instant:!0}),Ue(we)}}function ct(d){const b=he();if(d.id!=="home"){const V=Se=>document.fonts&&typeof document.fonts.load=="function"?document.fonts.load(Se).catch(()=>{}):Promise.resolve(),K=['500 1em "Barlow Condensed"','600 1em "Barlow Condensed"'];return le(Promise.all(K.map(V)),450,()=>{}).then(()=>{typeof se=="function"?se({hideImmediately:!0}):(document.body.classList.remove("is-loading"),document.body.classList.remove("is-revealing"),document.body.classList.add("is-ready")),b&&b.show(!1,{keepStars:Te(d)})}).then(()=>{!window.SiteAudio||!(typeof window.SiteAudio.shouldRestoreAmbient=="function"&&window.SiteAudio.shouldRestoreAmbient())||(typeof window.SiteAudio.restoreAmbient=="function"?window.SiteAudio.restoreAmbient():typeof window.SiteAudio.startAmbient=="function"&&window.SiteAudio.startAmbient(),typeof window.SiteAudio.prime=="function"&&window.SiteAudio.prime())})}return(b?.ready||Promise.resolve()).then(()=>{const V=Math.max(420-performance.now(),0);return new Promise(K=>{window.setTimeout(()=>{typeof se=="function"?se({revealing:!0,markReady:!1,clearLoading:!1}):document.body.classList.add("is-revealing"),b&&b.show(!0),window.setTimeout(()=>{typeof se=="function"?se({revealing:!0}):(document.body.classList.add("is-ready"),document.body.classList.remove("is-loading")),window.SiteAudio&&(typeof window.SiteAudio.startAmbient=="function"&&window.SiteAudio.startAmbient(),typeof window.SiteAudio.prime=="function"&&window.SiteAudio.prime()),K()},340)},V)})})}function ot(){document.addEventListener("click",nt)}function at(){window.addEventListener("popstate",()=>{const d=fe(window.location.pathname),b=Le(M.route),V=d,K=V.id==="home"&&($e()||b);_e(V,{pushState:!1,intoPortfolioFocus:K}).then(we=>{if(we&&K){if(qe()&&xe({behavior:"auto"}))return;const Se=he();Se&&Se.focusProjects({instant:!0,motionDelay:0})}})})}function it(){if(!window.matchMedia)return;const d=window.matchMedia("(min-width: 992px)");let b=d.matches;const V=()=>{const K=d.matches;K===b||(b=K,!(M.route&&M.route.id==="home"&&($e()||document.body.classList.contains("home-projects-focus"))))||We({instant:!0})};window.addEventListener("resize",V,{passive:!0}),typeof d.addEventListener=="function"?d.addEventListener("change",V):typeof d.addListener=="function"&&d.addListener(V)}function lt(){it();const d=fe(window.location.pathname);return M.initialRoute=d,a=$e(),_e(d,{pushState:!1,initial:!0}).then(()=>ct(d)).then(()=>{if($e()||Ze(),$e()){if(qe()&&xe({behavior:"auto"}))return;const b=he();b&&b.focusProjects()}return d})}return{bindDocumentNavigation:ot,bindHistoryNavigation:at,initialize:lt,navigateToRoute:Ue,normalizePath:fe,syncHomePortfolioUrl:Ke}}window.SiteRouter={preparePageHtml:O,create:I}})(),customElements.define("creator-directory",class extends HTMLElement{connectedCallback(){const m=document.querySelector(".grid-lines"),y=this.querySelector("iframe");if(!m||!y)return;const O=new AbortController,{signal:c}=O,n=()=>{const u=y.contentDocument?.querySelector(".table-frame");if(!u)return;const v=u.getBoundingClientRect(),p=y.getBoundingClientRect(),w=m.getBoundingClientRect();for(const T of["top","bottom","left","right"]){const D=T==="top"||T==="bottom"?"y":"x";m.style.setProperty(`--table-${T}`,`${p[D]+v[T]-w[D]}px`)}},t=new ResizeObserver(n),I=new IntersectionObserver(([u])=>{u.isIntersecting?(n(),window.addEventListener("scroll",n,{capture:!0,passive:!0,signal:c})):(window.removeEventListener("scroll",n,!0),g())});function g(){for(const u of["top","bottom","left","right"])m.style.removeProperty(`--table-${u}`)}y.addEventListener("load",n,{signal:c}),t.observe(y),I.observe(y),this.cleanup=()=>{O.abort(),I.disconnect(),t.disconnect(),g()}}disconnectedCallback(){this.cleanup?.()}}),customElements.define("creator-store-viewport",class extends HTMLElement{connectedCallback(){this.onStoreReady=y=>{const O=this.querySelector("iframe");y.data!=="hoood:phone-gestures-ready"||!O?.src||y.source!==O.contentWindow||y.origin!==new URL(O.src).origin||y.source.postMessage("hoood:enable-phone-gestures",y.origin)},window.addEventListener("message",this.onStoreReady);const m=this.querySelector("iframe");m?.src&&m.contentWindow?.postMessage("hoood:enable-phone-gestures",new URL(m.src).origin),this.observer=new ResizeObserver(([y])=>{const{width:O,height:c}=y.contentRect;if(!O||!c)return;const n=390,t=O/n;this.style.setProperty("--store-width",`${n}px`),this.style.setProperty("--store-height",`${c/t}px`),this.style.setProperty("--store-scale",t)}),this.observer.observe(this)}disconnectedCallback(){window.removeEventListener("message",this.onStoreReady),this.observer.disconnect()}});const galleryMounts=new IntersectionObserver(m=>{for(const{target:y,isIntersecting:O}of m)!O||!y.isConnected||(galleryMounts.unobserve(y),y.mount())},{rootMargin:"480px 0px"});function defineGallery(m,y){customElements.define(m,class extends HTMLElement{connectedCallback(){galleryMounts.observe(this)}async mount(){const O=await y();this.isConnected&&!this.root&&(this.root=O(this))}disconnectedCallback(){galleryMounts.unobserve(this),this.root?.unmount(),this.root=null}})}defineGallery("creator-photo-gallery",async()=>(await import("/assets/accordion-gallery/gallery.js")).mountCreatorGallery),defineGallery("ai-card-stack",async()=>(await import("/assets/card-swap/stack.js")).mountCardStack);const routeShell=document.getElementById("route-shell"),pageRoot=document.getElementById("page-root"),pageStyleLink=document.getElementById("page-style"),metaDescriptionTag=document.getElementById("meta-description"),metaThemeColorTag=document.getElementById("meta-theme-color"),menuTrigger=document.querySelector(".menu-trigger"),menuPanel=document.querySelector(".menu-panel"),menuRouteIds=Array.from(document.querySelectorAll(".menu-nav [data-route-link]"),m=>m.dataset.routeLink),uiInner=document.querySelector(".ui-inner"),languageOptions=Array.from(document.querySelectorAll(".language-option")),starsCanvas=document.getElementById("stars"),starsContext=starsCanvas?starsCanvas.getContext("2d"):null,globeRoot=document.getElementById("globe-root"),reducedMotionQuery=typeof window.matchMedia=="function"?window.matchMedia("(prefers-reduced-motion: reduce)"):null,MENU_CLOSE_DURATION=520,MENU_HOME_REVEAL_DELAY=180,HOME_PIXEL_RATIO_LIMIT=1.5,RUNTIME_SCRIPT_VERSION="20261214-b1",CONTACT_EMAIL="claudiuangheloni@gmail.com",PLACEHOLDER_LINKS=new Set(["https://facebook.com/","https://www.facebook.com/","https://upwork.com/","https://www.upwork.com/","https://linkedin.com/","https://www.linkedin.com/","https://behance.net/","https://www.behance.net/"]);"scrollRestoration"in window.history&&(window.history.scrollRestoration="manual");const MENU_FOCUSABLE_SELECTOR=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])","[tabindex]:not([tabindex='-1'])"].join(", "),PROTECTED_MEDIA_SELECTOR=["img","video","canvas","svg",".project-glitch-media",".project-panel-media-layer",".project-panel-media-screen",".project-panel-media-glitch",".project-panel-media-fracture"].join(", "),uiState={lang:window.SiteLocales.initialLanguage(),route:null,initialRoute:null};window.SiteLocales.syncLoaderLabel(uiState.lang);const siteContent=window.SiteContent||{},translations=siteContent.translations||{},portfolioPins=Array.isArray(siteContent.portfolioPins)?siteContent.portfolioPins:[],portfolioProjectDetails=siteContent.portfolioProjectDetails||{};function getProtectedMediaTarget(m){return!m||!(m instanceof Element)?null:m.closest(PROTECTED_MEDIA_SELECTOR)}function bindMediaProtection(){document.addEventListener("contextmenu",m=>{getProtectedMediaTarget(m.target)&&m.preventDefault()},{capture:!0}),document.addEventListener("dragstart",m=>{getProtectedMediaTarget(m.target)&&m.preventDefault()},{capture:!0})}function isPortfolioActive(){return!!(uiState.route&&(uiState.route.id==="portfolio"||uiState.route.id==="home"&&document.body.classList.contains("home-projects-focus")))}function getProjectPageShell(){return document.querySelector(".project-page .project-scroll-shell")||document.querySelector(".project-page .page-shell")||document.querySelector(".page-shell")}function getAboutPageShell(){return window.matchMedia&&window.matchMedia("(max-width: 700px)").matches?document.scrollingElement||document.documentElement:document.querySelector(".about-page .about-scroll-shell")||document.querySelector(".about-page .page-shell")||document.querySelector(".page-shell")}function getContactPageShell(){return document.scrollingElement||document.documentElement}const siteUtils=window.SiteUtils.create({uiInner,pageRoot,starsCanvas,starsContext,globeRoot,reducedMotionQuery,contactEmail:CONTACT_EMAIL,placeholderLinks:PLACEHOLDER_LINKS,menuFocusableSelector:MENU_FOCUSABLE_SELECTOR}),{captureProjectPanelFocus,configureExternalLinks,createHomeVisualFallback,finalizeSiteLoader,focusFirstProjectPanelElement,getActiveProjectPanel,getProjectPanelFocusableElements,isInternalUrl,isPlaceholderLink,loadScriptOnce,prefersReducedMotion,restoreProjectPanelFocus,setPlaceholderLinkState,setProjectPanelBackgroundInert,waitForWindowLoad,withTimeout}=siteUtils,siteShell=window.SiteShell.create({routeShell,pageRoot,menuTrigger,menuPanel,languageOptions,uiState,translations,menuFocusableSelector:MENU_FOCUSABLE_SELECTOR,menuCloseDuration:MENU_CLOSE_DURATION,menuHomeRevealDelay:MENU_HOME_REVEAL_DELAY,isPortfolioActive}),{bindLanguageOptions,bindMenuInteractions,getMenuFocusableElements,setLanguage,setMenuState,setProjectPanelCloseHandler,updateActiveMenu}=siteShell,sitePageBehaviors=window.SitePageBehaviors.create({getProjectPageShell,getAboutPageShell,getContactPageShell,waitForWindowLoad}),{bindContactForm,bindKeyboardScroll,bindTitleGlitch,getProjectScrollRoot,prepareExploreActionIntro,prepareHomeTitleIntro,preparePageShellIntro,resetRouteBehaviors,revealExploreActionIntro,revealHomeTitleIntro,scheduleProjectScrollIndicatorSetup,setupAboutFooterReveal,setupContactFooterReveal,setupHomeMobileScrollState,setupMobilePlanetHeroScroll,setupProjectFooterReveal,setupRevealBlocks,suppressGridLinesFlashOnce}=sitePageBehaviors;let homeVisuals=createHomeVisualFallback(),homeVisualsHydrated=!1,homeVisualsReadyPromise=null;const siteRouter=window.SiteRouter.create({menuRouteIds,routeShell,pageRoot,pageStyleLink,metaDescriptionTag,metaThemeColorTag,globeRoot,starsCanvas,uiState,routeTemplates:siteContent.routeTemplates||{},routeClassNames:["home-page","portfolio-page","about-page","about-theme-light","progress-and-cases-page","contact-page","project-page","project-page-dark","project-page-swag","project-page-mmhc","psy-project","privacy-page","legal-page"],waitForWindowLoad,withTimeout,configureExternalLinks,getProjectScrollRoot,bindContactForm,bindTitleGlitch,prepareHomeTitleIntro,preparePageShellIntro,resetRouteBehaviors,scheduleProjectScrollIndicatorSetup,setupAboutFooterReveal,setupContactFooterReveal,setupHomeMobileScrollState,setupMobilePlanetHeroScroll,setupProjectFooterReveal,setupRevealBlocks,suppressGridLinesFlashOnce,setLanguage,setMenuState,updateActiveMenu,ensureHomeVisuals:m=>ensureHomeVisualsReady(m),getHomeVisuals:()=>homeVisuals,finalizeSiteLoader}),{bindDocumentNavigation,bindHistoryNavigation,initialize,navigateToRoute,normalizePath,syncHomePortfolioUrl}=siteRouter;function createHomeVisualsInstance(){return!window.SiteHomeVisuals||typeof window.SiteHomeVisuals.create!="function"?createHomeVisualFallback():window.SiteHomeVisuals.create({menuRouteIds,createHomeVisualFallback,focusFirstProjectPanelElement,captureProjectPanelFocus,restoreProjectPanelFocus,isInternalUrl,isPlaceholderLink,setPlaceholderLinkState,setProjectPanelBackgroundInert,prefersReducedMotion,prepareExploreActionIntro,prepareHomeTitleIntro,revealExploreActionIntro,revealHomeTitleIntro,navigateToRoute,normalizePath,syncHomePortfolioUrl,updateActiveMenu,uiState,portfolioPins,portfolioProjectDetails,starsCanvas,starsContext,globeRoot,homePixelRatioLimit:HOME_PIXEL_RATIO_LIMIT,isPortfolioActive})}function wireProjectPanelCloseHandler(){setProjectPanelCloseHandler(()=>{homeVisuals.closeProjectPanel()})}function getRuntimeScriptPath(m){if(window.location.protocol==="file:")return m;const y=m.includes("?")?"&":"?";return`/${m.replace(/^\/+/,"")}${y}v=${RUNTIME_SCRIPT_VERSION}`}function ensureHomeVisualsReady({globe:m=!0}={}){return m?homeVisualsHydrated?m&&homeVisuals.ensureGlobeReady?homeVisuals.ensureGlobeReady().then(()=>homeVisuals):Promise.resolve(homeVisuals):homeVisualsReadyPromise?homeVisualsReadyPromise.then(y=>m&&y.ensureGlobeReady?y.ensureGlobeReady().then(()=>y):y):(homeVisualsReadyPromise=Promise.all([loadScriptOnce("/assets/cache-v1/df65e5cbe6c623810718/home.js"),loadScriptOnce(getRuntimeScriptPath("assets/cache-v1/6b1ab6a622c2884fd7e4/js/three.min.js"))]).then(()=>(homeVisuals.show(!1),homeVisuals=createHomeVisualsInstance(),homeVisualsHydrated=!0,wireProjectPanelCloseHandler(),m&&homeVisuals.ensureGlobeReady?homeVisuals.ensureGlobeReady():Promise.resolve())).then(()=>homeVisuals).catch(y=>(console.warn("Home visual runtime failed to load lazily.",y),homeVisuals=createHomeVisualFallback(),homeVisualsHydrated=!1,wireProjectPanelCloseHandler(),homeVisuals)).finally(()=>{homeVisualsReadyPromise=null}),homeVisualsReadyPromise):Promise.resolve(homeVisuals)}wireProjectPanelCloseHandler(),bindLanguageOptions(),bindMenuInteractions(),bindDocumentNavigation(),bindHistoryNavigation(),bindKeyboardScroll(),bindMediaProtection(),document.addEventListener("keydown",m=>{if(m.key==="Escape"){const y=document.querySelector(".project-panel.is-open .project-panel-close");if(y){y.click();return}if(uiState.route&&uiState.route.id==="home"&&document.body.classList.contains("home-projects-focus")&&!document.body.classList.contains("menu-open")&&homeVisuals.returnToHome()){m.preventDefault();return}}if(m.key==="Tab"){const y=getProjectPanelFocusableElements();if(y.length){const O=getActiveProjectPanel(),c=y[0],n=y[y.length-1],t=document.activeElement;if(m.shiftKey&&(t===c||!O?.contains(t))){m.preventDefault(),n.focus();return}if(!m.shiftKey&&(t===n||!O?.contains(t))){m.preventDefault(),c.focus();return}}}if(m.key==="Tab"&&document.body.classList.contains("menu-open")&&!document.body.classList.contains("menu-closing")){const y=[menuTrigger,...getMenuFocusableElements()],O=y[0],c=y[y.length-1];if(y.length&&O&&c){const n=document.activeElement;if(m.shiftKey&&(n===O||n===menuPanel)){m.preventDefault(),c.focus();return}if(!m.shiftKey&&(n===c||!menuPanel.contains(n))){m.preventDefault(),O.focus();return}}}m.key==="Escape"&&document.body.classList.contains("menu-open")&&setMenuState(!1)}),document.addEventListener("click",m=>{m.target.closest("[data-placeholder-link='true']")&&m.preventDefault()}),window.addEventListener("keydown",m=>{m.key==="Tab"&&document.body.classList.add("using-keyboard")},{passive:!0}),window.addEventListener("pointerdown",()=>{document.body.classList.remove("using-keyboard")},{passive:!0}),window.addEventListener("pointermove",()=>{document.body.classList.remove("pointer-idle"),document.body.classList.add("menu-hover-enabled")},{once:!0,passive:!0}),window.addEventListener("pageshow",m=>{m.persisted&&(suppressGridLinesFlashOnce(),window.dispatchEvent(new Event("resize")))});const initialRoute=normalizePath(window.location.pathname),initializeSite=initialRoute.id==="home"?ensureHomeVisualsReady().then(()=>initialize()):initialize(),initialLoaderFailsafeDelay=initialRoute.id==="home"?5200:2600,initialLoaderFailsafeId=window.setTimeout(()=>{finalizeSiteLoader({hideImmediately:!0})},initialLoaderFailsafeDelay);initializeSite.then(()=>{window.clearTimeout(initialLoaderFailsafeId)}).catch(()=>{window.clearTimeout(initialLoaderFailsafeId),finalizeSiteLoader({hideImmediately:!0})}),window.matchMedia("(max-width: 991px)").addEventListener("change",()=>{document.querySelector(".project-hero-responsive-video video")?.load()}),(()=>{var m=()=>{window.va||(window.va=function(...A){window.vaq||(window.vaq=[]),window.vaq.push(A)})},y="@vercel/analytics",O="2.0.1";function c(){return typeof window<"u"}function n(){try{let A="production";if(A==="development"||A==="test")return"development"}catch{}return"production"}function t(A="auto"){if(A==="auto"){window.vam=n();return}window.vam=A}function I(){return(c()?window.vam:n())||"production"}function g(){return I()==="development"}function u(A){return A.scriptSrc?p(A.scriptSrc):g()?"https://va.vercel-scripts.com/v1/script.debug.js":A.basePath?p(`${A.basePath}/insights/script.js`):"/_vercel/insights/script.js"}function v(A,X){var G;let E=A;if(X)try{E={...(G=JSON.parse(X))==null?void 0:G.analytics,...A}}catch{}t(E.mode);let B={sdkn:y+(E.framework?`/${E.framework}`:""),sdkv:O};return E.disableAutoTrack&&(B.disableAutoTrack="1"),E.viewEndpoint&&(B.viewEndpoint=p(E.viewEndpoint)),E.eventEndpoint&&(B.eventEndpoint=p(E.eventEndpoint)),E.sessionEndpoint&&(B.sessionEndpoint=p(E.sessionEndpoint)),g()&&E.debug===!1&&(B.debug="false"),E.dsn&&(B.dsn=E.dsn),E.endpoint?B.endpoint=E.endpoint:E.basePath&&(B.endpoint=p(`${E.basePath}/insights`)),{beforeSend:E.beforeSend,src:u(E),dataset:B}}function p(A){return A.startsWith("http://")||A.startsWith("https://")||A.startsWith("/")?A:`/${A}`}function w(A={debug:!0},X){var G;if(!c())return;let{beforeSend:E,src:B,dataset:ye}=v(A,X);if(m(),E&&((G=window.va)==null||G.call(window,"beforeSend",E)),document.head.querySelector(`script[src*="${B}"]`))return;let te=document.createElement("script");te.src=B;for(let[k,z]of Object.entries(ye))te.dataset[k]=z;te.defer=!0,te.onerror=()=>{let k=g()?"Please check if any ad blockers are enabled and try again.":"Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.";console.log(`[Vercel Web Analytics] Failed to load script from ${B}. ${k}`)},document.head.appendChild(te)}function T({route:A,path:X}){var G;(G=window.va)==null||G.call(window,"pageview",{route:A,path:X})}var D=()=>{window.si||(window.si=function(...A){window.siq=window.siq||[],window.siq.push(A)})},Y="@vercel/speed-insights",M="2.0.0";function U(){return typeof window<"u"}function pe(){try{let A="production";if(A==="development"||A==="test")return"development"}catch{}return"production"}function Z(){return pe()==="development"}function le(A){return A.scriptSrc?ue(A.scriptSrc):Z()?"https://va.vercel-scripts.com/v1/speed-insights/script.debug.js":A.dsn?"https://va.vercel-scripts.com/v1/speed-insights/script.js":A.basePath?ue(`${A.basePath}/speed-insights/script.js`):"/_vercel/speed-insights/script.js"}function ne(A,X){var G;let E=A;if(X)try{E={...(G=JSON.parse(X))==null?void 0:G.speedInsights,...A}}catch{}let B={sdkn:Y+(E.framework?`/${E.framework}`:""),sdkv:M};return E.sampleRate&&(B.sampleRate=E.sampleRate.toString()),E.route&&(B.route=E.route),Z()&&E.debug===!1&&(B.debug="false"),E.dsn&&(B.dsn=E.dsn),E.endpoint?B.endpoint=ue(E.endpoint):E.basePath&&(B.endpoint=ue(`${E.basePath}/speed-insights/vitals`)),{src:le(E),beforeSend:E.beforeSend,dataset:B}}function ue(A){return A.startsWith("http://")||A.startsWith("https://")||A.startsWith("/")?A:`/${A}`}function de(A={},X){var G;if(!U()||A.route===null)return null;D();let{beforeSend:E,src:B,dataset:ye}=ne(A,X);if(document.head.querySelector(`script[src*="${B}"]`))return null;E&&((G=window.si)==null||G.call(window,"beforeSend",E));let te=document.createElement("script");te.src=B,te.defer=!0;for(let[k,z]of Object.entries(ye))te.dataset[k]=z;return te.onerror=()=>{console.log(`[Vercel Speed Insights] Failed to load script from ${B}. Please check if any content blockers are enabled and try again.`)},document.head.appendChild(te),{setRoute:k=>{te.dataset.route=k??void 0}}}if(location.hostname==="claudiuangheloni.com"){let A=function(B){let ye=new URL(B.url,location.origin);return ye.search="",ye.hash="",{...B,url:ye.href}},X=function(B){!B||B===E||(E=B,T({path:B,route:B}),G&&G.setRoute(B))};w({mode:"production",debug:!1,disableAutoTrack:!0,beforeSend:A});let G=de({debug:!1,beforeSend:A}),E=null;window.addEventListener("site:route-ready",B=>X(B.detail.path)),window.addEventListener("load",()=>X(location.pathname),{once:!0})}})();
