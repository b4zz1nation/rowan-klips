// Rowan flies in, brings the case forward, then flips the lid open.
(() => {
  'use strict';
  const scene=document.getElementById('social-flight');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const use=ids=>ids.split(' ').map(id=>'<use href="#'+id+'"/>').join('');
  const ink='#40312f';
  const platforms=[
    {name:'Facebook',url:'https://www.facebook.com/rowanklips',color:'#1877f2',
      logo:'<path fill="#fff" d="M-8 32V5H-17V-6H-8V-14Q-8-31 15-27V-16Q4-18 4-11V-6H15L13 5H4V32Z"/>'},
    {name:'YouTube',color:'#ff3436',
      logo:'<rect x="-27" y="-19" width="54" height="38" rx="10" fill="#fff"/><path d="M-6-11L12 0-6 11Z" fill="#ff3436"/>'},
    {name:'TikTok',color:'#19171d',
      logo:'<use href="#note-shape" x="-3" y="-2" fill="#24f6ed"/><use href="#note-shape" x="3" y="2" fill="#ff2258"/><use href="#note-shape" fill="#fff"/>'}
  ];
  const rays=Array.from({length:16},(_,i)=>
    '<path transform="rotate('+22.5*i+')" d="M-10-91L0-'+(i%2?122:139)+' 10-91Z"/>'
  ).join('');
  function channel({name,url,color,logo},i){
    const tag=url?'a':'g';
    const attrs=url?'href="'+url+'" target="_blank" rel="noopener noreferrer"':
      'role="link" aria-disabled="true" tabindex="0"';
    const label=url?name+' · @rowanklips':name+' · Abangan';
    return `<${tag} class="social-account" ${attrs} aria-label="${label}"
        transform="translate(${(i-1)*291} -199)">
        <title>${label}</title>
        <g class="social-pop">
          <g class="social-rays" fill="#ffe378">
            <circle r="149" fill="url(#sun-glow)"/>
            <g transform="scale(1 .87)"><g class="sunbeams">${rays}</g></g>
            <path fill="#fffbd1" d="M-107-82l6 18 17 5-17 5-6 18-6-18-17-5 17-5ZM96-105l4 13 14 5-14 4-4 14-5-14-14-4 14-5Z"/>
          </g>
          <circle cy="7" r="102" fill="#301a21" opacity=".55"/>
          <circle class="social-ring" r="100" fill="#fff5ce" stroke="#382327" stroke-width="7"/>
          <image href="rowan-profile.png" x="-91" y="-91" width="182" height="182" clip-path="url(#avatar-circle)"/>
          <g transform="translate(75 69)">
            <circle cy="4" r="42" fill="#362626"/>
            <circle r="40" fill="${color}" stroke="#fff9dd" stroke-width="7"/>
            ${logo}
          </g>
        </g>
        <text y="154" text-anchor="middle" font-family="Trebuchet MS,Arial,sans-serif"
          font-weight="bold" font-size="39" fill="#fff8dc">${name}</text>
        <rect x="-124" y="-108" width="248" height="270" rx="36" fill="transparent"/>
      </${tag}>`;
  }

  scene.innerHTML=`
    <h2 class="visually-hidden">Sundan si Rowan!</h2>
    <svg viewBox="0 0 1440 1090" focusable="false" role="group" aria-label="Mga social media ni Rowan">
      <defs>
        <clipPath id="avatar-circle"><circle r="91"/></clipPath>
        <path id="note-shape" d="M1-25H11Q12-14 24-13V-4Q16-4 11-9V10A16 16 0 1 1-8-6V4A6.5 6.5 0 1 0 1 10Z"/>
        <radialGradient id="sun-glow"><stop offset=".5" stop-color="#ffcf27"/>
          <stop offset="1" stop-color="#ffb40d" stop-opacity="0"/></radialGradient>
        <linearGradient id="hide" x2="0" y2="1">
          <stop stop-color="#ffac58"/><stop offset=".46" stop-color="#dd6d3c"/><stop offset="1" stop-color="#a3452b"/>
        </linearGradient>
        <linearGradient id="lining" x2="0" y2="1">
          <stop stop-color="#532d33"/><stop offset=".55" stop-color="#773b39"/><stop offset="1" stop-color="#52282c"/>
        </linearGradient>
        <g id="case-corner" stroke="${ink}" stroke-width="8" stroke-linejoin="round">
          <path fill="#ffca60" d="M0 67V32Q0 0 33 0H72L69 18Q18 16 19 67Z"/>
          <path d="M10 42Q7 8 46 8" stroke="#fff5af" stroke-width="5" fill="none"/>
          <circle cx="54" cy="9" r="4" fill="${ink}" stroke="none"/>
        </g>
        <g id="case-clasp" stroke="${ink}" stroke-width="8">
          <rect x="-41" y="0" width="82" height="55" rx="10" fill="#ffbd4a"/>
          <rect x="-34" y="-12" width="68" height="43" rx="8" fill="#ffde78"/>
          <path d="M-22-2H20" stroke="#fffbc7" stroke-width="6"/>
          <circle cy="12" r="7" fill="${ink}" stroke="none"/>
        </g>
      </defs>
      <g id="sf-sky" aria-hidden="true">
        <g id="sf-wind" stroke="#d1ebff" stroke-width="8" stroke-linecap="round" fill="none">
          <path d="M-505-188l-118-64m31 47-73-37M493-108l136-47m8-30 58-21M-554 176l-126 62M526 200l106 58"/>
        </g>
        <path id="sf-trail" stroke="#c0ddff" stroke-width="9" stroke-dasharray="27 23" fill="none" stroke-linecap="round"/>
        <use id="sf-west" href="#cloud-shape"/>
        <use id="sf-east" href="#cloud-shape"/>
      </g>
      <g id="sf-arrival">
        <g aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
          <g id="sf-jet" stroke="${ink}" stroke-width="31">
            <path id="sf-keel" fill="#8db4f5"/>
            <path id="sf-far" fill="#c4daff"/>
            <path id="sf-fold" fill="#8db4f5" stroke-width="22"/>
            <path id="sf-near" fill="#fff"/>
          </g>
          <g id="sf-rider">
            <ellipse rx="154" ry="18" fill="#1c4489" opacity=".23"/>
            <g fill="none" stroke="${ink}" stroke-width="30">
              <path id="sf-leg0"/><path id="sf-leg1"/>
              <path id="sf-arm0"/><path id="sf-arm1"/>
            </g>
            <g transform="translate(-350 -1093)">${use('jacket collar pocket buttons')}</g>
            <g id="sf-head">
              <g transform="translate(-344 -633)">
                ${use('face cheeks hair face-outline')}
                <g id="sf-blink">
                  <g id="sf-gaze">${use('eye-left-ink eye-left-glint eye-right-ink eye-right-glint')}</g>
                  ${use('eyelid-left eyelid-right')}
                </g>
                ${use('brows mouth cap')}
              </g>
            </g>
          </g>
        </g>
        <g id="sf-case" stroke-linejoin="round" stroke-linecap="round">
          <g id="sf-lid">
            <g aria-hidden="true">
              <path d="M-106-422V-462Q-106-487-76-487H76Q106-487 106-462V-422" fill="none" stroke="${ink}" stroke-width="43"/>
              <path d="M-106-422V-462Q-106-487-76-487H76Q106-487 106-462V-422" fill="none" stroke="#a44d32" stroke-width="19"/>
              <path d="M-72-491H65" stroke="#ef9352" stroke-width="6"/>
              <path fill="url(#hide)" stroke="${ink}" stroke-width="16" d="M-480 4L-486-387Q-487-434-441-434Q0-441 439-434Q487-434 486-387L480 4Z"/>
              <path d="M-396-422Q-185-429 382-422" stroke="#ffca84" stroke-width="5" fill="none"/>
              <path fill="url(#lining)" stroke="#4a2925" stroke-width="10" d="M-448 0L-453-378Q-454-403-427-403Q0-410 427-403Q453-403 453-378L448 0Z"/>
              <path d="M-463-18L-469-378Q-470-418-429-418H427Q469-418 469-378L463-18" stroke-dasharray="11 11" stroke="#ffe7a1" stroke-width="4.5" fill="none"/>
              <use href="#case-corner" transform="translate(-488 -437)"/>
              <use href="#case-corner" transform="translate(488 -437) scale(-1 1)"/>
              <g fill="none" stroke="#fffdf1" stroke-width="12.4" transform="translate(-259 -376) scale(.63)">
              <path transform="translate(0 0)rotate(-3 24 40)" d="M46 10Q39 -2 22 1C1 4 -7 27 13 35C21 39 40 39 46 50C58 77 15 93 0 70"/>
              <path transform="translate(65 1)rotate(1.5 20.5 40)" d="M2 27C2 46 -7 82 15 81C31 80 41 61 41 42M42 26Q39 62 42 79"/>
              <path transform="translate(123 -2)rotate(-2 21 40)" d="M0 27Q3 53 1 79M2 53C6 25 38 11 41 42L42 79"/>
              <path transform="translate(182 1.6)rotate(2 21.5 40)" d="M42 0Q39 40 42 79M41 42C33 13 0 23 0 56C0 86 28 90 40 60"/>
              <path transform="translate(242 0)rotate(-1.5 21 40)" d="M40 28Q39 58 42 79M40 41C28 11 1 28 0 56C0 87 28 89 39 57"/>
              <path transform="translate(301 -1.3)rotate(1 21 40)" d="M0 27Q3 53 1 79M2 53C6 25 38 11 41 42L42 79"/>
              <path transform="translate(391 1.2)rotate(2 18 40)" d="M35 31C21 18 0 28 3 41C6 53 35 48 36 64C37 82 10 86 0 73"/>
              <path transform="translate(444 0)rotate(-1.3 2 40)" d="M2 29L1 80M1 6L2 5"/>
              <path transform="translate(496 1)rotate(-2 25.5 40)" d="M2 80L0 3Q47 -6 46 20C46 38 27 43 4 43M19 43Q35 59 51 79" stroke="#ffde79"/>
              <path transform="translate(564 0)rotate(1 21 40)" d="M23 26C-3 23 -7 74 13 80C44 90 54 24 23 26Z" stroke="#ffde79"/>
              <path transform="translate(623 1)rotate(-1.5 32 40)" d="M0 27Q4 52 13 80Q25 55 32 33Q38 63 48 80Q58 55 64 25" stroke="#ffde79"/>
              <path transform="translate(704 -1.5)rotate(-1 21 40)" d="M40 28Q39 58 42 79M40 41C28 11 1 28 0 56C0 87 28 89 39 57" stroke="#ffde79"/>
              <path transform="translate(763 0)rotate(2 21 40)" d="M0 27Q3 53 1 79M2 53C6 25 38 11 41 42L42 79" stroke="#ffde79"/>
              <path transform="translate(822 0)rotate(-1.5 4.5 40)" d="M8 0Q5 26 2 54M1 78L1 80" stroke="#ffde79"/>
             </g>
              <path d="M-319-368l25 12m-36 9 32 3m-20 20 24-8M319-368l-25 12m36 9-32 3m20 20-24-8" stroke="#ffd46b" stroke-width="7" fill="none"/>
            </g>
            <g id="sf-accounts">${platforms.map(channel).join('')}</g>
          </g>
          <g aria-hidden="true">
            <path d="M-481-7H481L514 49H-514Z" fill="#9c513a" stroke="${ink}" stroke-width="13"/>
            <path d="M-445 5H445L458 27H-458Z" fill="#5a3030"/>
            <path d="M-513 37Q0 29 513 37L512 80Q512 108 478 108Q0 115-478 108Q-512 108-512 80Z" stroke="${ink}" stroke-width="15" fill="url(#hide)"/>
            <path d="M-478 54Q0 45 478 54" stroke="#ffbd75" stroke-width="7" fill="none"/>
            <path d="M-475 89Q0 98 475 89" stroke-dasharray="12 11" stroke="#ffca80" stroke-width="4" fill="none"/>
            <use href="#case-clasp" x="-318" y="28"/><use href="#case-clasp" x="318" y="28"/>
            <rect x="-72" y="43" width="144" height="52" rx="12" stroke="${ink}" stroke-width="7" fill="#ffce67"/>
            <path d="M-1 87C-4 68-38 86-36 56Q-9 51 0 75Q4 51 36 54Q36 76 6 78L4 87Z" fill="#89462d"/>
            <circle cx="-54" cy="68" r="5" fill="#864b30"/><circle cx="54" cy="68" r="5" fill="#864b30"/>
            <g id="sf-closed">
              <path d="M-516 35L-481-28Q-477-37-451-37H451Q477-37 481-28L516 35Z" stroke="${ink}" stroke-width="14" fill="url(#hide)"/>
              <path d="M-369-30L-395 33H-297L-278-30ZM369-30L395 33H297L278-30Z" fill="#8b432d" stroke="${ink}" stroke-width="8"/>
            </g>
            <circle id="sf-hand0" r="27" fill="${ink}"/><circle id="sf-hand1" r="27" fill="${ink}"/>
          </g>
        </g>
      </g>
    </svg>`;
  const svg=scene.querySelector('svg');
  const get=id=>scene.querySelector('#sf-'+id);
  const arrival=get('arrival'),head=get('head'),jet=get('jet'),rider=get('rider');
  const box=get('case'),lid=get('lid'),closed=get('closed'),accounts=get('accounts');
  const gaze=get('gaze'),blink=get('blink'),trail=get('trail');
  const west=get('west'),east=get('east'),wind=get('wind');
  const limbs=[0,1].map(i=>[get('leg'+i),get('arm'+i),get('hand'+i)]);
  const set=(el,k,v)=>el.setAttribute(k,v);
  const pose=(el,x,y,s=1,angle=0)=>set(el,'transform',`translate(${x} ${y}) rotate(${angle}) scale(${s})`);
  const mix=(a,b,t)=>a+(b-a)*t;
  const clamp=t=>Math.max(0,Math.min(1,t));
  const ease=(t,a,b)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)};
  const {sin,cos,PI}=Math;
  let active=false,settled=false,frame,start=0,ready=false,point=null,gx=0,gy=0;
  let compact,w,h,edgeX,edgeY,lap,bodyScale;

  function measure(){
    settled=false;
    const ratio=scene.clientWidth/Math.max(1,scene.clientHeight);
    compact=ratio<1.02;
    w=compact?1120:1440;
    h=compact?1260:1090;
    lap=compact?899:735;
    bodyScale=compact ? .81:.665;
    edgeX=Math.max(w,h*ratio)/2;
    edgeY=Math.max(h,w/ratio)/2;
    set(svg,'viewBox',`0 0 ${w} ${h}`);
  }
  function look(t){
    let x=0,y=0;
    if(point && t>0){
      const m=blink.parentNode.getScreenCTM();
      if(m){
        const dx=point.x-(352*m.a+395*m.c+m.e);
        const dy=point.y-(352*m.b+395*m.d+m.f);
        const len=Math.max(44,Math.hypot(dx,dy));
        x=22*dx/len;
        y=13*dy/len;
      }
    }
    const amount=reduced.matches?1:.22;
    gx+=(x-gx)*amount;gy+=(y-gy)*amount;
    set(gaze,'transform',`translate(${gx} ${gy})`);
    const b=reduced.matches?0:Math.max(0,1-Math.abs((t+1.36)%4.85-.09)/.09);
    set(blink,'transform',`translate(0 378) scale(1 ${1-.95*b}) translate(0 -378)`);
  }

  // Project a folded dart around the seat. Its longitudinal axis starts
  // pointing right (+X) and ends pointing straight at the viewer (+Z).
  const panels=['keel','far','fold','near'].map(get);
  function turnPlane(turn,approach,lift){
    const yaw=(1-turn)*PI/2;
    const pitch=.30-.018*turn-.09*lift;
    const sy=sin(yaw),cy=cos(yaw),sp=sin(pitch),cp=cos(pitch);
    const camera=4300-2080*approach;
    function project(span,forward,down){
      const lateral=span*cy+forward*sy;
      const depth=forward*cy-span*sy;
      const perspective=camera/(camera-depth*cp+down*sp);
      return [lateral*perspective,(depth*sp+down*cp)*perspective];
    }
    const nose=project(0,894,0);
    const root=project(0,-495,0);
    const keel=project(0,-265,351);
    const left=project(-90,-495,-40);
    const right=project(90,-495,-40);
    const span=991-(compact?180*turn:0);
    const port=project(-span,-697,-68);
    const starboard=project(span,-697,-68);
    // Draw the underside first, then both paper surfaces around the center fold.
    const corners=[[root,keel],[right,starboard],[left,root,right],[port,left]];
    panels.forEach((panel,i)=>set(panel,'d','M'+nose+'L'+corners[i].join('L')+'Z'));
  }

  function draw(t){
    const motion=!reduced.matches;
    const float=motion?sin(t*2.1):0;
    const dive=ease(t,0,1.68),turn=ease(t,.83,1.83);
    const approach=ease(t,1.34,2.72);
    const bank=sin(PI*turn);
    const lift=ease(t,2.28,3.07);
    const unfold=ease(t,2.88,3.66);
    const settle=sin(PI*clamp((t-3.54)/.46));
    const rush=sin(PI*approach);
    const size=.155+.265*dive+.58*approach+.018*sin(PI*ease(t,2.33,2.89));
    const x=w/2-edgeX*.67*(1-ease(t,.26,1.81));
    const y=mix(h/2-edgeY-55,lap-141,dive)+141*approach+float*7;
    const roll=17*sin(PI*ease(t,0,1.08))-13*bank+float*.48;
    pose(arrival,x,y,size,roll);
    const skyX=Math.min(edgeX,1060);
    pose(west,w/2-skyX*(.5+.32*approach)-32,h*(.33-.08*approach)+float*13,.58+.47*approach);
    pose(east,w/2+skyX*(.39+.32*approach)-71,h*(compact ? .32 : .365)-float*17,.44+.39*approach);
    // Short streaks fan out from the flight path as the plane closes in.
    wind.style.opacity=.84*rush*rush;
    pose(wind,w/2,h*.49,(compact ? .52 : .65)+approach*(compact ? .61 : .87));
    trail.style.opacity=1-ease(t,1.18,1.84);
    if(t<1.84)set(trail,'d',`M${w/2-edgeX*.69} ${h/2-edgeY-50} Q${x-edgeX*.42} ${y-68} ${x} ${y}`);
    pose(jet,0,5,.78+approach*.066,-3*bank+float*.74);
    if(!settled)turnPlane(turn,approach,lift);
    pose(rider,0,0,bodyScale);
    pose(head,0,-460+float*4,1,-.4*roll+1.6*float-5*sin(PI*lift));
    look(t);
    if(settled && t>=4)return;
    settled=t>=4;
    scene.classList.toggle('entering',!settled);
    // Project the case from Rowan's lap toward the viewer. Hands stay on the rim.
    const scale=mix(.31,1,lift);
    const hinge=mix(-49,compact?202:213,lift)-10*settle;
    pose(box,0,hinge,scale);
    const angle=unfold*PI*.5;
    const lidHeight=sin(angle)+.043*settle;
    set(lid,'transform',`scale(${.99+.01*unfold} ${lidHeight})`);
    lid.style.visibility=unfold>0?'visible':'hidden';
    set(closed,'transform',`translate(0 -7) scale(1 ${cos(angle)}) translate(0 7)`);
    closed.style.visibility=unfold<1?'visible':'hidden';
    for(const [i,[leg,arm,hand]] of limbs.entries()){
      const s=i?1:-1;
      const kick=motion?sin(t*4.6+i*1.7)*(1-approach):0;
      const foot=s*(120-16*turn+kick*35)-37*(1-turn);
      const toe=mix(72,s*53,turn);
      const ankle=330+kick*27-(compact?133:103)*turn;
      set(leg,'d',`M${s*69} -32 Q${s*148-84*(1-turn)} 147 ${foot} ${ankle}l${toe} -8`);
      const hx=s*(470+8*unfold),hy=5-246*lidHeight;
      pose(hand,hx,hy,1.06+.92*(1-lift));
      const ax=hx*scale/bodyScale,ay=(hinge+hy*scale)/bodyScale;
      set(arm,'d',`M${s*117} -402 Q${ax+s*(126+135*lift)} ${ay-184-184*unfold} ${ax} ${ay}`);
    }
    const interactive=t>=3.56;
    if(ready!==interactive || t===0){
      ready=interactive;
      scene.classList.toggle('case-open',ready);
      accounts.style.visibility=ready?'visible':'hidden';
    }
    accounts.style.opacity=ease(t,3.56,3.86);
    for(let i=0;i<3;i++){
      const reveal=ease(t,3.56+.07*i,3.86+.07*i);
      const pop=1-(1-reveal)**3+.14*sin(PI*reveal);
      pose(accounts.children[i],(i-1)*291,-199+(1-reveal)*46,pop);
    }
  }
  function tick(now){
    if(!active)return;
    draw(reduced.matches?4:Math.max(0,(now-start)/1000));
    if(!reduced.matches)frame=requestAnimationFrame(tick);
  }
  function show(on){
    if(active===on)return;
    active=on;
    scene.hidden=!on;
    if(!on)scene.classList.remove('entering');
    cancelAnimationFrame(frame);
    if(on){
      measure();
      start=performance.now();
      tick(start);
    }else{
      point=null;gx=gy=0;
    }
  }
  function aim(p){point=p;if(active&&reduced.matches)look(4)}
  function follow(e){if(active)aim({x:e.clientX,y:e.clientY})}
  window.addEventListener('pointermove',follow,{passive:true});
  window.addEventListener('pointerdown',follow,{passive:true});
  document.documentElement.addEventListener('pointerleave',()=>aim(null));
  window.addEventListener('blur',()=>aim(null));
  accounts.addEventListener('focusin',e=>{
    const bounds=e.target.getBoundingClientRect();
    aim({x:bounds.left+bounds.width/2,y:bounds.top+bounds.height/2});
  });
  accounts.addEventListener('focusout',()=>aim(null));
  window.addEventListener('resize',()=>{if(active){measure();if(reduced.matches)draw(4)}});
  reduced.addEventListener('change',()=>{
    cancelAnimationFrame(frame);
    if(active){start=performance.now()-4000;tick(performance.now())}
  });
  window.rowanSocials={show,get entering(){return active && !settled}};
})();
