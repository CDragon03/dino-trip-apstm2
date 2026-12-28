// 다녀왔습니다: 그린 뒤에 입히는 빛. 구석 그늘, 은은한 빛 번짐, 하늘, 종이 결, 색
const POST = (() => {
  const px = (s, h = 1) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: s, depthBuffer: h > 1, generateMipmaps: false });
  const main = px(4, 2), ao = px(0), ao2 = px(0), b1 = px(0), b2 = px(0), f1 = px(0), f2 = px(0); main.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), oc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), sc = new THREE.Scene(); q.frustumCulled = false; sc.add(q);
  const V = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', D = `varying vec2 v;uniform sampler2D tD;uniform vec2 uN,uP,uR;
float dep(vec2 p){float z=texture2D(tD,p).x*2.-1.;return 2.*uN.x*uN.y/(uN.y+uN.x-z*(uN.y-uN.x));}
vec3 at(vec2 p){float d=dep(p);return vec3((p*2.-1.)*uP*d,-d);}
`;
  const M_ = (f, u) => new THREE.ShaderMaterial({ vertexShader: V, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false });
  const un = { tD: { value: main.depthTexture }, uN: { value: new THREE.Vector2() }, uP: { value: new THREE.Vector2() }, uR: { value: new THREE.Vector2() } };
  const mAO = M_(D + `uniform sampler2D tA;uniform float uWide;void main(){float d0=texture2D(tD,v).x;if(d0>=1.){gl_FragColor=vec4(0.,0.,0.,1.);return;}
vec3 p=at(v);vec2 e=1./uR;vec3 l=p-at(v-vec2(e.x,0.)),r=at(v+vec2(e.x,0.))-p,b=p-at(v-vec2(0.,e.y)),t=at(v+vec2(0.,e.y))-p;
vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t)),B=vec3(0.);
float a=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.2832,o=0.,o2=0.;
for(int i=0;i<14;i++){float k=(float(i)+.5)/14.,g=a+float(i)*2.39996;vec2 s=vec2(cos(g),sin(g))*k*.42/(uP*-p.z)*.5;vec3 q=at(v+s)-p;float L=length(q);o+=max(0.,dot(q,n)/(L+.001)-.12)*smoothstep(.62,.12,L);}
if(uWide>.5)for(int i=0;i<18;i++){float k=(float(i)+.5)/18.,g=a*1.7+float(i)*2.39996;vec2 s=v+vec2(cos(g),sin(g))*(.12+k*1.5)/(uP*-p.z)*.5;if(s.x<0.||s.y<0.||s.x>1.||s.y>1.)continue;vec3 q=at(s)-p;float L=length(q),w=max(0.,dot(q,n)/(L+.001)-.06)*smoothstep(2.4,.3,L);o2+=w;B+=min(texture2D(tA,s).rgb,vec3(1.6))*w;}
gl_FragColor=vec4(B/18.*2.2,1.-min(1.,o/14.*2.1+o2/18.*.85));}`, { ...un, tA: { value: main.texture }, uWide: { value: 1 } });
  // 바닥에 비치는 모습: 반들거리는 정도는 그림의 a 에 적혀 있음
  const r1 = px(0), r2 = px(0), mR = M_(D + `uniform sampler2D tA;uniform mat4 uV;void main(){float gl=1.-texture2D(tA,v).a;gl_FragColor=vec4(0.);if(gl<.02||texture2D(tD,v).x>=1.)return;
vec3 p=at(v),n=normalize((uV*vec4(0.,0.,1.,0.)).xyz),d=normalize(p),r=reflect(d,n);float F=.10+.90*pow(1.-max(dot(-d,n),0.),3.),j=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))),st=.05,L=st*(.4+j);
for(int i=0;i<30;i++){vec3 q=p+r*L;if(q.z>-.1)break;vec2 s=q.xy/-q.z/uP*.5+.5;if(s.x<0.||s.y<0.||s.x>1.||s.y>1.)break;float z=dep(s),e=-q.z-z;if(e>.01&&e<.10+st*1.6){vec2 m=smoothstep(vec2(0.),vec2(.12),s)*smoothstep(vec2(1.),vec2(.88),s);gl_FragColor=vec4(min(texture2D(tA,s).rgb,vec3(1.4)),1.)*gl*F*m.x*m.y*exp(-L*.55);return;}st*=1.10;L+=st;}}`, { ...un, tA: { value: main.texture }, uV: { value: cam.matrixWorldInverse } });
  const blur = d => M_(D + `uniform sampler2D tA;uniform vec2 uD;void main(){float z=dep(v),w=0.;vec4 s=vec4(0.);for(int i=-3;i<=3;i++){vec2 p=v+uD*float(i)/uR;float k=exp(-abs(dep(p)-z)*9.)*exp(-float(i*i)*.12)+1e-4;s+=texture2D(tA,p)*k;w+=k;}gl_FragColor=s/w;}`, { ...un, tA: { value: null }, uD: { value: d } });
  const mB = blur(new THREE.Vector2(1.4, 0)), mC = blur(new THREE.Vector2(0, 1.4));
  const glow = M_('varying vec2 v;uniform sampler2D tA;uniform vec2 uD;uniform float uF;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)*.07);vec3 c=texture2D(tA,v+uD*float(i)).rgb;if(uF>.5)c*=smoothstep(.72,1.25,max(c.r,max(c.g,c.b)));s+=min(c,vec3(2.))*k;w+=k;}gl_FragColor=vec4(s/w,1.);}', { tA: { value: null }, uD: { value: new THREE.Vector2() }, uF: { value: 1 } });
  const out = M_(D + `uniform sampler2D tA,tO,tG,tF,tR,tCl;uniform mat4 uCw;uniform vec3 uC1,uC2,uZ,uSd,uSc;uniform float uCo,uOv;uniform float uAO,uRf,uG,uK,uS,uFo,uFd;uniform vec3 uSky;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 c=texture2D(tA,v).rgb;float d=texture2D(tD,v).x;
