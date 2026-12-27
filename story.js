(() => {
  'use strict';
  // Our anchors position a fixed-height scene. Avoid restoring stale pixel
  // offsets after the viewport changes from landscape to portrait.
  if ('scrollRestoration' in history) history.scrollRestoration='manual';
  const $ = selector => document.querySelector(selector);
  const hero = window.rowanIntro;
  const scene = $('.scene'), stage = $('#stage'), art = $('#stage > svg');
  const title = $('#name-word');
  const bio = $('#bio'), portrait = $('.portrait'), slot = $('#name-slot');
  const controls = $('.controls'), skip = $('#skip');
  const explore = $('#explore'), back = $('.back');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = x => Math.max(0, Math.min(1, x));
  const ease = (x, a, b) => {
    const u = clamp((x - a) / (b - a));
    return u * u * (3 - 2 * u);
  };
  const copy = ['.pre','.post','.aside'].map($);
  const exitPoint = .747;
  const flight = $('#flight'), gallery = $('#gallery');
  const toTrip = $('#meet-trip'), toVideos = $('#meet-videos');
  const toSocials=$('#meet-socials'), previousVideos=$('#return-videos');
  const end=3.06, socialStart=2.75;
  const anchors={'#intro':0, '#pose':0, '#about':1.1, '#trip':2, '#videos':2.6, '#socials':end};
  let socialsVisible=false, curtain;
  const scatter=[[-1,-1,-64],[.8,1,77],[.35,-1,53],[-.6,1,-93],[1,-.5,86]];
  const pieces=[...title.children].reverse().map(el=>({
    el, original:el.getAttribute('transform'), pivot:el.getAttribute('transform').split(')')[0]+')'
  }));
  const nameBounds=title.getBBox();
  let previous=-1;
  function cue(link, opacity) {
    link.hidden=opacity<=.02;
    link.style.opacity=opacity;
  }
  function fling(el, amount, dx, dy, spin){
    if(!amount) return;
    el.style.opacity=1-ease(amount,.45,1);
    el.style.transform='translate('+dx*amount+'vw,'+dy*amount+'vh) rotate('+spin*amount+'deg)';
  }
  function scatterName(t){
    pieces.forEach(({el,original,pivot},i)=>{
      const k=ease(t,.11+i*.034,.36+i*.034);
      const [x,y,angle]=scatter[i];
      const drift='translate('+x*k*1460+' '+y*k*1240+')';
      el.setAttribute('transform',k?drift+original.replace(pivot,pivot+' rotate('+angle*k+')'):original);
      el.style.opacity=1-ease(k,.46,1);
    });
  }
  let maxScroll, position = 0, desired = 0, raf = 0, last = 0, done = false;
  let nameBox, destination, started = false;

  // Reuse the source paths and gradient definitions, omitting the actor's live transforms.
  const eyes=[];
  for (const [source,holder] of [['#head','#portrait-head'],['#torso','#jacket-art']]) {
    const clone = $(source).cloneNode(true);
    if(source==='#head') eyes.push(clone.querySelector('#eye-left'),clone.querySelector('#eye-right'));
    clone.removeAttribute('transform');
    clone.removeAttribute('id');
    clone.querySelectorAll('[id]').forEach(node=>node.removeAttribute('id'));
    $(holder).append(clone);
  }

  // Keep the lettering perfectly still during the collision. Let it bob
  // just a few pixels at rest. Use the original eye shapes for the glance.
  const fly=$('#fly'), wings=$('#wings'), palm=$('#palm'), swat=$('#swat');
  const mug=$('#portrait-head'), whoosh=$('#swish');
  let loopFrame=0, loopStart=0;
  function tick(now) {
    const t=((now-loopStart)/1000)%6.8;
    const beat=Math.sin(t*Math.PI*2/3.4);
    const look=ease(t,1.24,1.64)-ease(t,4.56,5.38);
    const blink=Math.sin(Math.PI*ease(t,4.70,4.87));
    const wave=ease(t,2.67,3.24)-ease(t,3.94,4.73);
    const flick=ease(t,3.21,3.51)-ease(t,3.51,3.83);
    const x=365+345*wave+88*flick, y=738-205*wave-92*flick;
    const ex=643+44*wave+31*flick, ey=760-133*wave;
    mug.setAttribute('transform','translate(72 '+(-26+4*beat)+') rotate('+(-6+7*look+1.1*beat)+' 340 635)');
    eyes.forEach((eye,i)=>{
      const cx=i?429:275;
      eye.setAttribute('transform','translate('+(cx+21*look)+' 395) scale(1 '+(1-.94*blink)+') translate('+(-cx)+' -395)');
    });
    swat.setAttribute('d','M544 650 Q'+(ex-4)+' '+(680-36*wave)+' '+ex+' '+ey+' Q'+(ex+10+32*wave)+' '+(780-216*wave-46*flick)+' '+x+' '+y);
    palm.setAttribute('cx',x); palm.setAttribute('cy',y);
    const entry=1-ease(t,.56,1.9);
    const exit=ease(t,3.33,4.12);
    const visible=ease(t,.56,.86)-ease(t,3.71,4.12);
    fly.setAttribute('opacity',visible);
    if(visible>0) {
      const fx=772 + 125*entry + 22*Math.sin(t*6.4) + 181*exit;
      const fy=370-118*entry + 42*Math.sin(t*6.4+1.2) + 94*ease(t,2.74,3.41) + 20*Math.sin(t*3.2) - 280*exit;
      fly.setAttribute('transform','translate('+fx+' '+fy+') rotate('+(14*Math.cos(t*7)-18*exit)+') scale('+(t>3.4?-1.23:1.23)+' 1.23)');
      wings.setAttribute('transform','rotate('+(25*Math.sin(t*95))+')');
    }
    whoosh.setAttribute('opacity',Math.sin(Math.PI*ease(t,3.26,3.64)));
    loopFrame=requestAnimationFrame(tick);
  }
  function setLoop(on) {
    if (on && !motion.matches && !loopFrame) {
      loopStart=performance.now(); tick(loopStart);
    } else if ((!on || motion.matches) && loopFrame) {
      cancelAnimationFrame(loopFrame);
      tick(loopStart);cancelAnimationFrame(loopFrame);loopFrame=0;
    }
  }

  function buttons(ready) {
    const refocus = document.activeElement === skip;
    done = ready;
    title.classList.toggle('floating',ready && position===0);
    skip.hidden = ready;
    explore.hidden = !ready;
    if (refocus && !controls.inert) explore.focus({preventScroll:true});
  }
  window.addEventListener('rowan-finished',()=>buttons(true));

  function measure() {
    maxScroll = Math.max(1, $('#intro').offsetHeight - scene.offsetHeight);
    // Measure in the same coordinates as the original lettering so the very
    // same SVG word settles into the heading, including across a resize.
    const m = art.getScreenCTM();
    window.rowanFlight.measure();
    const box = nameBounds;
    nameBox = {x:box.x + box.width/2, y:box.y + box.height/2};
    slot.style.aspectRatio = box.width + ' / ' + box.height;
    const rect = slot.getBoundingClientRect();
    destination = {
      x:(rect.left + rect.width/2 - m.e) / m.a,
      y:(rect.top + rect.height/2 - m.f) / m.d,
      size:rect.width / (box.width*m.a)
    };
  }

  function paint(value) {
    const p=Math.min(value,1);
    const scatterAt=clamp((value-1.2)/.69);
    const airborne=clamp((scatterAt-.33)/.67);
    const leaving=clamp((value-2.12)/.48);
    const atTop = p <= .00001;
    if ((!atTop || started) && p!==previous) {
      if (!done) { hero.finish(); buttons(true); }
      hero.scrub(Math.min(1,p/exitPoint));
      started = !atTop;
    }
    const amount = clamp((p-exitPoint)/(1-exitPoint));
    const fade = ease(amount,.02,.79);
    const text = ease(amount,.08,.91);
    controls.inert = p > .055;
    controls.style.opacity = 1-ease(p,0,.055);
    const aboutCue=ease(amount,.8,1)*(1-ease(scatterAt,0,.1));
    const flightCue=ease(airborne,.89,1)*(1-ease(leaving,0,.13));
    const atSocials=value>=socialStart;
    if (socialsVisible!==atSocials){
      curtain?.cancel();
      if (previous>=0 && !motion.matches && value>=2.5) {
        const cards=[
          {opacity:1,visibility:'visible',transform:'translateY(0)'},
          {opacity:0,visibility:'visible',transform:'translateY(-45vh) scale(.83)'}
        ];
        curtain=gallery.animate(atSocials?cards:cards.reverse(),{duration:330,easing:'ease-in-out'});
      }
      socialsVisible=atSocials;
      window.rowanSocials.show(atSocials);
    }
    previous=p;
    const revealed=atSocials ? 0 : ease(leaving,.47,.98);
    cue(toTrip,aboutCue);
    cue(toVideos,flightCue);
    cue(toSocials,ease(revealed,.75,1));
    cue(previousVideos,atSocials?1:0);
    cue(back,atSocials?1:Math.max(aboutCue,flightCue,ease(revealed,.75,1)));
    back.classList.toggle('side',!atSocials);
    bio.setAttribute('aria-hidden', amount<.7 || scatterAt>.24?'true':'false');
    bio.style.visibility = amount>0 && scatterAt<.57?'visible':'hidden';
    setLoop(amount>.01 && scatterAt<.47);
    stage.setAttribute('aria-hidden',amount>.7?'true':'false');
    title.classList.toggle('floating', (atTop && done) || (amount>.99 && !scatterAt));
    scatterName(scatterAt);
    flight.setAttribute('aria-hidden',airborne>0 && leaving<.75?'false':'true');
    window.rowanFlight.paint(airborne,leaving);
    gallery.style.visibility=revealed>0?'visible':'hidden';
    gallery.style.opacity=revealed;
    gallery.style.transform='translateY('+(1-revealed)*14+'vh)';
    const hide=revealed<.72;
    if(gallery.inert!==hide){
      gallery.inert=hide;
      gallery.setAttribute('aria-hidden',String(hide));
    }
    if (amount>0) {
      const travel = ease(amount,0,.77);
      const x=nameBox.x + (destination.x-nameBox.x)*travel;
      const y=nameBox.y + (destination.y-nameBox.y)*travel;
      const scale=1+(destination.size-1)*travel;
      title.setAttribute('transform',
        'translate('+x+' '+y+') scale('+scale+') translate('+(-nameBox.x)+' '+(-nameBox.y)+')');
      portrait.style.opacity = fade;
      portrait.style.transform = 'translate3d('+(-22*(1-fade))+'%,0,0) rotate('+(-7*(1-fade))+'deg) scale('+(.9+.1*fade)+')';
      copy.forEach((el,i)=>{
        const k = i===0 ? text : ease(amount,.22+i*.1,.76+i*.11);
        el.style.opacity=k;
        el.style.transform='translateY('+(1-k)*20+'px)';
      });
      fling(copy[2],ease(scatterAt,0,.25),61,51,47);
      fling(copy[0],ease(scatterAt,.049,.307),36,-68,-56);
      fling(copy[1],ease(scatterAt,.095,.36),79,-14,61);
      fling(portrait,ease(scatterAt,.217,.55),-68,28,-112);
    }
  }

  // The flying portion occupies the last 67% of the scatter-to-title range.
  // Use elapsed time to keep a full crossing near 3.7s even on a fast swipe.
  const flightStart=1.2+.69*.33, flightEnd=1.89;
  const flightRate=3700/(flightEnd-flightStart);
  let departing, arriving;
  function update(now) {
    const dt = Math.min(50, Math.max(1,now-last));
    last=now;
    const delta=desired-position;
    // Smooth wheel detents and let a single anchor click play the whole scene.
    const speed=position>=2.6 ? 670 : position<1 ? 3540 :
      delta>0 && position>=flightStart && position<flightEnd ? flightRate :
      delta>0 && position>=2.12 ? 3470 : 2370;
    const limit=dt/speed;
    position+=Math.sign(delta)*Math.min(limit,Math.abs(delta)*(1-Math.exp(-dt/68)));
    if (Math.abs(desired-position)<.0003) position=desired;
    paint(position);
    raf=position!==desired ? requestAnimationFrame(update) : 0;
  }
  function track(immediate=false) {
    desired = end*clamp(window.scrollY/maxScroll);
    if (motion.matches) desired=desired<.6?0:desired<1.55?1.1:desired<2.36?2:desired<socialStart?2.6:end;
    const active=desired>=socialStart ? '#socials' : desired>=2.58 ? '#videos' :
      desired>=1.89 && desired<=2.12 ? '#trip' :
      desired>=1 && desired<=1.2 ? '#about' :
      desired===0 && location.hash && location.hash!=='#pose' ? '#intro' : null;
    if (active && active!==location.hash) {
      try {history.replaceState(null,'',active)} catch {}
    }
    if (immediate || motion.matches) {
      cancelAnimationFrame(raf); raf=0;
      position=desired; paint(position);
    } else if (!raf && desired!==position) {
      last=performance.now();
      raf=requestAnimationFrame(update);
    }
  }
  function returnToTop() {
    if (departing) return;
    cancelAnimationFrame(raf);
    raf=0;
    const reset=()=>{
      departing?.cancel();
      departing=null;
      window.scrollTo({top:0,behavior:'instant'});
      track(true);
      if (motion.matches) return;
      buttons(false);
      hero.returnHome();
      arriving=stage.animate([
        {transform:'translateY(-18vh) scale(.46)',opacity:.18},
        {transform:'translateY(0) scale(1)',opacity:1}
      ], {duration:360, easing:'cubic-bezier(.18,.76,.22,1)'});
      if (document.activeElement===document.body) skip.focus({preventScroll:true});
    };
    if (motion.matches) return reset();
    departing=scene.animate([
      {transform:'none',opacity:1},
      {transform:'translateY(34vh) scale(1.26)',opacity:0}
    ],{duration:155,easing:'ease-in',fill:'forwards'});
    departing.onfinish=reset;
  }
  function jump(hash) {
    try { history.replaceState(null,'',hash); } catch {}
    if(hash==='#intro') return returnToTop();
    arriving?.cancel();
    const target = anchors[hash] ?? 0;
    window.scrollTo({top:Math.round(target*maxScroll/end),behavior:'instant'});
    track(hash==='#pose' || hash==='#socials' || (socialsVisible && hash==='#videos'));
    if(hash==='#pose') {hero.finish();buttons(true);}
  }
  [skip,explore,back,toTrip,toVideos,toSocials,previousVideos].forEach(link=>link.addEventListener('click',ev=>{
    if(ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
    ev.preventDefault();
    jump(link.hash);
  }));
  window.addEventListener('keydown',ev=>{
    if (ev.key==='Escape' && !done) jump('#pose');
  });
  window.addEventListener('hashchange',()=>jump(location.hash));
  window.addEventListener('scroll',()=>{
    if(departing) return;
    if(window.scrollY>0) arriving?.cancel();
    track();
  },{passive:true});
  window.addEventListener('resize',()=>{
    const ratio = desired/end;
    measure();
    window.scrollTo({top:Math.round(maxScroll*ratio),behavior:'instant'});
    paint(position);
    track();
  });
  motion.addEventListener('change',()=>track(true));
  measure();
  if (location.hash==='#pose' || motion.matches) buttons(true);
  if (anchors[location.hash]) window.scrollTo(0,Math.round(anchors[location.hash]*maxScroll/end));
  track(true);
})();
