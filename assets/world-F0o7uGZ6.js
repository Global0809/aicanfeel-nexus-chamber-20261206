import{A as e,B as t,C as n,D as r,E as i,F as a,G as o,H as s,I as c,J as l,K as u,L as d,M as f,N as p,O as m,P as h,R as ee,S as g,T as _,U as v,V as te,X as y,Y as b,Z as x,_ as ne,a as S,b as C,c as w,d as T,f as re,g as E,h as D,i as ie,j as O,k as ae,l as k,m as oe,n as se,p as A,q as j,r as ce,s as M,t as le,u as N,v as P,w as F,x as I,y as ue,z as de}from"./webgl-D9ZdVNbP.js";import{t as fe}from"./index-DSdnYbbJ.js";var pe=class extends te{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let t=new S;t.deleteAttribute(`uv`);let n=new e({side:1}),r=new e,a=new c(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new i(t,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let s=new I(t,r,6),l=new O;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),s.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),s.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),s.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),s.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),s.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),s.setMatrixAt(5,l.matrix),this.add(s);let u=new i(t,L(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let d=new i(t,L(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let f=new i(t,L(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let p=new i(t,L(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let m=new i(t,L(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let h=new i(t,L(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function L(e){return new m({color:0,emissive:16777215,emissiveIntensity:e})}var R=`
  varying vec2 vUv;
  varying vec3 vWorld;

  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,me=`
  float hash(vec2 p) {
    vec3 v = fract(vec3(p.xyx) * .1031);
    v += dot(v, v.yzx + 33.33);
    return fract((v.x + v.y) * v.z);
  }

  float noise2(vec2 p) {
    vec2 base = floor(p);
    vec2 blend = fract(p);
    blend = blend * blend * (3.0 - 2.0 * blend);
    return mix(mix(hash(base), hash(base + vec2(1., 0.)), blend.x),
               mix(hash(base + vec2(0., 1.)), hash(base + vec2(1.)), blend.x), blend.y);
  }

  float grain(vec2 p) {
    return noise2(p) * .62 + noise2(p * 2.19 + 3.40) * .26 + noise2(p * 5.43) * .12;
  }
`;function he(e){let t={value:0},n={value:.5},r={value:new N(15657685)},a={value:new x},o={value:0},c={value:3},l={value:1},u={uTime:t,uBreath:n,uTint:r,uFocus:a,uEvent:o,uEventAge:c,uReveal:l},d=new i(new k(13.1,12),new s({uniforms:u,vertexShader:R,fragmentShader:`
        varying vec3 vWorld;
        uniform vec3 uTint, uFocus;
        uniform float uTime, uBreath, uEvent, uEventAge, uReveal;
        ${me}

        void main() {
          vec2 p = vWorld.xz;
          float distanceToFocus = length(p - uFocus.xz);
          float wave = exp(-pow((distanceToFocus - uEventAge * 8.7) / .21, 2.)) * uEvent;
          float focusLight = exp(-pow(distanceToFocus * .26, 2.));
          float waveFalloff = 1. - smoothstep(5.5, 13., distanceToFocus);
          float wet = grain(p * .38 + vec2(uTime * .03, uTime * -.033));
          float reflection = exp(-pow((p.x + .9 + p.y * .24) / 2.5, 2.)) * exp(-abs(p.y + 2.4) * .145);
          float trace = pow(.5 + .5 * sin(p.y * .63 + wet * .53 - uTime * .17), 3.);
          float cnc = abs(p.x - .29 * p.y);
          float slotWidth = fwidth(cnc) * .8 + .009;
          float bevels = 1. - smoothstep(slotWidth, slotWidth * 2.4, min(abs(cnc - 2.90), abs(cnc - 3.05)));
          float joints = 1. - smoothstep(slotWidth, slotWidth * 2.4, min(abs(p.x - 7.55), abs(p.x + 7.55)));
          float panels = smoothstep(-10.0, -5.4, p.y) * (1. - smoothstep(8.1, 11., p.y));
          float spill = exp(-pow(distanceToFocus * .12, 2.));
          vec3 stoneReflect = vec3(.61, .48, .30) * reflection * (.12 + wet * .18) * (.62 + trace * .38);
          vec3 mark = mix(vec3(.014,.017,.022), vec3(.23,.19,.11), .29 + reflection * .59) * (bevels * .65 + joints * .21) * panels;
          vec3 signal = mix(vec3(.672, .673, .579), uTint, .42) * focusLight * (.013 + uBreath * .016);
          stoneReflect += vec3(.025, .035, .069) * spill * (.24 + .32 * wet);
          signal += wave * uTint * waveFalloff * .38;
          float dim = mix(.19, 1., uReveal);
          gl_FragColor = vec4(stoneReflect + mark + signal, (.46 + uBreath * .064) * dim);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,blending:2}));return d.rotation.x=-Math.PI/2,d.position.y=.008,e.add(d),{time:t,breath:n,tint:r,focus:a,event:o,eventAge:c,reveal:l,signal:new s({uniforms:u,vertexShader:R,fragmentShader:`
      varying vec2 vUv;
      uniform vec3 uTint;
      uniform float uTime, uBreath, uEvent;
      void main() {
        float travel = fract(vUv.x * 1.14 - uTime * .71);
        float bead = exp(-pow((travel - .51) / .067, 2.));
        float tail = exp(-pow((travel - .66) / .15, 2.)) * .32;
        vec3 light = mix(uTint, vec3(.83, .95, .24), .57 + .29 * bead);
        gl_FragColor = vec4(light * (.25 + (bead + tail) * (.9 + uEvent * .70)) * (.86 + uBreath * .16), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}}var z=Math.PI*2;function B(e,t,n,r=0,a=0,o=0){let s=new i(t,n);return s.position.set(r,a,o),e.add(s),s}function V(e,t,n,r,i=0,a=z){let o=B(e,new l(t,n,8,Math.ceil(t*17+20),a),r,0,i,0);return o.rotation.x=-Math.PI/2,o}function H(e,t,n,r,i,a,o){let s=new I(t,n,r),c=new O;for(let e=0;e<r;e++){let t=e/r*z;c.position.set(Math.sin(t)*i,a,Math.cos(t)*i),c.rotation.set(0,t,0),o?.(c,e),c.updateMatrix(),s.setMatrixAt(e,c.matrix)}return e.add(s),s}function U(e){let t=new Map;for(let n of e.children)n.isMesh&&!n.isInstancedMesh&&(t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(n));for(let[n,r]of t){if(r.length<2)continue;let t=r.map(e=>(e.updateMatrix(),e.geometry.clone().applyMatrix4(e.matrix))),i=ce(t);for(let e of t)e.dispose();if(i){for(let t of r)e.remove(t),t.geometry.dispose();B(e,i,n)}}}function ge(e,n){B(e,new T(13.15,13.8,.48,12),n.stone,0,-.251,0),B(e,new T(13.77,13.88,.094,12),n.shell,0,-.488,0),B(e,new T(12.63,11.45,.74,12),n.dark,0,-.848,0),B(e,new T(11.25,10.87,.33,12),n.stone,0,-1.362,0),B(e,new T(10.83,9.22,1.06,12),n.dark,0,-1.996,0);let r=new P;r.position.y=.001,r.rotation.x=-Math.PI/2,e.add(r);for(let[e,i]of[8.12,8.41,10.23,11.63,11.93].entries())B(r,new t(i,i+(e===2?.011:.025),96),n.subdued);for(let e=0;e<12;e++){let i=e*Math.PI/6+.039,a=e%3==0;B(r,new t(11.7,11.73,13,1,i,.32),a?n.pale:n.perimeter),B(r,new t(11.79,11.839,12,1,i+.012,.1),n.subdued),a&&B(r,new t(11.35,11.44,8,1,i,.061),n.perimeter)}H(e,new S(.043,.022,.11),n.perimeter,96,11.52,.002,(e,t)=>{e.scale.z=t%8==0?2.8:1}),H(e,new S(.8,.084,.42),n.dark,24,12.87,-.079),H(e,new S(.35,.013,.044),n.pale,12,12.68,.007),H(e,new S(1.61,.25,.66),n.dark,12,13.19,-.265),H(e,new S(.43,.038,.081),n.perimeter,24,13.63,-.473),U(r),U(e)}function W(e,t){B(e,new S(1.58,.32,1.18),t.dark,0,.34,0);let n=[];for(let r=0;r<4;r++){let i=B(e,new S(1.34-r*.06,.085,.87),r%2?t.enamel:t.shell,0,.62+r*.24,0);i.rotation.y=-.27+r*.19,B(i,new S(.61,.012,.046),t.live,0,.051,.28),B(i,new S(.34,.012,.023),t.pale,-.13,.052,.16),n.push(i)}return B(e,new S(.29,.87,.12),t.shell,-.59,.68,-.42).rotation.z=-.35,(e,t)=>{for(let[r,i]of n.entries()){let n=Math.sin(e*.85+r*.45)*.043;i.position.x=t*(.28-r*.13),i.position.y=.62+r*.24+t*(.055+r*.113+n),i.rotation.y=-.27+r*.19+t*(.13+r*.043)}}}function _e(e,t){let n=B(e,new C(.65,1),t.dark,0,1.08,0);n.add(new F(new oe(n.geometry),t.edge));let r=V(e,.93,.037,t.pale,1.05),i=V(e,1.01,.033,t.live,1.05,Math.PI*1.6),a=V(e,.88,.036,t.enamel,1.05,Math.PI*1.75);return B(e,new T(.11,.39,.73,8),t.shell,0,.32,0),(e,t)=>{let o=e*.4;r.rotation.set(.68+t*Math.sin(o)*.24,.4,o),i.rotation.set(1.19,.2+t*Math.sin(o)*.37,.64-o*.78),a.rotation.set(-.52,-.62,o*.57),n.rotation.y=o*.43}}function ve(e,t){let n=[];for(let r=-1;r<=1;r++){let i=new P;i.position.x=r*.45,i.position.z=-Math.abs(r)*.18,e.add(i);let a=1.46+(1-Math.abs(r))*.36;B(i,new S(.29,a,.43),t.dark,0,a/2+.14,0),B(i,new S(.31,.19,.46),t.enamel,0,a+.15,0),B(i,new S(.27,.075,.48),t.pale,0,a+.275,0),B(i,new S(.06,a*.76,.017),t.live,0,a/2+.14,.224),B(i,new S(.12,a*.63,.044),t.shell,-.104,a/2+.16,.23),n.push({tower:i,column:r})}return(e,t,r,i)=>{let a=i!==`original`,o=i===`verified`||i===`approved`;for(let{tower:e,column:i}of n)e.position.x=i*(.45+t*(a?.3:.14)),e.position.y=t*(.08+r*.08+(a&&i?.16:0)),e.rotation.z=o?0:-i*t*(.035+Number(a)*.058)}}function ye(e,t){let n=new P;n.position.y=1.06,e.add(n),B(n,new A(.4),t.enamel);let r=B(n,new l(.67,.033,8,40,Math.PI*1.66),t.live),i=B(n,new l(.81,.072,8,40,Math.PI*1.42),t.shell);for(let n of[-1,1]){let r=B(e,new S(.2,1.18,.25),t.dark,n*.58,.49,0);r.rotation.z=-n*.34,B(r,new S(.064,.75,.025),t.pale,0,.11,.138)}return(e,t,a,o)=>{let s=o===`verified`||o===`approved`,c=Math.sin(e*.56)*t;r.rotation.set(.22+c*.26,.39+c*.39,-.3+e*.36+Number(s)),i.rotation.set(.24,.42,-.62-c*.28),n.position.y=1.06+t*(.06+a*.14)}}function G(e,t){let n=new P;n.position.y=1,n.rotation.y=.04,e.add(n),B(n,new l(.78,.13,8,6),t.dark),B(n,new l(.77,.052,7,6),t.enamel,0,0,.108),B(n,new l(.62,.024,6,6),t.live,0,0,.126);let r=new P;return r.rotation.z=Math.PI/4,n.add(r),B(r,new S(.41,.41,.2),t.enamel),B(r,new S(.098,.31,.018),t.live,0,0,.104),(e,t,i,a)=>{let o=Number(a===`approved`)*(.15+t*.35);n.rotation.y=.04-o*1.18,r.position.z=.12*t+o*.88,r.position.y=o*.32+i*t*.038,r.rotation.y=o*1.4,r.rotation.z=Math.PI/4+o*1.6}}function be(e,t,n,i){let o=[W,_e,ve,ye,G],s=new T(1.48,1.35,2.63,8),c=new r({visible:!1});return t.map((t,r)=>{let l=new P;l.position.copy(t),l.rotation.y=(2-r)*.19,e.add(l),B(l,new T(1.12,1.39,.27,8),n.dark,0,.12,0),B(l,new T(1.11,1.17,.125,8),n.shell,0,.3,0),B(l,new T(.93,1.04,.075,8),n.stone,0,.4,0);let u=V(l,1.42,.033,n.subdued,.034,Math.PI*1.82),d=B(l,new a(3.5,3.5),i,0,.02,0);d.rotation.x=-Math.PI/2,H(l,new S(.14,.062,.18),n.perimeter,8,1.1,.35);let f=new P;f.position.y=.48,l.add(f);let p=n.pale.clone(),m=o[r](f,{...n,live:p}),h=B(l,s,c,0,1.45,0);return h.userData.station=r,{halo:u,upper:f,footGlow:d,pick:h,lights:p,update:m,activity:0}})}var K=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;function xe(e,t,n){let r=B(e,new a(23.6,13.3),new s({uniforms:t,vertexShader:K,fragmentShader:`
      varying vec2 vUv;
      uniform float uTime, uBreath, uReveal;
      void main() {
        vec2 p = vUv - .5;
        vec2 ap = abs(p);
        float edge = 1. - smoothstep(.20, .49, max(ap.x, ap.y));
        float lens = exp(-length(p * vec2(5.1, 7.9)) * 2.1);
        float arc = exp(-length(p * vec2(3.7, 11.2)) * 5.5);
        float cinder = exp(-length(p * vec2(16.3, 29.1)) * 5.6);
        float glow = exp(-ap.y * 67.) * exp(-ap.x * 12.);
        float streak = glow * (.62 + .38 * sin(p.x * 61. - uTime * .44)) * .23;
        float aurora = exp(-length(p * vec2(4.6, 10.5)) * 1.95);
        float density = (.24 * lens + .52 * arc + .74 * cinder + streak + .027 * aurora) * edge;
        vec3 color = mix(vec3(.41,.44,.51), vec3(1.43,1.20,.80), clamp(arc * .80 + cinder, 0., 1.));
        gl_FragColor = vec4(color, density * (.86 + uBreath * .14) * uReveal);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,depthWrite:!1,side:2,transparent:!0,blending:2}),n.x,n.y,n.z);r.rotation.y=-.16,r.renderOrder=7}function q(e,t,n,r){let i=t.clone().sub(e).normalize(),a=new x(1,0,0);a.addScaledVector(i,-a.dot(i)).normalize().applyAxisAngle(i,r);let o=e.clone().addScaledVector(a,-.12),s=e.clone().addScaledVector(a,.12),c=t.clone().addScaledVector(a,n),l=t.clone().addScaledVector(a,-n);return new M().setAttribute(`position`,new E([...o,...s,...c,...l],3)).setAttribute(`uv`,new E([0,0,1,0,1,1,0,1],2)).setIndex([0,1,2,2,3,0])}function Se(e,t,n){return new s({uniforms:{...e,uGain:{value:t},uColor:{value:new N(n)}},vertexShader:K,fragmentShader:`
      varying vec2 vUv;
      uniform float uTime, uBreath, uReveal, uGain;
      uniform vec3 uColor;
      void main() {
        vec2 p = vUv;
        float center = abs(p.x - .5) * 2.;
        float falloff = pow(max(0., 1. - center), 1.77);
        float ray = .83 + .17 * sin(p.x * 39. + sin(p.y * 11. - uTime * .38));
        float end = 1. - smoothstep(.57, 1., p.y);
        float start = mix(.28, 1., smoothstep(0., .18, p.y));
        float ripple = .72 + .28 * sin(uTime * .38 + p.y * 5.2 + p.x * 7.);
        float opacity = falloff * ray * ripple * start * end * (.092 + uBreath * .072) * uGain;
        gl_FragColor = vec4(uColor, opacity * uReveal);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,depthWrite:!1,side:2,forceSinglePass:!0,transparent:!0,blending:2})}function Ce(e,t,n){let r=n.flatMap(([e,t,n])=>[0,Math.PI*.54].map(r=>q(e,new x(...t),n,r))),i=B(e,ce(r),t);i.renderOrder=5;for(let e of r)e.dispose()}function we(e,t){let n=new x(.56,5.25,-15.22);xe(e,t,n);let r=Se(t,1.04,16378582),i=Se(t,1.31,14214124);Ce(e,r,[[-9,.4,4.1,1.74],[-5.9,1.7,6.6,1.08],[-3.5,1.25,2.1,.91],[3.4,.48,2.9,1.3],[5.45,0,5.3,.78],[9.45,1.21,3.5,1.41]].map(([e,t,r,i])=>[n,[e,t,r],i]));let a=new x(-8.17,10.26,-22.7),o=new x(10.72,9.88,-24.6);Ce(e,i,[[a,[1.3,.44,4.11],2.7],[a,[-2.9,.43,3.7],1.31],[o,[4.9,1.34,4.44],2.15]])}function J(e,t=.22){return e.onBeforeCompile=e=>{e.uniforms.uSlateIntensity={value:t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSlatePoint;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSlatePoint = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`
        #include <common>
        varying vec3 vSlatePoint;
        uniform float uSlateIntensity;
        float grit(vec3 p) {
          vec3 i = fract(p * vec3(.1031,.11369,.13787));
          i += dot(i, i.yxz + 19.19);
          return fract((i.x + i.y) * i.z);
        }
      `).replace(`#include <color_fragment>`,`
        #include <color_fragment>
        vec3 slab = vSlatePoint;
        float px = max(length(dFdx(slab)), length(dFdy(slab)));
        float mottling = .51 + .22 * sin(slab.x * 1.53 + sin(slab.z * .81 + slab.y * 1.29)) * sin(slab.z * 1.43);
        float speck = grit(floor(slab * 29.)) * (1. - smoothstep(.005, .038, px));
        float striation = .5 + .5 * sin(slab.x * 47. + slab.z * 18. + mottling * 2.);
        float abrasion = mottling * .67 + speck * .10 + striation * .19 * (1. - smoothstep(.004, .041, px));
        diffuseColor.rgb *= 1. - uSlateIntensity * (.56 - abrasion * .60);
      `).replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor + (abrasion - .48) * uSlateIntensity, 0., 1.);
      `)},e}var Y=Math.PI*2,X=e=>_.euclideanModulo(Math.sin(e*25.7134)*17149.3515,1),Te=`
  float hash21(vec2 p) {
    vec3 n = fract(vec3(p.xyx) * .1031);
    n += dot(n, n.yzx + 33.33);
    return fract((n.x + n.y) * n.z);
  }

  float noise21(vec2 p) {
    vec2 q = floor(p);
    vec2 f = fract(p);
    f *= f * (3. - 2. * f);
    return mix(mix(hash21(q), hash21(q + vec2(1., 0.)), f.x),
        mix(hash21(q + vec2(0., 1.)), hash21(q + 1.), f.x), f.y);
  }

  float strata(vec2 p) {
    return noise21(p) * .61 + noise21(p * 2.6 + 8.2) * .27 + noise21(p * 5.13) * .12;
  }
`;function Ee(e,t){let n=B(e,new o(112,40,24),new s({uniforms:t,vertexShader:`
      varying vec3 vBearing;
      void main() {
        vBearing = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,fragmentShader:`
      varying vec3 vBearing;
      uniform float uTime, uBreath, uReveal;
      uniform vec2 uPointer;
      ${Te}
      void main() {
        vec3 bearing = normalize(vBearing);
        vec3 sun = normalize(vec3(.164, -.035, -.985));
        float vista = atan(bearing.x, -bearing.z);
        float height = bearing.y;
        float cloudBend = strata(vec2(vista * 1.18 - uTime * .018 + uPointer.x * .054, height * 4. + .86));
        vec2 wind = vec2(vista * 2.20 + uTime * .021, height * 21.2 + cloudBend * 1.54 + uPointer.y * .092);
        float cloud = smoothstep(.35, .74, strata(wind));
        float dawn = exp(-pow((height - .025) / .141, 2.0));
        float air = smoothstep(-.095, .43, height);
        float sides = 1. - exp(-length(bearing - sun) * 3.4);
        vec3 horizon = mix(vec3(.027, .039, .059), vec3(.108, .098, .093), dawn);
        vec3 zenith = vec3(.020, .038, .068) + vec3(.013, .028, .054) * sides;
        vec3 sky = mix(horizon, zenith, air);
        sky = mix(sky, vec3(.022, .029, .043) * (1.1 + dawn * .40), cloud * .83);
        float distanceToSun = length(bearing - sun);
        float aura = exp(-distanceToSun * 6.9);
        float corona = exp(-distanceToSun * 21.);
        float window = exp(-pow((height - .035) / .105, 2.)) * exp(-abs(vista - .168) * 2.9);
        float edgeCloud = smoothstep(.43, .51, cloud) * (1. - smoothstep(.52, .71, cloud));
        sky += vec3(.43, .30, .16) * aura * (.48 + uBreath * .12);
        sky += vec3(.28, .22, .15) * window * (.11 + edgeCloud * .24);
        sky += vec3(.95, .81, .59) * corona * .19 * (1. - cloud * .38);
        sky *= mix(.104, 1.0, uReveal);
        gl_FragColor = vec4(sky, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,side:1,depthWrite:!1,fog:!1}));n.renderOrder=-9}function De(e){let t=[[-3.4,41.6,2.31,2.6,0],[1.9,38.7,1.85,2.18,-.12],[7.6,35.1,1.73,1.92,.84],[14.1,27.88,2.31,1.83,2.65],[18.9,20.16,2.86,1.58,4.91],[22.8,13.74,2.11,1.09,5.58],[26,6.73,1.15,.73,5.79],[27.3,3.35,.12,.18,5.15]],n=t.map(([n,r,i,a,o],s)=>{let c=o*e,l=s/(t.length-1)*e*4;return[[c-i,n+l,r-a],[c-i*.84,n+l,r+a],[c+i*.66,n,r+a],[c+i,n,r-a*.71],[c+i*.59,n+.08,r-a*1.08],[c-i*.67,n+l+.25,r-a*1.1]]}),r=new M,i=[[],[],[]];for(let e=0;e<n.length-1;e++){let t=n[e],r=n[e+1];for(let e=0;e<t.length;e++){let n=(e+1)%t.length;(e===1?i[1]:e>2&&e!==4?i[2]:i[0]).push(...t[e],...t[n],...r[e],...r[e],...t[n],...r[n])}}let a=i.flat(),o=0;for(let[e,t]of i.entries())r.addGroup(o,t.length/3,e),o+=t.length/3;return r.setAttribute(`position`,new E(a,3)),r.computeVertexNormals(),{geometry:r,profile:n.map(e=>e[4])}}function Oe(e,t){let n=new P;n.rotation.y=.165,e.add(n);let r=[t.rib,t.ribShadow,t.ribFacet],i=[],a=new O;for(let[e,t]of[1,-.85,.3].entries()){let{geometry:o,profile:s}=De(t),c=new I(o,r,4);for(let t=0;t<4;t++){let n=t*3+e;a.position.set(0,(X(n+23)-.5)*2.4,0),a.rotation.set(0,n/12*Y,0),a.scale.set(.84+X(n+3)*.42,.88+X(n+2)*.2,1),a.updateMatrix(),c.setMatrixAt(t,a.matrix);for(let e=1;e<s.length-1;e++){let t=new x(...s[e]).applyMatrix4(a.matrix),n=new x(...s[e+1]).applyMatrix4(a.matrix);i.push(...t,...n)}}n.add(c)}let o=new M().setAttribute(`position`,new E(i,3));n.add(new F(o,new g({color:12037514,transparent:!0,opacity:.19,toneMapped:!1})))}function ke(e,t){let n=[],r=[],i=[[9,-2.66,.03],[14,-2.93,.15],[20,-3.1,.24],[28,-3.34,.88],[40,-3.66,3.6],[56,-3.92,5.9],[73,-5.1,5.08]];for(let e=0;e<i.length;e++){let[t,a,o]=i[e];for(let s=0;s<112;s++){let c=s/112*Y,l=(X(s+e*9)-.5)*(e*.45+.1),u=a+(.54+.36*Math.sin(c*9+e)-.17*Math.sin(c*16+e))*o+(X(s+e*102)-.55)*o*.7;if(n.push(Math.cos(c)*(t+l),u,Math.sin(c)*(t+l)),e===i.length-1)continue;let d=e*112+s,f=e*112+(s+1)%112;r.push(d,f,d+112,d+112,f,f+112)}}let a=new M().setAttribute(`position`,new E(n,3)).setIndex(r);a.computeVertexNormals(),B(e,a,t.land)}function Ae(e,t){let n=new v([[-2.4,0],[2.4,0],[2.05,4.9],[1.48,6.1],[-.73,6],[-2.09,4.12]].map(([e,t])=>new y(e,t))),r=new p([new y(-.67,.18),new y(.75,.18),new y(.65,4.39),new y(.26,4.99),new y(-.46,4.64)]);n.holes.push(r);let i=new D(n,{depth:.84,bevelEnabled:!0,bevelThickness:.13,bevelSize:.1,bevelSegments:1,steps:1}).translate(0,0,-.42),a=new I(i,t.spire,16),o=new I(new S(.057,4.2,.056),t.horizonEdge,a.count),s=new O,c=new x;for(let e=0;e<a.count;e++){let t=(e+.45)/a.count*Y,n=45.3+X(e+42)*15.8,r=.66+X(e*2.7+15)*.75;s.position.set(Math.sin(t)*n,-4.62,Math.cos(t)*n),s.rotation.set(0,t+Math.PI,(X(e+6)-.5)*.2),s.scale.set(1.03+X(e+9)*.5,r,1.2),s.updateMatrix(),a.setMatrixAt(e,s.matrix),c.set(-.73,2.44,.39).applyMatrix4(s.matrix),s.position.copy(c),s.scale.set(1,r,1),s.updateMatrix(),o.setMatrixAt(e,s.matrix)}e.add(a,o)}function je(e,t){let n=new v([[-.48,-.49],[.48,-.49],[.55,.19],[.34,.43],[-.41,.53],[-.55,.16]].map(([e,t])=>new y(e,t))),r=new D(n,{depth:.42,bevelEnabled:!0,bevelThickness:.082,bevelSize:.062,bevelSegments:1,steps:1}).translate(0,0,-.21),i=new I(r,t.fragment,75),a=new O;for(let e=0;e<i.count;e++){let t=Math.floor(e/5),n=e%5,r=X(e+65),o=t*Y/15+(n-2)*.032+r*.013,s=20.4+X(t*3+9)*14.17+n*.57,c=n===2?1:.44+r*.23,l=(.93+X(t+58)*5.5)*c;a.position.set(Math.sin(o)*s,-2.82+l*.48,Math.cos(o)*s),a.rotation.set((r-.5)*.24,o+r*.58,(X(e+2)-.5)*.15),a.scale.set(.67+r*.58,l,.54+.31*r),a.updateMatrix(),i.setMatrixAt(e,a.matrix)}e.add(i)}function Me(e,t){let n=[.86,2.09,3.14,4.31,5.49],r=new I(new S(1,1,1),t.ribShadow,n.length*3),i=new I(new S(1,1,1),t.ribFacet,n.length*3*2),a=new O;for(let[e,t]of n.entries())for(let n=0;n<3;n++){let o=14.64+n*3.81,s=-.5-n*.86,c=new x(Math.sin(t)*o,s,Math.cos(t)*o),l=new x(Math.cos(t),0,-Math.sin(t));a.position.copy(c),a.rotation.set(0,t,0),a.scale.set(2.9-n*.24,.41,3.68),a.updateMatrix(),r.setMatrixAt(e*3+n,a.matrix);for(let t=0;t<2;t++){let r=(t?1:-1)*(1.02-n*.1);a.position.copy(c).addScaledVector(l,r),a.position.y+=.21,a.scale.set(.033,.024,3.4),a.updateMatrix(),i.setMatrixAt(e*6+n*2+t,a.matrix)}}e.add(r,i)}function Ne(e,t){let n=new s({uniforms:t,vertexShader:`
      varying vec2 vUv;
      varying vec3 vPosition;
      void main() {
        vUv = uv;
        vPosition = (modelMatrix * vec4(position, 1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vPosition, 1.);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying vec3 vPosition;
      uniform float uTime, uBreath, uReveal;
      uniform vec2 uPointer;
      ${Te}
      void main() {
        vec2 p = vUv - .5;
        float vignette = 1. - smoothstep(.15, .50, abs(p.x));
        float height = p.y + .24;
        float fade = 1. - smoothstep(.21, .70, abs(height));
        float ridge = exp(-pow(height * 4.6, 2.));
        float aerial = strata(vec2(p.x * 7. + uTime * .129 + uPointer.x * .14, p.y * 8.2 - uTime * .041 + uPointer.y * .105));
        float seams = pow(.5 + .5 * cos(height * 21. + p.x * -13. + aerial * .58), 17.);
        float shimmer = .31 + .69 * aerial;
        float lit = exp(-pow((p.x + .10) * 2.5, 2.));
        float haze = vignette * fade * (ridge * shimmer * .29 + seams * lit * .039);
        haze *= (.73 + uBreath * .20) * uReveal;
        float warm = pow(lit, 2.52);
        vec3 cool = mix(vec3(.31,.43,.58), vec3(.57,.65,.71), shimmer);
        gl_FragColor = vec4(mix(cool, vec3(1.0, .82, .58), warm), haze);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1,side:2,blending:2});for(let[t,r]of[-32,-18.4,-10.6].entries()){let i=B(e,new a(78-t*15,21-t*4.5),n,-1.9,1.5+t*-.98,r);i.rotation.y=(t-1)*.12,i.renderOrder=2+t}}function Pe(t){let n={uTime:{value:0},uBreath:{value:.5},uReveal:{value:1},uPointer:{value:new y}},i={rib:J(new e({color:1909027,metalness:.17,roughness:.85}),.32),ribShadow:new e({color:1382170,metalness:.36,roughness:.59}),ribFacet:J(new e({color:4278097,metalness:.41,roughness:.63}),.28),land:J(new e({color:725017,metalness:.28,roughness:.88,side:2}),.29),fragment:new e({color:1976372,metalness:.38,roughness:.63}),spire:J(new e({color:989218,metalness:.51,roughness:.65}),.28),horizonEdge:new r({color:10267330})};return Ee(t,n),ke(t,i),Ae(t,i),je(t,i),Me(t,i),Oe(t,i),Ne(t,n),we(t,n),{update(e,t,r,i){n.uTime.value=e,n.uBreath.value=t,n.uReveal.value=r,n.uPointer.value.copy(i)}}}var Fe=[[[-1.02,-1.69],[-.51,-1.96],[.73,-1.78],[1.08,-1.42],[1.08,.95],[.55,1.57],[.04,1.68],[-.17,1.94],[-.8,1.92],[-1.13,1.53]],[[-.93,-1.85],[-.39,-2.15],[.51,-2.01],[1.05,-1.45],[1.05,.28],[.88,.45],[.88,1.07],[1.05,1.31],[.48,2.09],[-.67,2.21],[-1.12,1.31]],[[-.91,-1.93],[-.61,-2.06],[.81,-1.59],[1.02,-1.19],[1.02,1.48],[.76,1.74],[.38,1.74],[.16,2.22],[-.62,2.25],[-.98,1.68]]],Z={left:-.51,right:-.295,bottom:-.68,top:1.4,slant:.075};function Ie(e){let t=new v(e.map(([e,t])=>new y(e,t))),{left:n,right:r,bottom:i,top:a,slant:o}=Z;return t.holes.push(new p([new y(n,i+o),new y(r,i-o),new y(r,a-o),new y(n,a+o)])),new D(t,{depth:.14,bevelEnabled:!0,bevelThickness:.056,bevelSize:.036,bevelSegments:1,steps:1}).translate(0,0,-.06)}function Le(e){let t=e;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function Re(e,t,n){if(e>Z.left&&e<Z.right&&t>Z.bottom&&t<Z.top)return!1;let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function ze(e,t,n){let r=Le(t),i=[],a=[];for(let e=0;e<4700;e++){let t=e%4,o=(r()*2-1)*1.08,s=(r()*2-1)*2.24,c=t<2?1:-1;if(!Re(o,s,n)||t===1&&Math.abs(o)<.66&&Math.abs(s)<1.36)continue;let l=(r()*r()-.35)*(t===0?.15:.8);i.push(o*(1+l*.065),s+l*.16,(.115+Math.abs(l))*c),a.push(r())}let o=new M().setAttribute(`position`,new E(i,3)).setAttribute(`aPhase`,new E(a,1));return new d(o,new s({uniforms:e,vertexShader:`
      uniform float uTime, uBreath, uImpulse, uRatio, uReveal;
      attribute float aPhase;
      varying float vRadiance;
      varying float vPhase;
      void main() {
        vec3 p = position;
        float edge = smoothstep(.39, 1.05, abs(p.x)) + smoothstep(1.09, 2.02, abs(p.y));
        float pass = pow(.5 + .5 * cos(p.y * 2.1 + p.x * 1.8 - uTime * 1.63), 10.);
        float sound = sin(aPhase * 57. + uTime * (.83 + aPhase));
        p.z += sound * (.063 + edge * .045) * uReveal;
        p.x += sin(uTime * .59 + aPhase * 103.) * .029 * (1.0 + uImpulse);
        vec4 view = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * view;
        gl_PointSize = clamp((17. + aPhase * 42.) * uRatio / max(1., -view.z), 1.0, 4.2 * uRatio);
        vRadiance = (.22 + edge * .31 + pass * .50 + sound * .13 + uBreath * .11 + uImpulse * .30);
        vPhase = aPhase;
      }
    `,fragmentShader:`
      uniform vec3 uTint;
      uniform float uReveal;
      varying float vRadiance;
      varying float vPhase;
      void main() {
        float radius = length(gl_PointCoord - .5);
        float bead = (1. - smoothstep(.05, .46, radius)) * .82 + exp(-radius * 12.) * .25;
        float alpha = bead * vRadiance * mix(.25, 1.0, uReveal);
        vec3 silver = mix(vec3(.69,.84,1.04), vec3(1.22,1.09,.86), smoothstep(.17, .72, vPhase));
        vec3 light = mix(silver, uTint, smoothstep(.72, 1., vPhase) * .59);
        gl_FragColor = vec4(light * (1.22 + vRadiance * .77), alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1,blending:2}))}function Be(e,t,r,i,a){let o=[],s=(e,t,n,r,i)=>o.push(e,t,i,n,r,i);for(let o of[-1,1]){let c=o*.133;for(let e=0;e<15;e++){let n=1.29-e*.169,r=-.21+(e+t)%4*.065,i=.27+(e*9+t*8)%17*.028;s(r,n,Math.min(.74,r+i),n,c),e%3==0&&s(.76,n,.81,n,c)}s(-.78,-1.53,-.78,1.42,c),s(-.78,1.42,-.6,1.61,c),s(.8,1.34,.8,-.21,c),s(.8,-.81,.8,-1.19,c),s(.8,-1.19,.56,-1.54,c),s(Z.left,Z.bottom+Z.slant,Z.left,Z.top+Z.slant,c),s(Z.right,Z.bottom-Z.slant,Z.right,Z.top-Z.slant,c),s(Z.left,Z.top+Z.slant,Z.right,Z.top-Z.slant,c);for(let e=0;e<19;e++)s(-.63+e*.061,-1.265,-.63+e*.061,-1.2+e%3*.021,c);let l=r.map(([e,t])=>new x(e,t,o*.139));e.add(new n(new M().setFromPoints(l),i));let u=r.map(([e,t])=>new x(e*.926,t*.91,o*.144));e.add(new n(new M().setFromPoints(u),a))}e.add(new F(new M().setAttribute(`position`,new E(o,3)),a))}function Ve(e){return new s({uniforms:e,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform float uTime, uReveal, uBreath, uImpulse;
      uniform vec3 uTint;
      void main() {
        float offset = abs(vUv.x - .5);
        float filament = exp(-offset * 22.);
        float bleed = exp(-offset * 7.9);
        float tips = smoothstep(0., .105, vUv.y) * (1. - smoothstep(.92, 1., vUv.y));
        float bars = .75 + .25 * cos(vUv.y * 33. - uTime * 1.43);
        float trace = pow(.5 + .5 * cos(vUv.y * 8.4 - uTime * 1.22), 8.);
        vec3 color = mix(vec3(1.24, 1.03, .73), uTint, .34 + uImpulse * .41);
        float opacity = (filament * .97 + bleed * (.21 + .15 * trace)) * tips * bars;
        gl_FragColor = vec4(color, opacity * mix(.08, .87 + uBreath * .13, uReveal));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,side:2,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:2})}function Q(e,n){let r=new P;e.add(r);let i=new P;i.rotation.x=-Math.PI/2,r.add(i);let o=[];for(let e=0;e<120;e++){let t=e*Math.PI/60,n=Math.cos(t),r=Math.sin(t),i=2.9,a=e%5?.065:.16;o.push(n*i,r*i,0,n*(i-a),r*(i-a),0)}i.add(new F(new M().setAttribute(`position`,new E(o,3)),n.edge));for(let e=0;e<4;e++){let r=e*Math.PI/2,o=B(i,new t(2.91,2.929,35,1,r+.16,Math.PI/2-.26),n.subdued),s=e%2==0?n.pale:n.perimeter;B(i,new t(2.97,3.022,17,1,r+.42,.19),s),o.position.z=-.04;let c=B(i,new a(.23,.04),s,Math.cos(r)*3.2,Math.sin(r)*3.2);c.rotation.z=r}return r}function He(n,i){let o=new P;n.add(o),B(o,new T(3.28,3.67,.36,12),i.dark,0,.16),B(o,new T(3.3,3.41,.018,12),i.perimeter,0,.34),B(o,new T(3.15,3.3,.12,12),i.stone,0,.43),B(o,new T(2.57,2.83,.23,12),i.dark,0,.51);let s=B(o,new t(2.3,2.36,72),i.perimeter,0,.636);s.rotation.x=-Math.PI/2;let c=Q(o,i),l=new P;o.add(l);let d={uTime:{value:0},uBreath:{value:.5},uImpulse:{value:0},uRatio:{value:1},uReveal:{value:1},uTint:{value:new N(15724260)}},p=J(new ae({color:6384242,emissive:2437951,emissiveIntensity:.13,transparent:!0,opacity:.34,roughness:.38,metalness:.69,clearcoat:.61,clearcoatRoughness:.26,depthWrite:!0,forceSinglePass:!0}),.36),m=new e({color:10459780,emissive:9273960,emissiveIntensity:.21,metalness:.72,roughness:.38,transparent:!0,opacity:.6,depthWrite:!1}),h=new g({color:12833494,transparent:!0,opacity:.45,toneMapped:!1}),ee=new g({color:16314316,transparent:!0,opacity:.76,toneMapped:!1}),_=new S(2.36,4.68,.38),v=new r({visible:!1}),te=new a(.31,(Z.top-Z.bottom)*.96),y=Ve(d),b=[-1,0,1].map((e,t)=>{let n=new P,r=Fe[t];l.add(n),B(n,Ie(r),[p,m]),B(n,te,y,(Z.left+Z.right)*.5,(Z.bottom+Z.top)*.5,.006),Be(n,t,r,ee,h),n.add(ze(d,92+t*69,r));let i=B(n,_,v);return i.userData.station=`core`,{folio:n,side:e,hit:i}}),x=new P;o.add(x);let ne=new r({color:16051152,transparent:!0,opacity:.36,toneMapped:!1,side:2}),C=Array.from({length:6},(e,n)=>{let r=n/6*Math.PI*2;return[new t(3.34,3.386,26,1,r+.02,.62),new t(3.49,3.508,17,1,r+.14,.44)]}).flat(),w=B(x,ce(C),ne);w.rotation.set(.31,.54,-.44),w.scale.set(1.12,.88,1);for(let e of C)e.dispose();let re=new P;l.add(re);let E=new f(.17),D=new r({color:15983541,transparent:!0,opacity:.62,toneMapped:!1}),ie=new I(E,D,12);re.add(ie);let k=new O;for(let e=0;e<12;e++){let t=-2.86+e%3*.25,n=-.2+e*.123,r=e%2*.55-.25;k.position.set(t,n,r),k.rotation.set(e*.53,e*.27,e*.81),k.scale.set(.51+e%3*.21,1.24-e%4*.21,.62),k.updateMatrix(),ie.setMatrixAt(e,k.matrix)}let oe=le(),se=new u(new j({map:oe,color:16771782,transparent:!0,opacity:.6,depthWrite:!1,blending:2}));se.position.set(.17,4.34,-1.12),o.add(se);let A=B(o,new a(8.8,2.5),new r({map:oe,color:15850671,transparent:!0,opacity:.5,depthWrite:!1,blending:2}),0,.646,0);return A.rotation.x=-Math.PI/2,{root:o,picks:b.map(({hit:e})=>e),update(e,t,n,r,i,a){d.uTime.value=e,d.uBreath.value=t,d.uImpulse.value=n,d.uRatio.value=a,d.uTint.value.copy(r),d.uReveal.value=i,c.position.y=1.22+t*.24,c.rotation.y=e*.058,l.position.y=3.97+t*.23+n*.14,l.rotation.y=.15+Math.sin(e*.35)*.17,l.rotation.z=Math.sin(e*.39)*.023,x.position.y=3.98+t*.17,x.rotation.set(.12+Math.sin(e*.4)*.12,-.18+Math.sin(e*.15)*.41,e*.075),ne.opacity=(.34+t*.16+n*.18)*(.19+i*.81),re.rotation.y=-Math.sin(e*.45)*.19,re.position.y=(t-.5)*.63,D.opacity=(.47+t*.24)*i;for(let{folio:e,side:t}of b)e.position.set(t*(1.24+i*.48+n*.13),t*.39,Math.abs(t)*.6-t*.51),e.rotation.y=t*(.38+i*.25+n*.09),e.rotation.z=t*-.137,e.scale.set(1.04+t*-.113,1.14+t*.035,1.02);p.opacity=.18+i*.31,m.opacity=.09+i*(.56+t*.1),h.opacity=(.45+t*.14+n*.17)*(.33+i*.67),ee.opacity=(.6+t*.19+n*.18)*(.36+i*.64),se.material.opacity=(.47+t*.31+n*.11)*(.22+i*.78),se.scale.set(8.45+t*1.2,9.5,1),A.material.opacity=(.39+t*.25)*i}}}var $=[new x(-8.45,0,4.35),new x(-4.59,0,1.25),new x(0,0,3.75),new x(4.63,0,1.22),new x(8.42,0,3.76)],Ue=[2.48,2.61,3.04,2.55,2.69],We=new x(0,0,-3.75),Ge=1e3/60,Ke=[{orbit:-.26,height:-.68,range:.3},{orbit:.22,height:-.45,range:-.7},{orbit:.14,height:.72,range:.4},{orbit:-.14,height:-.38,range:-.65},{orbit:.16,height:-.81,range:.65}],qe={original:new N(15789281),stale:new N(16044420),revised:new N(15981468),blocked:new N(16761221),corrected:new N(15263135),verified:new N(15135594),approved:new N(15791785)};function Je(){return{dark:J(new e({color:1119255,metalness:.58,roughness:.51}),.26),stone:J(new e({color:1645340,metalness:.47,roughness:.71}),.43),shell:new e({color:5724497,metalness:.76,roughness:.34}),enamel:new e({color:10000775,metalness:.52,roughness:.34}),live:new r({color:15135594,toneMapped:!1}),pale:new r({color:14933705,toneMapped:!1}),warning:new r({color:15713663,toneMapped:!1}),confirmed:new r({color:15135594,toneMapped:!1}),subdued:new r({color:4934721}),perimeter:new r({color:8749419,toneMapped:!1}),edge:new g({color:15063214,transparent:!0,opacity:.48,toneMapped:!1})}}function Ye(e,t,n){return t.map(t=>{let r=We.clone().lerp(t,.92),i=We.clone().lerp(t,.32),a=i.clone().lerp(r,.53),s=new x(t.z*.12,0,Math.abs(t.x)*.12),c=new w([i,a.add(s),r].map(e=>e.setY(.057)));return{path:c,cable:B(e,new b(c,29,.03,6,!1),n.subdued),pulse:B(e,new o(.078,10,8),n.live)}})}function Xe(e,t){let n=new P;e.add(n);let r=$[2];return{group:n,branches:[-3.82,-1.62,1.62,3.82].map((e,i)=>{let a=i===1||i===2,s=new x(e*.65,.25,.32-(a?.31:0)),c=s.clone().setY(.39),l=new x(0,1.03,r.z),u=new x(e*.57,.46,r.z-.88),d=new w([l,u,c]),p=B(n,new b(d,24,.027,6,!1),t.subdued);return B(n,new T(.32,.4,.17,8),t.dark,e,.1,s.z),B(n,new T(.29,.32,.049,8),t.shell,e,.205,s.z),{path:d,node:B(n,new f(.245),t.subdued,e,.44,s.z),cable:p,bead:B(n,new o(.06,10,8),t.live),affected:a}})}}function Ze(e,t,n){let i=new I(new a(1,1),new r({map:n,color:197638,opacity:.81,transparent:!0,depthWrite:!1}),t.length),o=new O;for(let[e,n]of t.entries()){let r=e===t.length-1;o.position.copy(n).add(new x(.23,.015,.46)),o.rotation.set(-Math.PI/2,0,-.4),o.scale.set(r?8.9:4.56,r?8.6:4.18,1),o.updateMatrix(),i.setMatrixAt(e,o.matrix)}i.renderOrder=1,e.add(i)}function Qe(e,t,n,i){let a=se();a.setClearColor(592653),a.toneMapping=4,a.toneMappingExposure=1.12;let o=a.domElement;o.setAttribute(`aria-hidden`,`true`),e.append(o);let s=new te;s.fog=new ne(2435117,.014);let l=new h(40,1,.2,165),u=new x,f=new x(0,2.13,-.6),p=new x,m=new x,g=new y,v=new y,b=new y,S=new de,C=-.15,w=C,T=C,D=0,O=0,ae=1,k=1,oe=0,A=0,j=0,ce=0,N=[0,0,0],F=1,I=1,L=null,R=null,me=new Map,z=null,B=null,V=`original`,H=1,U=1,W=0,_e=!1,ve=!1,ye=!1,G=!0,K=0,xe=0,q=0,Se=-3,Ce=new pe,we=new ie(a);s.environment=we.fromScene(Ce,.08).texture,s.environmentIntensity=.63,Ce.dispose(),we.dispose();let J=Je(),Y=new P;s.add(Y),ge(Y,J);let X=he(Y),Te=Pe(s),Ee=le(),De=new r({map:Ee,color:15135594,opacity:.35,transparent:!0,depthWrite:!1,blending:2}),Oe=He(s,J);Oe.root.position.copy(We),Ze(Y,[...$,We],Ee);let ke=be(s,$,J,De),Ae=[...ke.map(e=>e.pick),...Oe.picks],je=Ye(s,$,J),Me=Xe(s,J),Ne=new ue(12964063,5326906,1.23),Fe=new re(16773069,3.12);Fe.position.set(.55,10.1,-18);let Z=new c(15656395,53,19,2);Z.position.set(0,4.5,We.z);let Ie=new re(13424880,.49);Ie.position.set(-9,7,11),s.add(Ne,Fe,Z,Ie);let Le=[];for(let e=0;e<268;e++){let t=e*2.399963,n=1.9+e*73%140/10;Le.push(Math.sin(t)*n,.31+e*29%81*.1,Math.cos(t)*n)}let Re=new M().setAttribute(`position`,new E(Le,3)),ze=new d(Re,new ee({color:14143929,size:.034,opacity:.59,transparent:!0,depthWrite:!1}));s.add(ze);function Be(e,t){let n=Math.abs(T-w)>2e-4,r=Math.abs(O-D)>2e-4,i=Math.abs(k-ae)>2e-4,a=Math.abs(ce-j)>2e-4,o=Math.abs(I-F)>2e-4,s=Math.abs(A-oe)>.001;w=_.lerp(w,T,n?t:1),D=_.lerp(D,O,r?t:1),ae=_.lerp(ae,k,i?t:1),j=_.lerp(j,ce,a?t:1),F=_.lerp(F,I,o&&!e?Math.min(1,t*.57):1),oe=_.lerp(oe,A,s?t:1);let c=H<=700,u=U<=470&&H>U,d=c&&!u,m=H/U,h=Math.max(0,1-m),ee=$[B],te=Ke[B],y=j*(c?.58:1),b=y*(te?.orbit??0),x=y*(te?.height??0),ne=y*(te?.range??0),S=Math.abs(N[0]-b)+Math.abs(N[1]-x)+Math.abs(N[2]-ne)>.001,C=S?t:1;N[0]=_.lerp(N[0],b,C),N[1]=_.lerp(N[1],x,C),N[2]=_.lerp(N[2],ne,C);let re=_.clamp(_.radToDeg(2*Math.atan(.369/m)),46,82),E=(c&&!u?re:40+Math.max(0,1.29-m)*13)+(1-F)*3.5,ie=_.lerp(c?28.1:23.8,c?18.6:14.1,D)+j*(d?2.9:1.53)+(1-F)*(c?1.5:4.1)+N[2]+h*.64,se=_.lerp(c?10:8.55,5.75,D)+oe+j*(d?-.75:.92)-(1-F)*3.85+N[1];ee?p.copy(ee).multiplyScalar(.14+j*.26+D*.54):p.set(0,0,-.55),p.y=2.13+(1-F)*.48+D*.02;let M=f.distanceToSquared(p)>2e-6;if(f.lerp(p,M?t:1),G||a||o){l.fov=E;let e=u?Math.min(417,H*.48):_.clamp(H*.32,340,495),t=c&&!u?0:-H*.19*(1-F),n=c&&!u?U*.12*(1-F):U*.045*(1-F),r=(d?0:e*.47*j)+t,i=(d?U*.224*j:0)+n;l.setViewOffset(H,U,r,i,H,U)}let le=w-(1-F)*.13+N[0],P=Math.min(ie*ae,c?33.6:32);return l.position.set(f.x+Math.sin(le)*P,Math.max(2.65,se),f.z+Math.cos(le)*P),l.lookAt(f),l.updateMatrixWorld(),e?g.set(0,0):g.lerp(v,t*.65),n||r||i||a||o||s||M||S}function Ve(e){if(W=0,ve)return;let n=fe.matches;if(!n&&!G&&e+.85<q){Q();return}n?q=0:!q||e+.85<q||e-q>Ge*1.5?q=e+Ge:q+=Ge;let r=xe?Math.min((e-xe)/1e3,.05):0;xe=e,n||(K+=r);let i=n?0:K,o=n?1:1-Math.exp(-r*6.4),c=Be(n,o),d=n?.5:.5+Math.sin(K*.85)*.5,f=K-Se,p=n?0:Math.exp(-f*1.8),h=V===`verified`||V===`approved`,ee=V!==`original`&&!h;X.time.value=i,X.breath.value=d,X.tint.value.lerp(qe[V]??qe.original,n?1:1-Math.exp(-r*3.65));let v=$[B??z];v&&(!n||B!==null)?m.copy(v):m.set(0,0,0),m.x+=(g.x*Math.cos(w)+g.y*Math.sin(w))*4,m.z+=(-g.x*Math.sin(w)+g.y*Math.cos(w))*4,X.focus.value.lerp(m,n?1:o*.64),X.event.value=p,X.eventAge.value=f,X.reveal.value=F,Oe.update(i,d,p,X.tint.value,F,a.getPixelRatio()),Te.update(i,d,F,g),ze.rotation.y=i*.023,ze.position.y=.08+d*.19,Z.intensity=(38+d*12+p*8)*(.52+F*.48),Z.position.x=X.focus.value.x*.13,Z.position.z=We.z+X.focus.value.z*.13,Ne.intensity=.2+F*.74,Fe.intensity=.47+F*2.24,Ie.intensity=.2+F*.41,s.environmentIntensity=.18+F*.24,De.opacity=.26+d*.105,ze.material.opacity=.21+F*.32,J.perimeter.color.setHex(8749419).multiplyScalar(.81+d*.18+p*.13);for(let[e,t]of je.entries()){let r=e===B||e===z,a=e===2&&ee;t.cable.material=r||a?X.signal:J.subdued,t.pulse.visible=F>.56&&(r||a||B===null),t.pulse.material=r||a?J.live:J.pale,t.path.getPoint(n?.73:(K*(r?.46:.22)+e*.18)%1,t.pulse.position),t.pulse.scale.setScalar(r||a?.98+d*.33+p*.24:.52+d*.2);let s=ke[e];s.halo.material=r||a?J.live:J.subdued,s.lights.color.copy(r||a?J.live.color:J.pale.color),s.activity=_.lerp(s.activity,+!!r,n?1:o),s.upper.position.y=.48+s.activity*(.1+d*.1),s.footGlow.visible=r||a,s.update(i,s.activity,d,V)}if(Me.group.visible=B===2||B===3||B===4&&V!==`original`,Me.group.visible)for(let e of Me.branches){let t=e.affected&&V!==`original`,r=h?J.confirmed:J.warning;e.cable.material=t?X.signal:J.subdued,e.node.material=e.bead.material=t?r:J.subdued,e.bead.visible=t,e.node.scale.setScalar(t?.94+d*.19+p*.28:1),e.path.getPoint(n?.6:(K*.43+(h?.13:0))%1,e.bead.position)}if(a.render(s,l),G||c){let e=(e,t,n=0)=>(u.copy(e).setY(t),n&&(u.x+=Math.sin(w)*n,u.z+=Math.cos(w)*n),u.project(l),{x:(u.x+1)*H/2,y:(1-u.y)*U/2,visible:Math.abs(u.x)<1.045&&Math.abs(u.y)<1&&u.z<1});t($.map((t,n)=>e(t,Ue[n])),H,U,e(We,H<=700?3.82:U<=470?3.95:2.77,1.18)),G=!1}_e&&!document.hidden&&!n&&Q()}function Q(){ye||ve||document.hidden||W||(W=requestAnimationFrame(Ve))}function Qe(){H=Math.max(1,e.clientWidth),U=Math.max(1,e.clientHeight);let t=Math.min(devicePixelRatio,H<=700?1.35:1.55,Math.sqrt((H<=700?135e4:245e4)/(H*U)));a.setDrawingBufferSize(H,U,t),G=!0,Q()}let $e=new IntersectionObserver(([e])=>{_e=e.isIntersecting,_e&&(xe=0,q=0,Q())});$e.observe(e);let et=new ResizeObserver(Qe);et.observe(e),Qe();function tt(e){if(I===0)return null;let t=o.getBoundingClientRect();b.set((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),S.setFromCamera(b,l);let[n]=S.intersectObjects(Ae,!1);return n?.object.userData.station??null}function nt(e){k=_.clamp(e,.73,1.24),Q()}function rt(){let[e,t]=me.values();return Math.hypot(e.x-t.x,e.y-t.y)}o.addEventListener(`pointerdown`,e=>{I&&(e.pointerType===`touch`&&me.size<2&&(me.set(e.pointerId,{x:e.clientX,y:e.clientY}),o.setPointerCapture(e.pointerId),me.size===2)?(R={distance:Math.max(1,rt()),zoom:k},L=null,z=null):e.isPrimary&&e.button===0&&(L={id:e.pointerId,x:e.clientX,y:e.clientY,moved:!1,orbit:T,pitch:A},o.setPointerCapture(e.pointerId)))}),o.addEventListener(`pointermove`,e=>{let t=me.get(e.pointerId);if(t&&(t.x=e.clientX,t.y=e.clientY,R))nt(R.zoom*R.distance/Math.max(1,rt()));else if(e.isPrimary){if(fe.matches||v.set(_.clamp(e.offsetX/H*2-1,-1,1),_.clamp(e.offsetY/U*2-1,-1,1)),L?.id===e.pointerId){let t=e.clientX-L.x,n=e.clientY-L.y;Math.hypot(t,n)>6&&(L.moved=!0),L.moved&&(T=L.orbit-t*.006,A=_.clamp(L.pitch-n*.025,-5.8,6.5),z=null,o.style.cursor=`grabbing`,Q())}else e.pointerType===`mouse`&&(z=tt(e),o.style.cursor=z===null?``:`pointer`,Q())}});function it(e){me.delete(e.pointerId)&&R&&(R=null,L=null)}o.addEventListener(`pointerup`,e=>{if(it(e),L?.id===e.pointerId){if(!L.moved){let t=tt(e);t!==null&&i?.(t)}L=null,o.style.cursor=``}}),o.addEventListener(`pointerleave`,()=>{v.set(0,0),z=null,o.style.cursor=``,Q()}),o.addEventListener(`wheel`,e=>{if(!I||e.ctrlKey||e.metaKey||!e.deltaY)return;e.preventDefault();let t=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?U:1);nt(k*Math.exp(_.clamp(t,-550,550)*.00131))},{passive:!1});for(let e of[`pointercancel`,`lostpointercapture`])o.addEventListener(e,e=>{it(e),L?.id===e.pointerId&&(L=null),o.style.cursor=``});let at=()=>{fe.matches&&v.set(0,0),_e&&(xe=0,q=0,Q())};return fe.addEventListener(`change`,at),document.addEventListener(`visibilitychange`,at),o.addEventListener(`webglcontextlost`,()=>{ye=!0,cancelAnimationFrame(W),W=0,et.disconnect(),$e.disconnect(),fe.removeEventListener(`change`,at),document.removeEventListener(`visibilitychange`,at),o.hidden=!0,_e=!1,n()},{once:!0}),{setEntered(e,t=!1){I=+!!e,t&&(F=I),e||(T=C,A=0,O=0,k=1),G=!0,Q()},setObscured(e){e!==ve&&(ve=e,ve?(cancelAnimationFrame(W),W=0):(xe=0,q=0,G=!0,Q()))},setStation(e,t){let n=Number.isInteger(e)&&e>=0&&e<$.length?e:null;(n!==B||t!==V)&&(Se=K,G=!0),B=n,V=t,Q()},setDocked(e){let t=+!!e;ce!==t&&(ce=t,G=!0,Q())},resetCamera(){T=C,A=0,O=0,k=1,G=!0,Q()},focusCamera(e){O=+!!e,k=1,G=!0,Q()},turn(e){T+=e*Math.PI/6,G=!0,Q()},zoomBy(e){Number.isFinite(e)&&e>0&&nt(k*e)},refreshLayout(){G=!0,Q()}}}export{Qe as createWorld};