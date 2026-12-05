import{A as e,B as t,D as n,E as r,F as i,H as a,I as o,J as s,K as c,L as l,M as u,P as d,Q as f,S as p,T as m,U as h,V as ee,W as te,X as g,Y as ne,Z as _,_ as re,a as v,c as ie,d as y,f as ae,g as b,h as x,m as oe,n as se,o as S,q as ce,r as le,s as C,t as ue,u as w,v as de,w as T,y as fe,z as pe}from"./webgl-D9ZdVNbP.js";import{t as me}from"./index-DSdnYbbJ.js";var he=15130310,E=2500652,ge=7829625,_e=9538943,ve=9.1;function D(t,n,r){return new e({color:t,metalness:n,roughness:r})}function O(e,t,n,i=null){let a=new r(t,n);return i&&a.position.copy(i),e.add(a),a}function k(e,t,n,r,i){let a=new h,o=n-r/2,s=n+r/2;for(let e=0;e<=18;e++){let n=m.lerp(o,s,e/18),r=Math.sin(n)*t,i=-Math.cos(n)*t;e===0?a.moveTo(r,i):a.lineTo(r,i)}for(let t=18;t>=0;t--){let n=m.lerp(o,s,t/18);a.lineTo(Math.sin(n)*e,-Math.cos(n)*e)}return a.closePath(),new x(a,{depth:i,bevelEnabled:!1,steps:1,curveSegments:12}).rotateX(-Math.PI/2)}function A(e,t,n){return new _(Math.sin(e)*t,n,Math.cos(e)*t)}function j(e,t,n,r,i,a,o=0){let s=new v(e,t,n);s.rotateY(r+o);let c=A(r,i,a);return s.translate(c.x,c.y,c.z)}function M(e,t,n){let r=le(t);for(let e of t)e.dispose();return O(e,r,n)}function N(e,t){let n=[];for(let e of t){for(let[t,r]of[1.42,ve,9.5,10.08,11.34].entries()){let i=t===4?.93:1.38,a=t===0?.24:-.19-(t-1)*.045;for(let t=0;t<26;t++){let o=e-i/2+t/26*i,s=o+i/26;n.push(A(o,r,a),A(s,r,a))}}for(let t of[e-.64,e+.64])n.push(A(t,3.17,-.03),A(t,8.9,-.03))}let r=new C().setFromPoints(n),i=new T(r,new p({color:_e,transparent:!0,opacity:.31}));e.add(i)}function ye(e,t){let r=D(1513755,.45,.6),i=D(E,.52,.58),a=D(3618872,.66,.35),o=D(3355698,.15,.73),s=D(ge,.6,.32),c=new n({color:11512717,fog:!0}),l=new n({color:6841178,fog:!0}),u=new de;e.add(u),M(u,t.map(e=>k(1.42,8.73,e,1.33,.09).translate(0,-.14,0)),i),M(u,t.map(e=>k(1.35,8.9,e,1.33,.33).translate(0,-.62,0)),r),M(u,t.map(e=>k(8.76,9.28,e,1.34,.14).translate(0,-.39,0)),a),M(u,t.map(e=>k(8.98,9.04,e,1.13,.031).translate(0,-.22,0)),l);let d=[],f=[],p=[],m=[];for(let e of t){d.push(j(.4,.3,7.95,e,5,-.42)),d.push(j(1.68,.136,1.07,e,8.23,-.04)),d.push(j(.9,.08,.73,e,8.27,.083));for(let t of[-1,1]){let n=e+t*.68;f.push(j(.25,.14,5.6,n,5.94,-.18)),f.push(j(.38,.36,.67,n,8.68,-.03)),f.push(j(.15,.05,.72,n,8.78,.18));let r=e+t*.39;for(let e=0;e<8;e++){let n=e*.024;m.push(j(.034,.021,.28,r-t*n,8.18,-.023))}p.push(j(.023,.03,4.4,n,5.43,-.095)),p.push(j(.06,.03,.47,n,8.17,-.097))}}M(u,d,o),M(u,f,s),M(u,p,c),M(u,m,l);let h=O(u,new y(10.73,11.56,.33,8),r);h.position.y=-.97,h.rotation.y=Math.PI/8;let ee=O(u,new y(1.41,1.91,.52,8),a);ee.position.y=-.18,ee.rotation.y=Math.PI/8;let te=O(u,new y(1.18,1.32,.21,8),s);te.position.y=.17,te.rotation.y=Math.PI/8;let g=O(u,new y(.88,.97,.025,8),c);g.position.y=.284,g.rotation.y=Math.PI/8;let ne=[],_=[],re=[t[1]+.51,t[2]+.55,t[3]+.58];for(let[e,t]of re.entries()){let n=10.1+e*.17,r=2.54+e*.23;ne.push(j(1.85,.27,.86,t,n,-.63));for(let e of[-1,1]){let i=t+e*.069;ne.push(j(.21,r,.31,i,n,r/2-.57,e*.23)),_.push(j(.034,r*.82,.042,i,n-.18,r/2-.64,e*.23))}ne.push(j(.88,.26,.34,t,n,r-.47)),_.push(j(.7,.037,.12,t,n-.15,r-.49))}M(u,ne,a),M(u,_,c),N(e,t)}function be(e){let t=new h;return t.moveTo(-.56,-1.29),t.lineTo(-.78,-.92),t.lineTo(-.71,1.06),t.lineTo(-.32,1.53),t.lineTo(.56,1.3),t.lineTo(.74,.95),t.lineTo(.66,-1.05),t.lineTo(.22,-1.58),t.closePath(),new x(t,{depth:e,bevelThickness:.035,bevelSize:.035,bevelSegments:1,steps:1}).translate(0,0,-e/2)}function xe(e){let t=[-.49,-1.02,.173,-.54,.87,.173,-.54,.87,.173,-.25,1.2,.173,.42,-.89,.173,.53,.86,.173,.42,-.89,.173,.14,-1.28,.173,-.42,.12,.173,.31,.12,.173,-.42,-.07,.173,.23,-.07,.173,-.42,-.26,.173,.17,-.26,.173],n=new C;n.setAttribute(`position`,new b(t,3));let r=new T(n,new p({color:14208939,transparent:!0,opacity:.48,depthWrite:!1}));e.add(r)}function Se(t,r){let i=new de;i.position.copy(r),t.add(i);let a=new e({color:11183763,emissive:15259809,emissiveIntensity:.16,metalness:.45,roughness:.39}),o=D(2829617,.52,.5),s=D(6184801,.74,.28),c=new n({color:he,transparent:!0,opacity:.07,depthWrite:!1}),l=new p({color:he,transparent:!0,opacity:.58,depthWrite:!1}),u=O(i,be(.13),o,new _(-.22,.1,-.38));u.rotation.z=.17,u.scale.set(.86,1.06,.8);let d=O(i,be(.27),a);d.rotation.z=-.13,d.add(new T(new oe(d.geometry,15),l)),xe(d);let f=O(i,be(.05),c,new _(.33,-.16,.36));f.rotation.z=-.31,f.scale.set(.79,.91,1),f.add(new T(new oe(f.geometry,17),l));let m=O(i,new v(.065,2.36,.064),s,new _(.8,-.04,-.22));m.rotation.z=-.17;let h=O(i,new v(.029,1.96,.029),new n({color:16248783}),new _(-.41,.06,.2));return h.rotation.z=-.13,{group:i,material:a,line:l}}function Ce(){return[new v(.71,.2,.46).rotateY(Math.PI/7),new u(.38).scale(.75,1.06,.64).rotateZ(.18),new v(.34,.67,.24).rotateY(-Math.PI/6).rotateZ(-.12)].map(e=>({geometry:e,edges:new oe(e)}))}function we(e,t,n){let r=new y(.29,.35,.12,8),i=new y(.022,.031,1,6),a=t.flatMap(({x:e,y:t,z:n})=>{let a=t-.31;return[r.clone().translate(e,.025,n),i.clone().scale(1,a,1).translate(e,.08+a/2,n)]});r.dispose(),i.dispose(),M(e,a,n)}var Te=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,P=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function Ee(e){let t={tick:{value:0},aspect:{value:1},pointer:{value:new g},activity:{value:0},tint:{value:new w(14603704)}},n=new r(new i(2,2),new a({uniforms:t,depthTest:!1,depthWrite:!1,fog:!1,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      uniform float tick;
      uniform float aspect;
      uniform vec2 pointer;
      uniform float activity;
      uniform vec3 tint;
      varying vec2 vUv;

      float hash(vec2 point) {
        vec3 q = fract(vec3(point.xyx) * 0.1031);
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }

      float noise(vec2 p) {
        vec2 frame = floor(p);
        vec2 cell = fract(p);
        cell = cell * cell * (3.0 - 2.0 * cell);
        return mix(
          mix(hash(frame), hash(frame + vec2(1.0, 0.0)), cell.x),
          mix(hash(frame + vec2(0.0, 1.0)), hash(frame + 1.0), cell.x),
          cell.y
        );
      }

      void main() {
        vec2 p = vUv - vec2(0.5);
        p.x *= min(aspect, 2.4);
        vec2 drift = pointer * vec2(0.08, -0.07);
        vec2 hazeAt = p - drift;
        float cloud = noise(hazeAt * vec2(4.0, 11.0) + vec2(tick * 0.032, -0.32));
        float gauze = noise(hazeAt * vec2(7.0, 32.0) + vec2(6.4, tick * 0.02));
        float breath = 0.5 + 0.5 * sin(tick * 0.52);
        float distanceToLight = length((hazeAt - vec2(0.13, 0.26)) * vec2(1.09, 1.84));
        float ambientWash = exp(-distanceToLight * distanceToLight * 5.30);
        float cloudStrip = exp(-pow((hazeAt.y - 0.25 + hazeAt.x * 0.14 + (cloud - 0.5) * 0.17) * 5.1, 2.0));
        float narrowStrip = exp(-pow((hazeAt.y + 0.10 - hazeAt.x * 0.19 - (gauze - 0.5) * 0.085) * 13.6, 2.0));
        float lineAngle = (p.x - (0.20 + p.y * 1.58)) * 2.8;
        float shaft = (1.0 - smoothstep(0.03, 0.25, abs(lineAngle))) * ambientWash * (0.35 + breath * 0.18);
        float grain = hash(floor(gl_FragCoord.xy)) - 0.5;

        vec3 color = vec3(0.0032, 0.0035, 0.0043);
        color += vec3(0.0095, 0.0105, 0.016) * ambientWash;
        color += vec3(0.022, 0.020, 0.024) * cloudStrip * gauze * ambientWash;
        color += tint * (0.023 * shaft + 0.006 * narrowStrip * cloud + 0.007 * ambientWash * activity);
        color += vec3(grain * 0.002);
        gl_FragColor = vec4(max(color, 0.0), 1.0);
        ${P}
      }
    `}));return n.frustumCulled=!1,n.renderOrder=-100,e.add(n),t}function De(e,t){let n={tick:{value:0},lane:{value:3.5},direction:{value:-.88},selected:{value:0},activity:{value:0},headings:{value:new f(...t)},tint:{value:new w(14603704)},focusTint:{value:new w(15135594)}},o=new r(new i(18,18),new a({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:Te,fragmentShader:`
      uniform float tick;
      uniform float lane;
      uniform float direction;
      uniform float selected;
      uniform float activity;
      uniform vec4 headings;
      uniform vec3 tint;
      uniform vec3 focusTint;
      varying vec2 vUv;

      float stroke(float value, float width) {
        float aa = max(fwidth(value), 0.009);
        return 1.0 - smoothstep(width, width + aa, abs(value));
      }

      void main() {
        vec2 p = (vUv - 0.5) * vec2(18.0, -18.0);
        float radius = length(p);
        float angle = atan(p.x, p.y);
        vec4 nearest = cos(vec4(angle) - headings);
        float sector = smoothstep(0.777, 0.801, max(max(nearest.x, nearest.y), max(nearest.z, nearest.w)));
        float edge = 1.0 - smoothstep(8.49, 8.62, radius);
        float middle = smoothstep(1.38, 1.62, radius);

        float activeRing = stroke(radius - lane, 0.016);
        float layers = stroke(radius - 3.5, 0.010) + stroke(radius - 5.43, 0.010) + stroke(radius - 7.26, 0.010);
        float collar = stroke(radius - 7.91, 0.014) * 0.42 + stroke(radius - 8.20, 0.008) * 0.43;
        float ticks = step(0.90, cos(angle * 69.0)) * smoothstep(7.91, 7.99, radius) * (1.0 - smoothstep(8.20, 8.22, radius));
        float majorTicks = step(0.97, cos(angle * 24.0)) * smoothstep(6.96, 7.02, radius) * (1.0 - smoothstep(7.24, 7.27, radius));
        float fineGrid = max(stroke(sin(p.x * 5.20), 0.011), stroke(sin(p.y * 5.20), 0.011));
        float baseline = fineGrid * 0.085 + layers * 0.16 + collar * 0.13 + ticks * 0.33 + majorTicks * 0.23;
        float nearSelection = pow(max(0.0, cos(angle - direction)), 18.0);
        float throughSelection = selected * nearSelection * smoothstep(1.5, 1.85, radius);
        float spread = throughSelection * (1.0 - smoothstep(lane, lane + 0.9, radius));
        float search = exp(-21.0 * abs(radius - (1.6 + 6.9 * fract(tick * 0.118))));
        float intensity = baseline + activeRing * (0.13 + throughSelection * 0.51) + spread * 0.03 + search * activity * 0.11;
        vec3 pigment = mix(tint, focusTint, clamp(throughSelection * activeRing * 0.82, 0.0, 1.0));
        gl_FragColor = vec4(pigment, clamp(sector * edge * middle * intensity, 0.0, 0.81));
        ${P}
      }
    `}));return o.rotation.x=-Math.PI/2,o.position.y=.016,o.renderOrder=2,e.add(o),n}function Oe(){return new a({uniforms:{tick:{value:0},offset:{value:0},strength:{value:.24},progress:{value:1},flow:{value:1},tint:{value:new w(14603704)}},transparent:!0,depthWrite:!1,vertexShader:Te,fragmentShader:`
      uniform float tick;
      uniform float offset;
      uniform float strength;
      uniform float progress;
      uniform float flow;
      uniform vec3 tint;
      varying vec2 vUv;

      void main() {
        float lane = vUv.x;
        float visibleLane = 1.0 - smoothstep(progress, progress + 0.05, lane);
        float travel = fract(lane * 1.24 - tick * (0.33 + flow * 0.26) - offset);
        float impulse = exp(-48.0 * abs(travel - 0.69));
        float tail = smoothstep(0.39, 0.69, travel) * (1.0 - smoothstep(0.69, 0.73, travel));
        float energy = strength * (0.51 + impulse * (0.81 + flow * 0.21) + tail * 0.26);
        float sequence = smoothstep(0.2, 0.5, strength);
        float intermittent = mix(0.47 + 0.53 * step(0.31, fract(lane * 21.0)), 1.0, sequence);
        vec3 color = mix(tint, vec3(1.0, 0.97, 0.83), impulse * min(strength * 0.50, 0.73));
        gl_FragColor = vec4(color, clamp(visibleLane * energy * intermittent, 0.0, 0.97));
        ${P}
      }
    `})}function ke(e){let t=new Float32Array(432),n=new Float32Array(144);for(let e=0;e<144;e++){let r=3+e*83%171*.072,i=e*2.399963;t[e*3]=Math.cos(i)*r,t[e*3+1]=.09+e*83%31*.19,t[e*3+2]=Math.sin(i)*r,n[e]=e*17%83/83}let r=new C;r.setAttribute(`position`,new S(t,3)),r.setAttribute(`phase`,new S(n,1));let i={tick:{value:0},pixelRatio:{value:1},activity:{value:0},tint:{value:new w(14603704)}},o=new l(r,new a({uniforms:i,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform float tick;
      uniform float pixelRatio;
      uniform float activity;
      attribute float phase;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        p.y += sin(tick * (0.13 + phase * 0.15) + phase * 18.0) * 0.35;
        p.x += cos(tick * 0.14 + phase * 16.0) * 0.19;
        vec4 view = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * view;
        gl_PointSize = clamp((1.00 + phase * 1.35) * (25.0 / -view.z) * pixelRatio, 1.0, 4.0);
        vAlpha = (0.11 + phase * 0.24) * (0.62 + 0.38 * sin(tick * (0.30 + phase) + phase * 28.0)) * (1.0 + activity * 0.35);
      }
    `,fragmentShader:`
      uniform vec3 tint;
      varying float vAlpha;
      void main() {
        float dotGlow = 1.0 - smoothstep(0.06, 0.5, length(gl_PointCoord - 0.5));
        gl_FragColor = vec4(tint, dotGlow * vAlpha);
        ${P}
      }
    `}));return e.add(o),i}function Ae(e,t){let n=[];for(let e=0;e<4;e++){let t=e*Math.PI/2-Math.PI/8;for(let e=0;e<8;e++){let r=t+e*Math.PI/32,i=r+Math.PI/32;n.push(Math.sin(r),0,Math.cos(r),Math.sin(i),0,Math.cos(i))}}let r=new C;r.setAttribute(`position`,new b(n,3));let i=new p({color:t,transparent:!0,opacity:.82,depthWrite:!1}),a=new T(r,i);return a.renderOrder=3,e.add(a),a}var je=[`atlas`,`pip`,`echo`],Me=[`record`,`chronology`,`terms`,`issues`],Ne=[-.88,.73,2.27,3.9],Pe=[3.5,5.43,7.26],F=new _(0,2.64,0),I=Math.PI*2,Fe=1e3/60,Ie=.75,Le=.08,Re=Math.PI/5;function ze(i,a,l,f){let h=se();h.setClearColor(1052947);let v=h.domElement;i.appendChild(v);let y=new ee;y.fog=new re(2039850,.014);let b=new d(33,1,.1,90),x=Ee(y),S=De(y,Ne),le=ke(y),C=new AbortController,he=ue(),E={ivory:new w(14603704),disabled:new w(9145486),present:new w(13025710),stream:new w(11978696),active:new w(15135594),blocked:new w(16037751),checked:new w(14872795)},ge=Ae(y,E.active),_e=new e({color:4934213,metalness:.55,roughness:.36}),ve=new n({color:10590853,transparent:!0,opacity:.26}),D=new n({color:12761792,transparent:!0,opacity:.44});function O(e,t,n,i=y){let a=new r(e,t);return n&&a.position.copy(n),i.add(a),a}function k(e,t,n,r,i=y){let a=new c(new ce({map:he,color:r,blending:2,opacity:n,transparent:!0,depthWrite:!1}));return a.position.copy(e),a.scale.set(t,t,1),i.add(a),a}ye(y,Ne);let A=k(new _(0,.35,0),8.5,.18,E.ivory),j=Se(y,F),M=k(F,4.8,.36,E.ivory);M.position.z-=.64;let N=new de;N.position.copy(F),y.add(N);for(let[e,t]of[1.4,1.73,2.06].entries())O(new s(t,.013-e*.002,4,68,5.63-e*1),e===0?D:ve,void 0,N).rotation.set(.45+e*.72,.48+e*.72,e*2.3);let be=Ce(),xe=[],Te=new t(.31,.33,25);function P(e,t,n,r=0){let i=e.clone().lerp(t,.34),a=e.clone().lerp(t,.73);i.y+=.21+r,a.y+=.18+r;let o=new ie([e,i,a,t],!1),s=Oe();s.uniforms.offset.value=n;let c=O(new ne(o,30,.025,5),s);return c.renderOrder=4,s.uniforms}function ze(t,n){xe.push(t);let r=new de;r.position.copy(t),y.add(r);let i=new e({color:10657165,emissive:E.ivory.clone(),emissiveIntensity:.09,metalness:.6,roughness:.34}),a=O(n.geometry,i,void 0,r),o=new p({color:E.ivory.clone(),transparent:!0,opacity:.5});a.add(new T(n.edges,o));let s=O(Te,D,new _(0,-.27,0),r);return s.rotation.x=-Math.PI/2,{material:i,prism:a,light:k(new _,1.16,.06,E.ivory,r),wire:o}}let Be=Ne.map((e,t)=>{let n=F;return Pe.map((r,i)=>{let a=e+(i-1)*.08,o=new _(Math.sin(a)*r,2.1-i*.55,Math.cos(a)*r),s=P(n,o,t*.13+i*.27);return n=o,{...ze(o,be[i]),path:s,position:o,branch:Me[t]}})}),Ve=new Map,He=new u(.23).scale(.79,1.63,.79),Ue={geometry:He,edges:new oe(He)};for(let[e,t]of[`routing`,`review`,`security`].entries()){let n=1.51+e*2.06,r=new _(Math.sin(n)*7.92,1.43,Math.cos(n)*7.92);Ve.set(t,{...ze(r,Ue),path:P(F,r,e*.23,.24),position:r})}we(y,xe,_e);let We=new ae(16774103,3.25);We.position.set(-6,8,3);let Ge=new ae(12239071,2.1);Ge.position.set(6,4,-8);let Ke=new o(16245950,11,15,2);Ke.position.set(0,4.4,-.45);let qe=new fe(13552349,3552304,1.72);y.add(We,Ge,Ke,qe);let L=i.closest(`dialog`),Je=`atlas`,R=`vela`,z=`original`,Ye=`legal`,Xe=!1,Ze=!1,B=!0,V=0,H=0,Qe=0,U=0,W=1,G=1,K=Le,q=K,J=null,Y=0,X=new _,$e=new _(0,.1,0),et=new g,tt=new g,Z=E.ivory.clone(),nt=new _(0,.57,0),rt=new g,it=new pe,at=new _,ot=new te,st=[{id:`vela`,object:j.group,radius:1.01},...Be.flatMap(e=>e.map((e,t)=>({id:e.branch,layer:je[t],object:e.prism,radius:.48}))),...Array.from(Ve,([e,t])=>({id:e,object:t.prism,radius:.43}))];function ct(e){let t=v.getBoundingClientRect();rt.set((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),it.setFromCamera(rt,b);let n=1/0,r=null;for(let t of st){if(ot.center.setFromMatrixPosition(t.object.matrixWorld),ot.radius=t.radius+(e.pointerType===`touch`?.11:0),!it.ray.intersectSphere(ot,at))continue;let i=it.ray.origin.distanceToSquared(at);i>=n||(r=t,n=i)}return r}function lt(e,t,n,r,i){e.prism.scale.setScalar(.92+n*.27),e.prism.rotation.set(.12,.23+(i?0:H*(r?.42:.15)),.035),e.material.emissive.copy(t),e.material.emissiveIntensity=.055+n*.32,e.light.material.color.copy(t),e.light.material.opacity=.035+n*.18,e.wire.color.copy(t),e.wire.opacity=.33+n*.53}function ut(e,t,n,r,i){e.tint.value.copy(t),e.tick.value=H,e.strength.value=n,e.progress.value=r,e.flow.value=i}function dt(e){if(V=0,!Xe||document.hidden||L&&!L.open)return;let t=me.matches;if(!t){if(e+Ie<U){Q();return}U=(U&&e-U<Fe?U:e)+Fe}let n=Qe?Math.min(.048,(e-Qe)/1e3):0;Qe=e,t||(H+=n);let r=t?1:1-Math.exp(-n*8),i=t?1:Math.min(H/1.56,1),o=.5+.5*Math.sin(H*.71);Y=t?0:Math.max(0,Y-n*.72),et.lerp(tt,r);let s=Math.abs(q-K)>2e-4;K=s?m.lerp(K,q,r):q;let c=m.clamp(1.15-W/G,0,.58),l=24.2+c*12+(1-i)**2*3.1,u=15.45+c*2.6;b.position.set(Math.sin(K)*l,u,Math.cos(K)*l),b.lookAt($e),b.updateMatrixWorld();let d=je.indexOf(Je),f=Me.indexOf(R),p=Ye===`streams`?E.stream:E.present,ee=z===`verified`||z===`approved`,te=ee?E.checked:E.blocked;Z.lerp(Ye===`streams`?E.stream:E.ivory,r);for(let e of[x,S,le])e.tick.value=H,e.activity.value=Y,e.tint.value.copy(Z);x.pointer.value.copy(et),S.lane.value=Pe[d],S.direction.value=Ne[Math.max(0,f)],S.selected.value=+(f>=0),N.rotation.y=H*-.145,j.group.rotation.set(.05,.56+Math.sin(H*.33)*.35,.035),j.group.position.y=F.y+o*.17;let g=f>=0?Be[f][d].position:Ve.get(R)?.position;ge.position.copy(g??j.group.position),ge.position.y-=g?.32:1.36,ge.scale.setScalar((g?.55:1.05)*(1+Y*.18)),ge.material.opacity=.66+Y*.28,j.material.emissive.copy(Z),j.material.emissiveIntensity=.14+o*.11+Y*.08,j.line.opacity=.45+o*.13,M.material.color.copy(Z),M.material.opacity=.38+o*.08+Y*.12,M.scale.setScalar(4.6+o*.47),A.material.color.copy(Z),A.material.opacity=.12+o*.05+Y*.09,Ke.color.copy(Z),Ke.intensity=12+o*6+Y*6;for(let e of Be)for(let[n,r]of e.entries()){let e=R===r.branch,a=R===`vela`&&n===d,o=z!==`original`&&(r.branch===`chronology`||r.branch===`terms`),s=e?E.active:o?te:a||n===d?p:E.disabled;lt(r,s,n===d?e||o?1:.6:e&&n<d?.53:.13,e,t);let c=e&&n<=d?1:o&&n<=d?.77:a?.66:n===d?.42:.24,l=m.clamp((i-n*.14)*1.75,0,1);ut(r.path,s,c,l,o&&!ee?1.02:.48)}for(let[e,n]of Ve){let r=e===R,a=e===`review`&&z!==`original`,o=r?E.active:a?te:E.disabled;lt(n,o,r?1:a?.64:.21,r,t),ut(n.path,o,r?.97:a?.53:.17,i,.41)}h.render(y,b),(B||s||i<1)&&(a([F,...Be.map(e=>e[d].position)].map(e=>{X.copy(e).add(nt).project(b);let t=(X.x+1)*W/2,n=(1-X.y)*G/2-14;X.copy(e).project(b);let r=(X.x+1)*W/2,i=(1-X.y)*G/2;return{x:t,y:n,tailX:r,tailY:i,visible:Math.abs(X.x)<1.12&&i>0&&i<G}}),W,G),B=!1),t||Q()}function Q(){Ze||V||!Xe||document.hidden||L&&!L.open||(V=requestAnimationFrame(dt))}function ft(){cancelAnimationFrame(V),V=0,Qe=0,U=0,B=!0,Q()}let pt=new ResizeObserver(()=>{W=Math.max(1,i.clientWidth),G=Math.max(1,i.clientHeight);let e=Math.min(devicePixelRatio,W<580?1.15:1.4);h.setDrawingBufferSize(W,G,e),b.aspect=W/G,b.updateProjectionMatrix(),x.aspect.value=b.aspect,le.pixelRatio.value=e,B=!0,Q()});pt.observe(i);let mt=new IntersectionObserver(([e])=>{Xe=e.isIntersecting&&e.intersectionRatio>=.07,ft()},{threshold:[0,.07]});mt.observe(i);let $={signal:C.signal};document.addEventListener(`visibilitychange`,ft,$),me.addEventListener(`change`,ft,$),L?.addEventListener(`close`,ft,$),v.addEventListener(`pointerdown`,e=>{e.button===0&&e.isPrimary&&(J={x:e.clientX,y:e.clientY,angle:q,id:e.pointerId,dragged:!1},v.setPointerCapture(e.pointerId))},$),v.addEventListener(`pointermove`,e=>{let t=!me.matches;if(t&&e.pointerType!==`touch`&&tt.set(m.clamp(e.offsetX/W*2-1,-1,1),m.clamp(e.offsetY/G*2-1,-1,1)),J?.id===e.pointerId){let n=e.clientX-J.x,r=e.clientY-J.y;Math.hypot(n,r)>6&&(J.dragged=!0);let i=J.angle+n*.009;J.dragged&&i!==q&&(q=i,B=!0,t=!0)}let n=String(!J&&e.pointerType!==`touch`&&!!ct(e));v.dataset.hit!==n&&(v.dataset.hit=n),t&&Q()},$),v.addEventListener(`pointerleave`,()=>{tt.set(0,0),v.dataset.hit=`false`},$);for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])v.addEventListener(e,t=>{if(J?.id===t.pointerId){if(e===`pointerup`&&!J.dragged){let e=ct(t);e&&f?.(e.id,e.layer)}J=null,Math.abs(K)<I||(q-=I*Math.trunc(K/I),K%=I)}},$);return v.addEventListener(`webglcontextlost`,()=>{Ze=!0,cancelAnimationFrame(V),pt.disconnect(),mt.disconnect(),C.abort(),v.hidden=!0,l();let e=new Set,t=new Set;y.traverse(n=>{n.geometry&&e.add(n.geometry),n.material&&t.add(n.material)});for(let t of e)t.dispose();for(let e of t)e.dispose();he.dispose(),h.dispose()},{once:!0}),{turn(e){q=e?q+e*Re:Le+Math.round((K-Le)/I)*I,B=!0,Q()},update(e,t,n,r=`legal`){(Je!==e||R!==t||z!==n||Ye!==r)&&(Y=1),B=!0,Je=e,R=t,z=n,Ye=r,Q()}}}export{ze as createExecutionGraph};