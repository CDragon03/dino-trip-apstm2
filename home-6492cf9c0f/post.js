// 다녀왔습니다: 그린 뒤에 입히는 빛. 구석 그늘, 은은한 빛 번짐, 하늘, 종이 결, 색
const WHITE_ = new THREE.Color(1, 1, 1);
/** 빛줄기 속에 떠다니는 먼지. 창 네모 안의 한 점에서 해 반대쪽으로 내려온 자리에만 있음 */
const MOTE = (() => {
  const n = 150, P = Array.from({ length: n }, () => ({ u: rnd(-1, 1), v: rnd(-1, 1), s: rnd(.15, 1), a: rnd(0, 6.28), k: rnd(.5, 1) ** 2 })), o = new THREE.Object3D(), sd = V3(); let m, last = 0;
  return { tick(on) {
    if (!on) { if (m) m.visible = false; return; }
    if (!m) { m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: dot_('mote', [[0, 1], [.3, .7], [1, 0]]), color: '#fff3d6', transparent: true, opacity: .8, depthWrite: false }), n); m.frustumCulled = false; m.renderOrder = 4; scene.add(m); }
    m.visible = true; const T = U.time.value, W = U.win.value.filter(w => w.z > 0); sd.copy(U.sd.value);
    P.forEach((q, i) => {
      const j = i % W.length, w = W[j], u = ((q.u + 1 + Math.sin(T * .11 + q.a) * .12 + T * .006) % 2 + 2) % 2 - 1, v = ((q.v + 1 + Math.sin(T * .09 + q.a * 2) * .10 - T * .008) % 2 + 2) % 2 - 1, z = w.y + v * w.w, s = q.s * z / sd.z * .96;
      const f = Math.min(1, (1 - Math.abs(u)) * 5) * Math.min(1, (1 - Math.abs(v)) * 5) * (.55 + .45 * Math.sin(T * .8 + q.a * 3));
      o.position.set(w.x + u * w.z - sd.x * s, U.winY.value[j] - sd.y * s, z - sd.z * s); o.quaternion.copy(cam.quaternion); o.scale.setScalar(.015 * q.k * f + 1e-5); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  } };
})();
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
  // 빛줄기: 눈에서 물건까지 가는 길의 여러 자리에서, 해 쪽으로 가는 줄이 창을 지나는지를 바닥의 햇살(world.js 의 shine)과 같은 셈으로 봄. 사람과 가구(TOP)가 가린 자리는 비움
  const v1 = px(0), v2 = px(0), mV = M_(D + `uniform mat4 uCw;uniform vec4 uWin[8];uniform float uWinY[8],uT;uniform vec3 uRef;uniform vec2 uWinX[8];uniform vec3 uSd,uTc,uCp;uniform sampler2D uTop;
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float beam(vec3 w){float o=0.,Y=0.;for(int i=0;i<8;i++){if(uWin[i].z<=0.)break;float t=(uWinY[i]-w.y)/uSd.y;if(t<.02||t>4.5||w.x<uWinX[i].x||w.x>uWinX[i].y)continue;vec3 p=w+uSd*t;vec2 q=p.xz-uWin[i].xy,d=uWin[i].zw-.05-abs(q);float s=.010+.022*t;
float a=smoothstep(-s,s,d.x)*smoothstep(-s,s,d.y)*mix(1.,smoothstep(-s,s,abs(q.x)-.045),.85)*exp(-t*.30)*smoothstep(.10,.75,t);if(a>o){o=a;Y=uWinY[i];}}
if(o<.01)return 0.;vec2 b=(w.xy-uTc.xy)/14.+.5;for(int i=1;i<6;i++){float t=float(i)*.13;vec2 k=b+uSd.xy*t/14.;if(w.y+uSd.y*t>Y-.12)break;float h=texture2D(uTop,k).r-(w.z+uSd.z*t);if(h>.015&&h<.75)return o*.12;}return o;}
float ang(vec3 d,vec3 U_,vec3 W_){return atan(dot(d,U_),dot(d,W_));}
void main(){vec3 e=at(v);float L=length(e);vec3 d=(uCw*vec4(e/L,0.)).xyz;float a=max(0.,L-6.),j=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))),st=(L-a)/28.,o=0.;
for(int i=0;i<28;i++){vec3 w=uCp+d*(a+st*(float(i)+j));if(w.z<0.)continue;float b=beam(w);if(b>0.)o+=b*st*(.72+.56*n3(w*vec3(2.2,2.2,3.)+vec3(uT*.05,-uT*.03,uT*.04)));}
vec3 U_=normalize(cross(uSd,vec3(0.,0.,1.))),W_=cross(U_,uSd);float ph=ang(d,U_,W_)-ang(uRef-uCp,U_,W_);ph=atan(sin(ph),cos(ph));
float r_=n3(vec3(ph*11.+7.,uT*.05,1.))*.62+n3(vec3(ph*31.+3.,uT*.07,5.))*.38;o*=.22+1.75*smoothstep(.34,.68,r_);
gl_FragColor=vec4(1.-exp(-o*1.25));}`, { ...un, uCw: { value: cam.matrixWorld }, uCp: { value: cam.position }, uWin: U.win, uWinY: U.winY, uSd: U.sd, uTc: U.tc, uTop: U.top, uT: U.time, uRef: { value: V3() }, uWinX: { value: Array.from({ length: 8 }, () => new THREE.Vector2()) } });
  const WALL_X = [-99, -6.24, -2.64, 2.66, 99];      // 옛집의 방과 방 사이 벽. 빛줄기는 창이 있는 방 안에서만 보임
  const blur = d => M_(D + `uniform sampler2D tA;uniform vec2 uD;void main(){float z=dep(v),w=0.;vec4 s=vec4(0.);for(int i=-3;i<=3;i++){vec2 p=v+uD*float(i)/uR;float k=exp(-abs(dep(p)-z)*9.)*exp(-float(i*i)*.12)+1e-4;s+=texture2D(tA,p)*k;w+=k;}gl_FragColor=s/w;}`, { ...un, tA: { value: null }, uD: { value: d } });
  const mB = blur(new THREE.Vector2(1.4, 0)), mC = blur(new THREE.Vector2(0, 1.4));
  const glow = M_('varying vec2 v;uniform sampler2D tA;uniform vec2 uD;uniform float uF;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)*.07);vec3 c=texture2D(tA,v+uD*float(i)).rgb;if(uF>.5)c*=smoothstep(.72,1.25,max(c.r,max(c.g,c.b)));s+=min(c,vec3(2.))*k;w+=k;}gl_FragColor=vec4(s/w,1.);}', { tA: { value: null }, uD: { value: new THREE.Vector2() }, uF: { value: 1 } });
  // 초점: 사진기 렌즈처럼 초점 거리(uF.x 부터 uF.y 까지)는 또렷하고, 벗어난 만큼 둥글게 흐려짐. 또렷한 사람의 색은 뒤로 번지지 않음
  const COC = `uniform vec4 uF;float coc(float d){return min(uF.w,uF.z*(d>uF.y?1./uF.y-1./d:d<uF.x?(1./max(d,.05)-1./uF.x)*.6:0.));}
`, fz = { value: new THREE.Vector4(1, 2, 0, .012) };
  const mF = M_(D + COC + `uniform sampler2D tA;uniform float uAs;uniform int uNs;void main(){float d0=dep(v),c0=coc(d0),t=1.,nr=0.;vec3 c=texture2D(tA,v).rgb,s=min(c,vec3(2.));
for(int i=0;i<44;i++){if(i>=uNs)break;float r=sqrt((float(i)+.5)/float(uNs))*uF.w,g=float(i)*2.39996;vec2 p=v+vec2(cos(g)*uAs,sin(g))*r;float z=texture2D(tD,p).x,d=dep(p),k=z>=1.?0.:coc(d);if(d>d0)k=min(k,c0*2.);
float m=smoothstep(r-.0012,r+.0012,k);s+=mix(s/t,min(texture2D(tA,p).rgb,vec3(2.)),m);t+=1.;if(d<uF.x)nr+=m;}gl_FragColor=vec4(s/t,min(1.,nr/float(uNs)*2.2));}`, { ...un, tA: { value: main.texture }, uF: fz, uAs: { value: 1 }, uNs: { value: 44 } });
  const out = M_(D + COC + `uniform sampler2D tA,tO,tG,tF,tR,tCl,tV;uniform vec3 uVc;uniform float uVk;uniform mat4 uCw;uniform vec3 uC1,uC2,uZ,uSd,uSc;uniform float uCo,uOv;uniform float uAO,uRf,uG,uK,uS,uFo;uniform vec3 uSky;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 c=texture2D(tA,v).rgb;float d=texture2D(tD,v).x;
float fa=0.;if(uFo>0.){vec2 e=.75/uR;vec4 b=(texture2D(tF,v+e)+texture2D(tF,v-e)+texture2D(tF,v+vec2(e.x,-e.y))+texture2D(tF,v+vec2(-e.x,e.y)))*.25;fa=max(d<1.?smoothstep(.0004,.0022,coc(dep(v))):0.,b.a);c=mix(c,b.rgb,fa);}
if(d>=1.){vec3 w=normalize((uCw*vec4((v*2.-1.)*uP,-1.,0.)).xyz);float az=atan(w.x,w.y),el=atan(w.z,length(w.xy));vec3 sk=mix(uSky*vec3(1.03,1.0,.96),uZ,smoothstep(-.02,.46,el));sk+=uSc*(pow(max(dot(w,uSd),0.),7.)*.10+pow(max(dot(w,uSd),0.),60.)*.22);c=mix(c,sk,uS);vec4 k=texture2D(tCl,vec2(az*.55+.12,(el-.03)/.52));if(uOv>0.){vec2 q=vec2(az*.22,el*.9);float o=texture2D(tCl,q+vec2(0.,.30),2.5).a*.5+texture2D(tCl,q*vec2(1.8,1.3)+vec2(.37,.1),2.).a*.5;c=mix(c,mix(mix(uC2,uSky,.35),mix(uC1,uSky,.25),smoothstep(.1,.9,o)),uOv*uS*smoothstep(.04,.30,el)*.7);}float ka=k.a*uCo*(1.-uOv*.72)*uS*smoothstep(.03,.12,el)*smoothstep(.55,.42,el);if(k.a>.004)c=mix(c,mix(mix(uC2,uSky,.45),mix(uC1,uSky,.12),smoothstep(.22,.92,k.r/k.a)),ka*.9);}
if(uRf>0.){vec4 r=texture2D(tR,v)*uRf;c=c*(1.-r.a*.75)+r.rgb;}
if(uAO>0.){vec4 a=texture2D(tO,v);float o=mix(1.,a.w,uAO*(1.-fa*.5));c*=mix(vec3(.34,.23,.25),vec3(1.),o)+a.rgb*uAO*.85;}
if(uVk>0.){float b=texture2D(tV,v).r*uVk;c*=mix(1.-.13*uVk,1.,min(1.,b*2.2));c+=uVc*b*.62*(1.-.45*min(1.,max(c.r,max(c.g,c.b))));}
if(uG>0.)c+=texture2D(tG,v).rgb*uG;
float mx=max(c.r,max(c.g,c.b));if(mx>.74)c*=mix(1.,(.74+.32*(1.-exp(-(mx-.74)/.32)))/mx,uK);
float l=dot(c,vec3(.2126,.7152,.0722));
float vb=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));c=mix(c,mix(vec3(l),c,1.24-.26*smoothstep(.10,.60,vb))*mix(vec3(.955,.985,1.06),vec3(1.025,1.0,.965),smoothstep(.02,.55,l)),uK);
vec2 q=v-.5;c*=1.-uK*.24*smoothstep(.30,.82,length(q*vec2(1.,.86)));
c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));
c*=1.+(n2(gl_FragCoord.xy*.55)-.5)*.022+(h(floor(gl_FragCoord.xy))-.5)*.012;
gl_FragColor=vec4(c,1.);}`, { ...un, tA: { value: main.texture }, tO: { value: ao.texture }, tG: { value: b1.texture }, uAO: { value: 1 }, uG: { value: .3 }, uK: { value: 1 }, uS: { value: 1 }, uSky: { value: new THREE.Color() }, tF: { value: f1.texture }, tR: { value: r1.texture }, uRf: { value: 0 }, uFo: { value: 0 }, uF: fz, tCl: { value: cloudTex() }, uCw: { value: cam.matrixWorld }, uC1: SKYL.uC1, uC2: SKYL.uC2, uCo: SKYL.uCo, uOv: SKYL.uOv, uZ: SKYL.uA, uSd: { value: new THREE.Vector3() }, uSc: { value: new THREE.Color() }, tV: { value: v1.texture }, uVc: { value: new THREE.Color() }, uVk: { value: 0 }, uNz: NZ });
  // 휴대폰에서는 지금 켜진 것만 넣어 만듦(world.js 의 TRIM 과 같은 까닭). 종이 결은 무늬 그림에서 읽음
  const CUT_ = ['if(uFo>0.)', 'if(uRf>0.)', 'if(uAO>0.)', 'if(uVk>0.)', 'if(uG>0.)', 'if(d>=1.)']; let bits = 63;
  /** 화질 단계와 자리만 보고 정함. 켜지고 꺼질 때마다 바꾸면 걷는 도중에 새로 만드느라 멈춤 */
  const fit = () => { const b = (slow < 2 ? 13 : 0) | (slow < 1 ? 2 : 0) | (slow < 3 ? 16 : 0) | (PLACE[era].box && !PLACE[era].out || era == 'gyeot' || era == 'gn' ? 0 : 32); if (PHONE && b != bits) { bits = b; out.needsUpdate = true; } };
  if (PHONE) { out.onBeforeCompile = s => { s.fragmentShader = 'uniform sampler2D uNz;\n' + s.fragmentShader.replace('n2(gl_FragCoord.xy*.55)', 'texture2D(uNz,gl_FragCoord.xy*.55/256.).r'); CUT_.forEach((c, i) => { if (!(bits >> i & 1)) s.fragmentShader = s.fragmentShader.replace(c, 'if(false)'); }); }; out.customProgramCacheKey = () => 'out' + bits; }
  const run = (m, t) => { q.material = m; gl.setRenderTarget(t); gl.render(sc, oc); }, S2 = new THREE.Vector2(); let w = 0, h = 0, fo = 0, fn = 0, ff = 0, mid = 0, mt = 0; const lp = V3(), dv = V3(), pv = V3();
  // 사람이 없는 장면은 화면 가운데에 실제로 보이는 것까지의 거리를 재어 맞춤. 열 장에 한 번만 읽음
  const d1 = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false }), mD = M_(D + 'void main(){float d=1e3,e=0.;for(int i=0;i<9;i++){float z=dep(vec2(.5)+vec2(float(i%3)-1.,float(i/3)-1.)*.05);d=min(d,z);e+=z;}d=mix(d,e/9.,.5);float k=clamp(log2(max(d,.25))/8.+.25,0.,.9999)*255.;gl_FragColor=vec4(floor(k)/255.,fract(k),0.,1.);}', un), B4 = new Uint8Array(4);
  const seen = () => { if (mt-- <= 0) { mt = 10; run(mD, d1); gl.readRenderTargetPixels(d1, 0, 0, 1, 1, B4); mid = 2 ** (((B4[0] + B4[1] / 255) / 255 - .25) * 8); } return mid; };
  /** 지금 또렷해야 할 거리 [가까운 쪽, 먼 쪽, 세기]. 카메라가 보는 곳 둘레의 사람은 모두 넣음 */
  const aim = () => {
    dv.subVectors(C.t, C.p); const D0 = dv.length(); dv.divideScalar(D0 || 1); let a = D0 - .12, b = D0 + .15, n = 0; const R = C.fix ? Math.max(1.2, D0 * .34) : .7, R2 = C.fix ? D0 * .55 : .7;      // 앞사람은 아주 바짝 섰을 때만 흐림
    for (const p of PEOPLE) { if (!p.on || !p.root.visible || !C.fix && p !== hero) continue; pv.copy(p.root.position); pv.z += .9 * p.sc; pv.sub(C.p); const d = pv.dot(dv); if (d < .4 || d - D0 > R || D0 - d > R2) continue; pv.addScaledVector(dv, -d); if (pv.length() > d * Math.tan(rad(cam.fov) / 2) * cam.aspect * 1.05) continue; a = Math.min(a, d - .32 * p.sc); b = Math.max(b, d + .34 * p.sc); n++; }
    if (!n) { const m = seen(); a = Math.min(a, m - .15); b = Math.max(b, m + .35); } else mt = 0;
    return [Math.max(.25, a), b, C.fix?.blur ?? (C.fix ? 1 : .45)];
  };
  let warm_ = null;
  const KP = gl.getContext().getExtension('KHR_parallel_shader_compile'), nap = ms => new Promise(r => setTimeout(r, ms));
  const warmUp = async () => {
    const t1 = performance.now() + 60000, add = (s, c, t) => { gl.setRenderTarget(t); gl.compile(s, c); };
    try {
      TRIM.set(1); TRIM.dust(() => add(scene, cam, main)); add(scene, cam, main); for (const m of [mAO, mB, mC, mR, mV, mF, mD, glow]) { q.material = m; add(sc, oc, b1); } fit(); q.material = out; add(sc, oc, null); gl.setRenderTarget(null);
      for (const p of [...gl.info.programs]) { while (KP && !p.isReady() && performance.now() < t1) await nap(30); const t = performance.now(); p.getUniforms(); if (performance.now() - t > 30) await nap(30); }      // 뒤에서 만들지 못하는 브라우저에서는 하나씩 끊어, 사이사이 화면이 답하게 함
      // 한 장을 그려 그림 장치가 다 마칠 때까지 기다림. 느린 컴퓨터는 새 장면의 첫 장에 몇 초가 걸려, 그 전에 걷으면 앞 화면이 남은 채 말만 나옴
      gl.shadowMap.needsUpdate = true; POST.draw(); const g = gl.getContext(), f = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0); g.flush(); while (f && g.getSyncParameter(f, g.SYNC_STATUS) != g.SIGNALED && performance.now() < t1) await nap(20); g.deleteSync(f);
    } finally { gl.setRenderTarget(null); warm_ = null; }
  };
  return {
    get busy() { return !!warm_; },
    /** 새로 쓸 그림 계산식(셰이더)을 미리 만듦. 그리면서 만들면 느린 컴퓨터에서 화면이 십 초 넘게 멈춤. 만드는 동안에는 그리지 않음 */
    warm: () => warm_ ??= warmUp(),
    /** 여러 번 겹쳐 그려 가장자리를 고르게 하는 일. 가장 느린 기기에서만 끔 */
    set msaa(n) { if (main.samples != n) { main.samples = n; main.dispose(); } },
    draw() {
      TRIM.set(); gl.getDrawingBufferSize(S2); if (S2.x != w || S2.y != h) { w = S2.x; h = S2.y; main.setSize(w, h); const a = Math.max(2, w >> 1), b = Math.max(2, h >> 1); ao.setSize(a, b); ao2.setSize(a, b); r1.setSize(a, b); r2.setSize(a, b); v1.setSize(a, b); v2.setSize(a, b); b1.setSize(w >> 2 || 2, h >> 2 || 2); b2.setSize(w >> 2 || 2, h >> 2 || 2); f1.setSize(w >> 1 || 2, h >> 1 || 2); f2.setSize(w >> 1 || 2, h >> 1 || 2); un.uR.value.set(a, b); }
      const u = out.uniforms, k = U.all.value; if (slow < 1 || !gl.shadowMap.needsUpdate) TOP(); /* 높음이 아니면 해 그림자를 새로 그리지 않는 장에만 */ GLASS.tick(); gl.setRenderTarget(main); gl.render(scene, cam);
      un.uN.value.set(cam.near, cam.far); const t = Math.tan(rad(cam.fov) / 2); un.uP.value.set(t * cam.aspect, t); gl.shadowMap.needsUpdate = false;
      u.uAO.value = slow < 2 ? k * .95 : 0; u.uG.value = slow < 3 ? .24 * k : 0; u.uK.value = .35 + .65 * k; u.uS.value = PLACE[era].box && !PLACE[era].out || era == 'gyeot' || era == 'gn' ? 0 : k; u.uSky.value.copy(scene.background); u.uSd.value.copy(sun.position).sub(sun.target.position).normalize(); u.uSc.value.copy(sun.color).multiplyScalar(sun.intensity * .5);
      mAO.uniforms.uWide.value = slow < 1 ? 1 : 0; u.uRf.value = slow < 1 ? k : 0;
      if (u.uRf.value > 0) { run(mR, r1); mB.uniforms.tA.value = r1.texture; run(mB, r2); mC.uniforms.tA.value = r2.texture; run(mC, r1); }
      if (u.uAO.value > 0) { run(mAO, ao); mB.uniforms.tA.value = ao.texture; run(mB, ao2); mC.uniforms.tA.value = ao2.texture; run(mC, ao); }
      // 빛줄기는 볕이 드는 방 안에서만. 느린 기기에서는 끔
      const sc_ = U.sc.value, sm = Math.max(sc_.r, sc_.g, sc_.b); u.uVk.value = !window.NOBEAM && slow < 2 && U.room.value > .5 && U.win.value[0].z > 0 ? k * clamp((sm - .35) / .6, 0, 1) * clamp(U.room.value * 2 - 1, 0, 1) : 0; MOTE.tick(u.uVk.value);
      if (u.uVk.value > 0) { let n = 0; U.win.value.forEach((q, i) => { const j = PLACE[era].box || era == 'gyeot' ? -1 : WALL_X.findIndex(x => x > q.x); mV.uniforms.uWinX.value[i].set(j < 0 ? -99 : WALL_X[j - 1], j < 0 ? 99 : WALL_X[j]); if (q.z > 0 && Math.abs(q.x - C.t.x) < Math.abs(U.win.value[n].x - C.t.x)) n = i; }); mV.uniforms.uRef.value.set(U.win.value[n].x, U.winY.value[n], U.win.value[n].y); u.uVc.value.copy(sc_).multiplyScalar(1 / sm).lerp(WHITE_, .25); run(mV, v1); mB.uniforms.tA.value = v1.texture; run(mB, v2); mC.uniforms.tA.value = v2.texture; run(mC, v1); }
      if (u.uG.value > 0) { const g = glow.uniforms; g.uF.value = 1; g.tA.value = main.texture; g.uD.value.set(3 / w, 0); run(glow, b1); g.uF.value = 0; g.tA.value = b1.texture; g.uD.value.set(0, 7 / h); run(glow, b2); g.tA.value = b2.texture; g.uD.value.set(8 / w, 0); run(glow, b1); }
      // 초점은 사람을 따라 천천히 옮겨 감. 장면이 바뀌면 바로 맞춤
      const [na, fb, st] = aim(), W = [1, 2, 0][opt.fo || 0], on = W && slow < 2 && k > .99, sn = Math.abs(fb - ff) > 2.5 || !ff || lp.distanceTo(C.p) > .5 ? 1 : .09; lp.copy(C.p); fn += (na - fn) * sn; ff += (fb - ff) * sn;
      fo += ((on ? W * st : 0) - fo) * (on && !fo ? 1 : .12); u.uFo.value = fo > .02 ? fo : 0;
      if (u.uFo.value) { const far = 1 - .55 * Math.min(1, Math.max(0, (ff - 7) / 9)); fz.value.set(fn, ff, .042 * fo * far / (2 * t), Math.min(.024, .013 * fo)); mF.uniforms.uAs.value = h / w; mF.uniforms.uNs.value = slow ? 26 : 44; run(mF, f1); }
      fit(); run(out, null);
    }
  };
})();