if(uFo>0.&&d<1.){float q=dep(v);c=mix(c,texture2D(tF,v).rgb,uFo*smoothstep(1.22,2.3,q/uFd));}
if(d>=1.){vec3 w=normalize((uCw*vec4((v*2.-1.)*uP,-1.,0.)).xyz);float az=atan(w.x,w.y),el=atan(w.z,length(w.xy));vec3 sk=mix(uSky*vec3(1.03,1.0,.96),uZ,smoothstep(-.02,.46,el));sk+=uSc*(pow(max(dot(w,uSd),0.),7.)*.10+pow(max(dot(w,uSd),0.),60.)*.22);c=mix(c,sk,uS);vec4 k=texture2D(tCl,vec2(az*.55+.12,(el-.03)/.52));if(uOv>0.){vec2 q=vec2(az*.22,el*.9);float o=texture2D(tCl,q+vec2(0.,.30),2.5).a*.5+texture2D(tCl,q*vec2(1.8,1.3)+vec2(.37,.1),2.).a*.5;c=mix(c,mix(mix(uC2,uSky,.35),mix(uC1,uSky,.25),smoothstep(.1,.9,o)),uOv*uS*smoothstep(.04,.30,el)*.7);}float ka=k.a*uCo*(1.-uOv*.72)*uS*smoothstep(.03,.12,el)*smoothstep(.55,.42,el);if(k.a>.004)c=mix(c,mix(mix(uC2,uSky,.45),mix(uC1,uSky,.12),smoothstep(.22,.92,k.r/k.a)),ka*.9);}
if(uRf>0.){vec4 r=texture2D(tR,v)*uRf;c=c*(1.-r.a*.75)+r.rgb;}
if(uAO>0.){vec4 a=texture2D(tO,v);float o=mix(1.,a.w,uAO);c*=mix(vec3(.34,.23,.25),vec3(1.),o)+a.rgb*uAO*.85;}
if(uG>0.)c+=texture2D(tG,v).rgb*uG;
float mx=max(c.r,max(c.g,c.b));if(mx>.74)c*=mix(1.,(.74+.32*(1.-exp(-(mx-.74)/.32)))/mx,uK);
float l=dot(c,vec3(.2126,.7152,.0722));
float vb=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));c=mix(c,mix(vec3(l),c,1.24-.26*smoothstep(.10,.60,vb))*mix(vec3(.955,.985,1.06),vec3(1.025,1.0,.965),smoothstep(.02,.55,l)),uK);
vec2 q=v-.5;c*=1.-uK*.24*smoothstep(.30,.82,length(q*vec2(1.,.86)));
c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));
c*=1.+(n2(gl_FragCoord.xy*.55)-.5)*.022+(h(floor(gl_FragCoord.xy))-.5)*.012;
gl_FragColor=vec4(c,1.);}`, { ...un, tA: { value: main.texture }, tO: { value: ao.texture }, tG: { value: b1.texture }, uAO: { value: 1 }, uG: { value: .3 }, uK: { value: 1 }, uS: { value: 1 }, uSky: { value: new THREE.Color() }, tF: { value: f1.texture }, tR: { value: r1.texture }, uRf: { value: 0 }, uFo: { value: 0 }, uFd: { value: 5 }, tCl: { value: cloudTex() }, uCw: { value: cam.matrixWorld }, uC1: SKYL.uC1, uC2: SKYL.uC2, uCo: SKYL.uCo, uOv: SKYL.uOv, uZ: SKYL.uA, uSd: { value: new THREE.Vector3() }, uSc: { value: new THREE.Color() } });
  const run = (m, t) => { q.material = m; gl.setRenderTarget(t); gl.render(sc, oc); }, S2 = new THREE.Vector2(); let w = 0, h = 0, fo = 0;
  return {
    draw() {
      gl.getDrawingBufferSize(S2); if (S2.x != w || S2.y != h) { w = S2.x; h = S2.y; main.setSize(w, h); const a = Math.max(2, w >> 1), b = Math.max(2, h >> 1); ao.setSize(a, b); ao2.setSize(a, b); r1.setSize(a, b); r2.setSize(a, b); b1.setSize(w >> 2 || 2, h >> 2 || 2); b2.setSize(w >> 2 || 2, h >> 2 || 2); f1.setSize(w >> 1 || 2, h >> 1 || 2); f2.setSize(w >> 1 || 2, h >> 1 || 2); un.uR.value.set(a, b); }
      const u = out.uniforms, k = U.all.value; TOP(); GLASS.tick(); gl.setRenderTarget(main); gl.render(scene, cam);
      un.uN.value.set(cam.near, cam.far); const t = Math.tan(rad(cam.fov) / 2); un.uP.value.set(t * cam.aspect, t); gl.shadowMap.needsUpdate = false;
      u.uAO.value = slow < 2 ? k * .95 : 0; u.uG.value = slow < 3 ? .24 * k : 0; u.uK.value = .35 + .65 * k; u.uS.value = PLACE[era].box && !PLACE[era].out || era == 'gyeot' || era == 'gn' ? 0 : k; u.uSky.value.copy(scene.background); u.uSd.value.copy(sun.position).sub(sun.target.position).normalize(); u.uSc.value.copy(sun.color).multiplyScalar(sun.intensity * .5);
      mAO.uniforms.uWide.value = slow < 1 ? 1 : 0; u.uRf.value = slow < 1 ? k : 0;
      if (u.uRf.value > 0) { run(mR, r1); mB.uniforms.tA.value = r1.texture; run(mB, r2); mC.uniforms.tA.value = r2.texture; run(mC, r1); }
      if (u.uAO.value > 0) { run(mAO, ao); mB.uniforms.tA.value = ao.texture; run(mB, ao2); mC.uniforms.tA.value = ao2.texture; run(mC, ao); }
      if (u.uG.value > 0) { const g = glow.uniforms; g.uF.value = 1; g.tA.value = main.texture; g.uD.value.set(3 / w, 0); run(glow, b1); g.uF.value = 0; g.tA.value = b1.texture; g.uD.value.set(0, 7 / h); run(glow, b2); g.tA.value = b2.texture; g.uD.value.set(8 / w, 0); run(glow, b1); }
      // 바짝 다가간 장면에서는 뒤쪽을 살짝 흐리게
      const D_ = C.p.distanceTo(C.t); fo += ((C.fix && slow < 2 && k > .99 && D_ < 4.6 ? .85 : 0) - fo) * .06; u.uFo.value = fo > .02 ? fo : 0; u.uFd.value = D_;
      if (u.uFo.value) { const g = glow.uniforms; g.uF.value = 0; g.tA.value = main.texture; g.uD.value.set(.0011, 0); run(glow, f2); g.tA.value = f2.texture; g.uD.value.set(0, .0011 * w / h); run(glow, f1); }
      run(out, null);
    }
  };
})();
