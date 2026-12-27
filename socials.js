// A four-second classroom entrance followed by the three pointing poses.
(() => {
  'use strict';
  const scene = document.getElementById('classroom');
  const part = id => scene.querySelector('#teach-'+id);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const use = ids => ids.split(' ').map(id=>'<use href="#'+id+'"/>').join('');
  scene.innerHTML = `
    <h2 class="visually-hidden">Sundan si Rowan!</h2>
    <ul class="visually-hidden"><li>Facebook</li><li>YouTube</li><li>TikTok</li></ul>
    <svg aria-hidden="true" viewBox="0 0 1560 900" focusable="false">
      <defs><clipPath id="board-crop"><rect id="teach-crop" width="1080" height="760"/></clipPath></defs>
      <g id="teach-board">
        <ellipse id="teach-ground" fill="#1552b1" opacity=".48" cx="540" cy="753" rx="486" ry="13"/>
        <g id="teach-cords" fill="none">
          <path d="M157 27V-2800M923 27V-2800" stroke="#40312f" stroke-width="18"/>
          <path d="M157 27V-2800M923 27V-2800" stroke="#ffc16b" stroke-width="7"/>
        </g>
        <image href="blackboard.svg" width="1080" height="760" clip-path="url(#board-crop)"/>
        <g id="teach-lines" stroke="#ffe176" fill="none" stroke-linecap="round" stroke-width="7">
          <path d="M85 532 Q210 525 346 531" pathLength="1"/>
          <path d="M410 532 Q530 525 664 531" pathLength="1"/>
          <path d="M768 532 Q865 525 953 531" pathLength="1"/>
        </g>
      </g>
      <ellipse id="teach-shadow" fill="#174c9d" rx="113" ry="14" opacity=".46"/>
      <g id="teach-trails" fill="none" stroke="#fff5c5" stroke-width="9" stroke-linecap="round">
        <path d="M-125-56l-6-114m30 46-4-119M139-81l10-135M109-140l5-118"/>
      </g>
      <g id="teach-actor" fill="#40312f">
        <g stroke="#40312f" stroke-width="14" stroke-linecap="round" fill="none">
          <path id="teach-leg0"/><path id="teach-leg1"/>
        </g>
        <use id="teach-foot0" href="#foot-left-ink"/>
        <use id="teach-foot1" href="#foot-right-ink"/>
        <g id="teach-body">
          <g transform="scale(.42) translate(-356 -1093)">${use('jacket collar pocket buttons')}</g>
          <g id="teach-head">
            <g transform="scale(.43) translate(-344 -633)">
              ${use('face cheeks hair face-outline')}
              <g id="teach-eyes">${use('eyes')}</g>
              ${use('brows mouth cap')}
            </g>
          </g>
        </g>
        <g stroke="#40312f" stroke-width="14" stroke-linecap="round" fill="none">
          <path id="teach-arm0"/><path id="teach-arm1"/>
        </g>
        <circle id="teach-hand0" r="15"/>
        <g id="teach-stick" stroke-linecap="round" fill="none">
          <path id="teach-rod" stroke="#362522" stroke-width="19"/>
          <path id="teach-core" stroke="#f9bc68" stroke-width="9"/>
          <path d="M-24 0L23 0" stroke="#663832" stroke-width="17"/>
          <circle id="teach-tip" r="11" fill="#ff7648" stroke="#40312f" stroke-width="6"/>
        </g>
        <circle id="teach-hand1" r="16"/>
      </g>
      <g id="teach-impact" stroke-linejoin="round">
        <path fill="#ffdf66" stroke="#40312f" stroke-width="6" d="M-8-13L-49-38 -28-3 -69 20 -14 16 -4 53 14 16 55 26 31-9 65-45 20-32 12-66Z"/>
        <path d="M-12-15l19 13 18-12-14 23-26 3z" fill="#fff"/>
      </g>
      <g id="teach-dust" fill="#fff7ca"></g>
    </svg>`;
  const svg=scene.querySelector('svg');
  const board=part('board'), actor=part('actor'), shadow=part('shadow');
  const body=part('body'), head=part('head'), eyes=part('eyes');
  const stick=part('stick'), core=part('core'), rod=part('rod'), tip=part('tip');
  const impact=part('impact'), trails=part('trails'), lines=[...part('lines').children];
  const limbs=[0,1].map(i=>['leg','foot','arm','hand'].map(k=>part(k+i)));
  const dust=Array.from({length:13},(_,i)=>{
    const dot=document.createElementNS(svg.namespaceURI,'circle');
    dot.setAttribute('r',3+i%4);part('dust').append(dot);return dot;
  });
  const PI=Math.PI, sin=Math.sin, cos=Math.cos;
  const mix=(a,b,t)=>a+(b-a)*t;
  const ramp=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
  const ease=(t,a,b)=>{const p=ramp(t,a,b);return p*p*(3-2*p)};
  const wave=(t,a,b)=>sin(PI*ramp(t,a,b));
  const pose=(node,command)=>node.setAttribute('transform',command);
  const at=(node,x,y,rot=0)=>pose(node,`translate(${x} ${y}) rotate(${rot})`);
  let compact, width, floor, boardX, boardY, height, startX, startY, edge;
  let active=false, frame=0, start=0;
  function measure(){
    const ratio=scene.clientWidth/Math.max(1,scene.clientHeight);
    compact=ratio<1.04;
    part('crop').setAttribute('height',compact?630:760);
    part('cords').setAttribute('display',compact?'inline':'none');
    part('ground').setAttribute('display',compact?'none':'inline');
    width=compact?1160:1560;
    height=compact?1470:900;
    floor=compact?1380:825;
    boardX=compact?40:400;
    boardY=compact?34:70;
    const padY=Math.max(0,(width/ratio-height)/2);
    edge=width+Math.max(0,(height*ratio-width)/2);
    startX=edge-(compact?155:217);
    startY=-padY-383;
    svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
  }

  function draw(t) {
    const fall=ramp(t,.04,.69), flip=ramp(t,.76,1.47);
    const bounce=4*flip*(1-flip), squash=wave(t,.68,.81);
    const land=wave(t,1.47,1.68);
    const pull=ease(t,1.72,3.12);
    const drag=wave(t,1.72,3.12);
    const settle=wave(t,3.00,3.32);
    const grip=ease(t,1.42,1.73)-ease(t,3.06,3.31);
    const ready=ease(t,3.10,3.58);
    // One anticipatory lift and one sharp strike per platform.
    const beat=2.85, hitTime=3.76, elapsed=t-hitTime;
    const cycle=Math.max(0,Math.floor((elapsed+1.18)/beat));
    const phase=elapsed-cycle*beat;
    const channel=cycle%3, before=cycle?(cycle-1)%3:0;
    const travel=ease(phase,-1.17,-.43);
    const focus=mix(before,channel,travel);
    const windup=ease(phase,-.48,-.14)-ease(phase,-.14,0);
    const recoil=wave(phase,0,.25);
    const settleArm=elapsed<0?0:ease(phase,.34,1.17)+1-ease(phase,-1.18,-.58);
    const shake=phase<0?0:sin(phase*76)*Math.exp(-phase*13);
    const idle=sin(elapsed*3)*ready;
    const reach=compact?45+257*pull:19;
    const restX=compact?174:173;
    const targetX=restX+focus*(compact?287:72);
    const runX=mix(startX,restX,pull);
    const bx=mix(edge+24,boardX,pull)-18*settle+6*shake;
    const by=boardY+(compact?287*(1-ease(t,3.05,3.48)):0)+4*shake;
    const x=mix(runX-14*settle,targetX,ready)-(compact?194:142)*bounce;
    const pace=7*PI*pull;
    const walking=cycle?wave(phase,-1.17,-.43):0;
    const steps=2*PI*travel;
    const stride=drag*sin(pace)-walking*sin(steps);
    const dip=land*31+10*Math.abs(stride)-4*idle+5*recoil;
    const hipY=floor-211+dip;
    // Spin around a point between head and hips so the cap takes the impact.
    const contact=floor-327;
    const centerY=mix(startY,contact,fall*fall)+squash*52+
      flip*(hipY-120-contact)-bounce*(compact?325:253);
    const turn=180+180*ease(flip,.04,.97);
    pose(actor,`translate(${x} ${centerY}) rotate(${turn}) scale(${1+.12*squash} ${1-.16*squash}) translate(0 120)`);
    pose(board,`translate(${bx} ${by}) rotate(${shake*.6+drag*1.3} 540 700)`);
    board.style.opacity=ease(t,1.6,1.78);
    at(trails,x,centerY);
    trails.style.opacity=wave(t,.1,.69);
    pose(shadow,`translate(${x} ${floor+4}) scale(${.35+.65*fall-.52*bounce} 1)`);
    shadow.style.opacity=.48*fall;
    const lean=-11*drag-7*settle+5*walking+idle*2+recoil*5;
    const angle=lean*PI/180;
    at(body,0,0,lean);
    at(head,-2,-194,-lean*.56-6*windup+recoil*4+idle*2-4*focus);
    const blink=wave(phase,.53,.68);
    pose(eyes,`translate(${21*ready*(1-settleArm)} 395) scale(1 ${1-.91*blink}) translate(0 -395)`);
    const flying=1-ease(t,1.24,1.47);
    for(const i of [0,1]){
      const [leg,foot,arm,hand]=limbs[i], sign=i?1:-1;
      const ankleX=sign*44+stride*83*sign+sign*flying*(35+24*sin(12*t+i));
      const lift=50*Math.max(0,sign*(drag*cos(pace)+walking*cos(steps)))+flying*(18+17*sin(t*12+i));
      const ankleY=211-dip-lift;
      leg.setAttribute('d',`M${sign*33} -17 Q${(ankleX+sign*33)/2+lift*.83+dip} 81 ${ankleX} ${ankleY}`);
      pose(foot,`translate(${ankleX} ${ankleY}) rotate(${lift*.56+flying*26}) scale(.4) translate(${i?-477:-296} ${i?-1699:-1704})`);
      const sx=sign*59*cos(angle)+153*sin(angle), sy=sign*59*sin(angle)-153*cos(angle);
      const airborne=sin(t*11+sign)*flying;
      let hx=sign*(95+70*flying)+airborne*24, hy=4-125*flying+airborne*62;
      if(i){
        hx=mix(hx,bx+reach-x,grip);
        hy=mix(hy,by+(compact?626:391)-hipY,grip);
        hx=mix(hx,166+27*windup+7*idle,ready);
        hy=mix(hy,(compact?-91:-126)-67*windup+6*idle-25*recoil+10*settleArm,ready);
      }else{
        hx=mix(hx,-60,ready);hy=mix(hy,-63,ready);
        hx-=67*drag;hy-=95*drag;
      }
      const elbowX=(sx+hx)/2+sign*(i?17:52+54*ready);
      const elbowY=(sy+hy)/2+43+ready*(i?44:22);
      arm.setAttribute('d',`M${sx} ${sy} Q${elbowX} ${elbowY} ${hx} ${hy}`);
      at(hand,hx,hy);
      if(i) {
        const tx=bx+220+320*focus+(compact?68:0);
        const ty=by+(compact?532:435);
        const dx=tx-x-hx,dy=ty-hipY-hy;
        const swing=compact ? 24*windup+8*recoil+4*settleArm+idle :
          -(29-6*focus)*windup-7*recoil-.7*settleArm+idle*.52;
        const length=Math.hypot(dx,dy);
        const heading=Math.atan2(dy,dx)*180/PI+swing;
        pose(stick,`translate(${hx} ${hy}) rotate(${heading}) scale(${ready})`);
        rod.setAttribute('d','M-24 0H'+length);
        core.setAttribute('d','M0 0H'+length);
        tip.setAttribute('cx',length);
        const landing=t<1.45,age=landing?t-.69:phase;
        const effect=ramp(age,0,.36);
        const px=landing?startX:tx,py=landing?floor-14:ty;
        const pop=wave(age,-.012,.205);
        pose(impact,`translate(${px} ${py}) rotate(${-17+35*effect}) scale(${pop})`);
        dust.forEach((dot,k)=>{
          const a=PI*(landing?1+k/12:2*k/13),r=(53+31*(k%3))*Math.sqrt(effect);
          at(dot,px+r*cos(a),py+r*sin(a)+24*effect*effect);
          dot.style.opacity=age<0?0:1-effect;
        });
      }
    }
    lines.forEach((line,i)=>{
      const amount=i===channel?ease(phase,-.02,.36):0;
      line.style.strokeDasharray=amount+' 1';
      line.style.opacity=amount*(1-ease(phase,1.28,1.64));
    });
  }
  function tick(now){
    draw(motion.matches?4.28:Math.max(0,(now-start)/1000));
    if(active && !motion.matches) frame=requestAnimationFrame(tick);
  }
  function show(on){
    if(active===on)return;
    active=on;
    scene.hidden=!on;
    cancelAnimationFrame(frame);
    if(on){measure();start=performance.now();tick(start);}
  }
  motion.addEventListener('change',()=>{
    cancelAnimationFrame(frame);
    if(active) tick(performance.now());
  });
  window.addEventListener('resize',()=>{
    if(active){measure();if(motion.matches)draw(4.28);}
  });
  window.rowanTeacher={show};
})();
