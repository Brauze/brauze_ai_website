import{t as e}from"./rolldown-runtime.Dh6celcD.mjs";import{A as t,B as n,E as r,F as i,H as ee,N as a,l as o,s}from"./react.BpkJvQWg.mjs";import{H as c,X as l,t as u}from"./motion.CboHipcp.mjs";import{$ as d,P as f,o as p}from"./framer.BbCI5GDW.mjs";import{D as te,E as ne,O as re,S as ie,T as m,_ as ae,a as oe,b as h,c as se,d as ce,f as le,g as ue,l as de,n as fe,o as pe,p as me,r as he,s as ge,t as g,v as _,w as v,x as _e,y as ve}from"./three.module.BQ2sF8ia.mjs";import{a as ye,i as y,n as be,r as b,t as x}from"./WebGLGuard.ssjLhqQ4.mjs";function S({points:e,threshold:n=.5,scale:r=1,extrudeScale:s=.9,extrudeOffset:u={x:0,y:.1,z:.1},randomOffset:d={x:.6,y:.2,z:.2},steps:f=16,tubeRadius:p=.0012,tipLayers:te=8,tipRadius:re=.0024,springSettings:m={duration:300,bounce:.2},noiseStrength:v=.15,noiseScale:y=3.6,cameraFov:b=34,cameraPosition:S={x:0,y:0,z:1.8},cameraRotationX:we=0,cameraRotationY:Te=0,sizeVariance:w=.5,dispersionOffset:T=.05,dispersionBand:Ee=.9,dispersion:De=.8,simRadius:Oe=.15,simStrength:ke=1,simSpring:E=40,simDamping:D=12,simMaxVelocity:O=5,opacitySpeed:k=2,maxDelay:A=.6,highlightRadius:Ae=.15,highlightStrength:j=.3,highlightSpeed:M=4,strandOpacity:N=.15,pulseStrength:P=.8,pulseSpeedBase:je=.05,pulseSpeedRandomMax:F=.1,tipTexture:I,fallbackImage:Me,fallbackFit:L=`cover`,fallbackAlt:R=``}){let Ne=t(null),z=t(null),B=t(new _),Pe=t(null),{webglAvailable:V,gpuEpoch:H,beginSession:Fe}=ye(`HeroThreeJS`),{positions:U,numStrands:Ie}=a(()=>C(e,n),[e,n]),W={duration:m.duration,bounce:m.bounce},G=c(re),Le=l(G,W);i(()=>{G.set(re)},[re]);let K=c(v),Re=l(K,W);i(()=>{K.set(v)},[v]);let q=c(y),ze=l(q,W);i(()=>{q.set(y)},[y]);let J=c(b),Be=l(J,W);i(()=>{J.set(b)},[b]);let Ve=c(S.x),He=l(Ve,W);i(()=>{Ve.set(S.x)},[S.x]);let Ue=c(S.y),We=l(Ue,W);i(()=>{Ue.set(S.y)},[S.y]);let Ge=c(S.z),Ke=l(Ge,W);i(()=>{Ge.set(S.z)},[S.z]);let Y=c(we),qe=l(Y,W);i(()=>{Y.set(we)},[we]);let Je=c(Te),Ye=l(Je,W);i(()=>{Je.set(Te)},[Te]);let X=c(w),Xe=l(X,W);i(()=>{X.set(w)},[w]);let Z=c(T),Ze=l(Z,W);i(()=>{Z.set(T)},[T]);let Qe=c(Ee),$e=l(Qe,W);i(()=>{Qe.set(Ee)},[Ee]);let et=c(De),tt=l(et,W);i(()=>{et.set(De)},[De]);let nt=c(Oe),rt=l(nt,W);i(()=>{nt.set(Oe)},[Oe]);let it=c(ke),at=l(it,W);i(()=>{it.set(ke)},[ke]);let ot=c(E),st=l(ot,W);i(()=>{ot.set(E)},[E]);let ct=c(D),lt=l(ct,W);i(()=>{ct.set(D)},[D]);let Q=c(O),ut=l(Q,W);i(()=>{Q.set(O)},[O]);let $=c(k),dt=l($,W);i(()=>{$.set(k)},[k]);let ft=c(A),pt=l(ft,W);i(()=>{ft.set(A)},[A]);let mt=c(Ae),ht=l(mt,W);i(()=>{mt.set(Ae)},[Ae]);let gt=c(j),_t=l(gt,W);i(()=>{gt.set(j)},[j]);let vt=c(M),yt=l(vt,W);i(()=>{vt.set(M)},[M]);let bt=c(N),xt=l(bt,W);i(()=>{bt.set(N)},[N]);let St=c(P),Ct=l(St,W);i(()=>{St.set(P)},[P]);let wt=c(je),Tt=l(wt,W);i(()=>{wt.set(je)},[je]);let Et=c(F),Dt=l(Et,W);return i(()=>{Et.set(F)},[F]),i(()=>{let e=Ne.current;if(!e||!U)return;let t=Fe(),n=f+1,i=n+te,a=Ie*i,o=Math.ceil(Math.sqrt(a)),c=o*2,l=o*3,m=be(t,{params:{antialias:!0,alpha:!0},requirements:{vertexTextures:!0,floatDataTextures:!0,floatRenderTargets:!0,maxTextureSize:Math.max(o,c,l)}});if(!m)return;let _=m.renderer;_.setPixelRatio(Math.min(ee.devicePixelRatio,2)),_.setSize(e.clientWidth,e.clientHeight),e.appendChild(_.domElement);let v=_.domElement,ye=new ue,y=new de;ye.add(y);let b=new le(Be.get(),e.clientWidth/e.clientHeight,.1,100);b.position.set(He.get(),We.get(),Ke.get()),y.add(b),y.rotation.x=qe.get()*Ce,y.rotation.y=Ye.get()*Ce;let x={scale:r,extrudeScale:s,extrudeOffset:new h(u.x,u.y,u.z),randomOffset:new h(d.x,d.y,d.z),steps:f,tubeRadius:p,tipRadius:re,noiseCurve:xe,tipLayers:te},S=n*3+4*x.tipLayers,C=Ie*S,Se=(n-1)*3*2*3,we=6*x.tipLayers,Te=Ie*(Se+we),w=new _e(1,.5,0,0),T=new _e(1,.5,0,.5),Ee=new _e(1,1/3,0,0),De=new _e(1,1/3,0,1/3),Oe=new _e(1,1/3,0,2/3);function ke(e){return[(e%o+.5)/o,(Math.floor(e/o)+.5)/o]}let E=new Float32Array(C*3),D=new Float32Array(C*3),O=new Uint8Array(C),k=new Float32Array(C*2),A=new Float32Array(C*3),Ae=new Uint8Array(C),j=new Float32Array(C),M=new Float32Array(C*2),N=new Uint32Array(Te),P=new Float32Array(o*l*4),je=o*o,F=je,I=je*2,Me=new h,L=new h,R=new h,B=new h,V=0,H=0;function W(e){let t=e*3,r=Math.random(),ee=Math.random(),a=Math.random(),o=e*S;L.set(U[t],U[t+1],U[t+2]).multiplyScalar(x.scale),R.copy(L).multiplyScalar(x.extrudeScale).add(x.extrudeOffset),B.subVectors(R,L).normalize();for(let t=0;t<n;t++){let s=t/(n-1);Me.lerpVectors(L,R,s);let c=Me.x,l=Me.y,u=Me.z,d=1-s,f=e*i+t,[p,te]=ke(f);P[(0+f)*4]=c,P[(0+f)*4+1]=l,P[(0+f)*4+2]=u,P[(0+f)*4+3]=d,P[(F+f)*4]=R.x,P[(F+f)*4+1]=R.y,P[(F+f)*4+2]=R.z,P[(F+f)*4+3]=a,P[(I+f)*4]=L.x,P[(I+f)*4+1]=L.y,P[(I+f)*4+2]=L.z,P[(I+f)*4+3]=0;for(let e=0;e<3;e++){let t=V*3,n=V*2,i=V*3,a=V*2;E[t]=R.x,E[t+1]=R.y,E[t+2]=R.z,D[t]=B.x,D[t+1]=B.y,D[t+2]=B.z,O[V]=e,k[n]=r,k[n+1]=ee,A[i]=d,A[i+1]=e/3,A[i+2]=0,j[V]=x.noiseCurve(1-d),M[a]=p,M[a+1]=te,V++}if(t<n-1)for(let e=0;e<3;e++){let n=o+t*3+e,r=o+t*3+(e+1)%3,i=o+(t+1)*3+e,ee=o+(t+1)*3+(e+1)%3;N[H++]=n,N[H++]=i,N[H++]=r,N[H++]=i,N[H++]=ee,N[H++]=r}}let s=[0,0,1,0,0,1,1,1];for(let t=0;t<x.tipLayers;t++){let c=x.tipLayers>1?t/(x.tipLayers-1):0,l=o+n*3+t*4,u=e*i+n+t,[d,f]=ke(u);P[(0+u)*4]=L.x,P[(0+u)*4+1]=L.y,P[(0+u)*4+2]=L.z,P[(0+u)*4+3]=1,P[(F+u)*4]=R.x,P[(F+u)*4+1]=R.y,P[(F+u)*4+2]=R.z,P[(F+u)*4+3]=a,P[(I+u)*4]=L.x,P[(I+u)*4+1]=L.y,P[(I+u)*4+2]=L.z,P[(I+u)*4+3]=0;for(let e=0;e<4;e++){let t=V*3,n=V*2,i=V*3,a=V*2;E[t]=R.x,E[t+1]=R.y,E[t+2]=R.z,D[t]=B.x,D[t+1]=B.y,D[t+2]=B.z,O[V]=0,k[n]=r,k[n+1]=ee,A[i]=s[e*2],A[i+1]=s[e*2+1],A[i+2]=c,j[V]=x.noiseCurve(0),Ae[V]=255,M[a]=d,M[a+1]=f,V++}N[H++]=l+0,N[H++]=l+2,N[H++]=l+1,N[H++]=l+2,N[H++]=l+3,N[H++]=l+1}}for(let e=0;e<Ie;e++)W(e);let G=new oe(P,o,l,se,pe);G.minFilter=ne,G.magFilter=ne,G.needsUpdate=!0;let K=new fe;K.setAttribute(`position`,new g(E,3)),K.setAttribute(`aDir`,new g(D,3)),K.setAttribute(`aSide`,new g(O,1,!0)),K.setAttribute(`aRandom`,new g(k,2)),K.setAttribute(`aUV`,new g(A,3)),K.setAttribute(`aTip`,new g(Ae,1,!0)),K.setAttribute(`aAdvect`,new g(j,1)),K.setAttribute(`aSimCell`,new g(M,2)),K.setIndex(new g(N,1));let q=new ie(o,c,{type:he,format:se,minFilter:ne,magFilter:ne}),J=q.clone(),Ve=new ce(-1,1,1,-1,0,1),Ue=new me(2,2),Ge=new ae({uniforms:{tData:{value:G},uAtlasPos:{value:w.clone()},uAtlasVel:{value:T.clone()},uDataStart:{value:De.clone()}},vertexShader:`
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = vec4(position, 1.0);
                }
            `,fragmentShader:`
                uniform sampler2D tData;
                uniform vec4 uAtlasPos;
                uniform vec4 uAtlasVel;
                uniform vec4 uDataStart;
                varying vec2 vUv;

                vec2 atlasUV(vec2 cellUv, vec4 region) {
                    return cellUv * region.xy + region.zw;
                }
                vec2 cellUVfromAtlas(vec2 atlasUv, vec4 region) {
                    return (atlasUv - region.zw) / region.xy;
                }

                void main() {
                    bool isVelocity = vUv.y >= uAtlasVel.w;
                    if (isVelocity) {
                        gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
                        return;
                    }
                    vec2 cellUv = cellUVfromAtlas(vUv, uAtlasPos);
                    vec3 startPos = texture2D(tData, atlasUV(cellUv, uDataStart)).rgb;
                    gl_FragColor = vec4(startPos, 0.0);
                }
            `}),Y=new ue;Y.add(new ge(Ue,Ge)),_.setRenderTarget(q),_.render(Y,Ve),_.setRenderTarget(J),_.render(Y,Ve),_.setRenderTarget(null),Y.clear(),Ge.dispose();let Je=new ue,X=new ae({uniforms:{tPrev:{value:q.texture},tData:{value:G},uMouse:{value:new ve(0,0)},uDelta:{value:0},uRadius:{value:rt.get()},uStrength:{value:at.get()},uSpring:{value:st.get()},uDamping:{value:lt.get()},uMaxVelocity:{value:ut.get()},uHighlightRadius:{value:ht.get()},uHighlightSpeed:{value:yt.get()},uOpacitySpeed:{value:dt.get()},uElapsed:{value:0},uMaxDelay:{value:pt.get()},uAtlasPos:{value:w.clone()},uAtlasVel:{value:T.clone()},uDataTarget:{value:Ee.clone()},uDataStart:{value:De.clone()},uDataHighlightRef:{value:Oe.clone()}},vertexShader:`
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = vec4(position, 1.0);
                }
            `,fragmentShader:`
                uniform sampler2D tPrev;
                uniform sampler2D tData;
                uniform vec2  uMouse;
                uniform float uDelta;
                uniform float uRadius;
                uniform float uStrength;
                uniform float uSpring;
                uniform float uDamping;
                uniform float uMaxVelocity;
                uniform float uHighlightRadius;
                uniform float uHighlightSpeed;
                uniform float uOpacitySpeed;
                uniform float uElapsed;
                uniform float uMaxDelay;
                uniform vec4  uAtlasPos;
                uniform vec4  uAtlasVel;
                uniform vec4  uDataTarget;
                uniform vec4  uDataStart;
                uniform vec4  uDataHighlightRef;

                // How long a strand takes to ramp from inactive to fully
                // active once its stagger delay has elapsed. Kept as a fixed
                // constant rather than a control — it's a smoothing detail,
                // not a creative parameter.
                const float ACTIVATE_EASE = 0.35;

                // Squared-magnitude ceiling for sanity checks. The render
                // targets are half-float, which saturates at 65504 — well
                // below this — so anything approaching it is already a
                // runaway, and everything in this scene lives near unit scale.
                const float SANE_SQ = 1.0e8;

                // Largest explicit-Euler spring impulse per step. Beyond ~2.0
                // the integrator overshoots and diverges. At 60fps with the
                // default uSpring this never clamps; it only engages on long
                // frames or extreme stiffness.
                const float MAX_SPRING_STEP = 2.0;

                varying vec2 vUv;

                vec2 atlasUV(vec2 cellUv, vec4 region) {
                    return cellUv * region.xy + region.zw;
                }

                vec2 cellUVfromAtlas(vec2 atlasUv, vec4 region) {
                    return (atlasUv - region.zw) / region.xy;
                }

                void main() {
                    bool isVelocity = vUv.y >= uAtlasVel.w;

                    vec2 cellUv = isVelocity
                        ? cellUVfromAtlas(vUv, uAtlasVel)
                        : cellUVfromAtlas(vUv, uAtlasPos);

                    // Read sim state
                    vec4 posData  = texture2D(tPrev, atlasUV(cellUv, uAtlasPos));
                    vec3 pos      = posData.rgb;
                    float opacity = posData.a;

                    vec4 velData    = texture2D(tPrev, atlasUV(cellUv, uAtlasVel));
                    vec3 vel        = velData.rgb;
                    float highlight = velData.a;

                    // Read static targets from the data texture
                    vec3 targetPos    = texture2D(tData, atlasUV(cellUv, uDataTarget)).rgb;
                    vec3 highlightRef = texture2D(tData, atlasUV(cellUv, uDataHighlightRef)).rgb;
                    float rStagger    = texture2D(tData, atlasUV(cellUv, uDataStart)).a;

                    // --- Sanitize incoming state ---
                    // A single NaN or Inf entering a ping-pong buffer never
                    // leaves it: the next frame reads it back, propagates it,
                    // and every subsequent frame is poisoned. Under additive
                    // blending with depth testing off, that reads on screen as
                    // a solid white canvas with no error and no context loss.
                    // The NOT-less-than form below is NaN-safe: it is true for
                    // NaN, where a greater-than test would be false.
                    if (!(dot(pos, pos) < SANE_SQ)) {
                        pos = targetPos;
                        vel = vec3(0.0);
                    }
                    if (!(dot(vel, vel) < SANE_SQ)) {
                        vel = vec3(0.0);
                    }
                    if (!(opacity >= 0.0))   opacity = 0.0;
                    if (!(highlight >= 0.0)) highlight = 0.0;

                    // --- Stagger activation ---
                    // Each strand waits rStagger * uMaxDelay seconds, then
                    // ramps smoothly to fully active over ACTIVATE_EASE seconds.
                    // Gates the spring pull and the opacity target below so an
                    // inactive strand stays parked at the launch point, invisible.
                    float strandDelay = rStagger * uMaxDelay;
                    float activeT = clamp((uElapsed - strandDelay) / ACTIVATE_EASE, 0.0, 1.0);

                    // --- Repulsion physics — mouse pushes the live position around ---
                    vec2 toCell   = pos.xy - uMouse;
                    float dist    = length(toCell);
                    float repulse = 1.0 - smoothstep(0.0, uRadius, dist);
                    vec2 repelDir = dist > 0.0001 ? toCell / dist : vec2(0.0, 1.0);
                    vel.xy       += repelDir * repulse * uStrength * uDelta;

                    float speed = length(vel);
                    if (speed > uMaxVelocity) vel = vel / speed * uMaxVelocity;

                    // --- Spring pulling the live position toward its target ---
                    // Gated by activeT: an inactive strand feels no pull yet,
                    // so it stays parked at the seeded launch point (velocity
                    // still damps down from any residual mouse repulsion).
                    // The impulse is clamped so a long frame (or a very stiff
                    // uSpring) can't overshoot into exponential divergence.
                    float springStep = min(uSpring * uDelta, MAX_SPRING_STEP);
                    vel -= (pos - targetPos) * springStep * activeT;

                    // Exponential damping. The naive form (1.0 - uDamping * uDelta)
                    // goes negative once uDamping * uDelta exceeds 1 — reachable at
                    // high damping on a slow frame — which flips the velocity sign
                    // and amplifies it every step until it overflows to Inf.
                    // exp(-x) matches it to first order and is stable for all inputs.
                    vel *= exp(-uDamping * uDelta);

                    // --- Integrate position + ease opacity toward its (gated) target ---
                    pos     += vel * uDelta;
                    opacity += (activeT - opacity) * clamp(uOpacitySpeed * uDelta, 0.0, 1.0);
                    opacity  = clamp(opacity, 0.0, 1.0);

                    // --- Highlight ---
                    // Distance from mouse to this strand's reference point.
                    // All cells in the strand share the same reference point so
                    // the highlight value is identical for the whole strand.
                    float tipDist = length(uMouse - highlightRef.xy);
                    float target  = 1.0 - smoothstep(0.0, uHighlightRadius, tipDist);

                    // Smooth lerp toward target — rises fast when mouse approaches,
                    // fades naturally when mouse moves away.
                    highlight = mix(highlight, target, clamp(uHighlightSpeed * uDelta, 0.0, 1.0));
                    highlight = clamp(highlight, 0.0, 1.0);

                    gl_FragColor = isVelocity
                        ? vec4(vel, highlight)
                        : vec4(pos, opacity);
                }
            `});Je.add(new ge(Ue,X));let Z=new ae({uniforms:{uTime:{value:0},uDirection:{value:new h().copy(x.extrudeOffset).normalize()},uNoiseStrength:{value:Re.get()},uNoiseScale:{value:ze.get()},uRandomOffset:{value:x.randomOffset},uTubeRadius:{value:p},uTipRadius:{value:Le.get()},uTipTexture:{value:Pe.current},uTipLayers:{value:x.tipLayers},uSizeVariance:{value:Xe.get()},uDispersionOffset:{value:Ze.get()},uDispersionBand:{value:$e.get()},uDispersion:{value:tt.get()},uStrandOpacity:{value:xt.get()},uHighlightStrength:{value:_t.get()},uPulseStrength:{value:Ct.get()},uPulseSpeedBase:{value:Tt.get()},uPulseSpeedRandomMax:{value:Dt.get()},tSim:{value:q.texture},uAtlasPos:{value:w.clone()},uAtlasVel:{value:T.clone()}},vertexShader:`
#define OCTAVES 1

vec3 rand(in vec3 p) {
    p = fract(p * vec3(443.897, 441.423, 437.195));
    p += dot(p, p.yxz + 19.19);
    return fract((p.xxy + p.yxx) * p.zyx) * 2.0 - 1.0;
}

vec3 quintic(const in vec3 t) { return t*t*t*(t*(t*6.0-15.0)+10.0); }

float perlin(in vec3 xyz) {
    vec3 gridUV = fract(xyz);
    vec3 gridID = floor(xyz);
    vec3 c000=vec3(0,0,0); vec3 c100=vec3(1,0,0);
    vec3 c010=vec3(0,1,0); vec3 c110=vec3(1,1,0);
    vec3 c001=vec3(0,0,1); vec3 c101=vec3(1,0,1);
    vec3 c011=vec3(0,1,1); vec3 c111=vec3(1,1,1);
    float r000=dot(gridUV-c000,rand(gridID+c000)); float r100=dot(gridUV-c100,rand(gridID+c100));
    float r010=dot(gridUV-c010,rand(gridID+c010)); float r110=dot(gridUV-c110,rand(gridID+c110));
    float r001=dot(gridUV-c001,rand(gridID+c001)); float r101=dot(gridUV-c101,rand(gridID+c101));
    float r011=dot(gridUV-c011,rand(gridID+c011)); float r111=dot(gridUV-c111,rand(gridID+c111));
    vec3 f=quintic(gridUV);
    float x0=mix(r000,r100,f.x); float x1=mix(r010,r110,f.x);
    float x2=mix(r001,r101,f.x); float x3=mix(r011,r111,f.x);
    float y0=mix(x0,x1,f.y); float y1=mix(x2,x3,f.y);
    return mix(y0,y1,f.z)*2.0;
}

float fractalBrownian(const in vec3 xyz, const in float ampWeight) {
    float result=0.0; float amp=1.0; float freq=1.0; float maxAmp=0.0;
    for(int i=0;i<OCTAVES;i++){
        result+=amp*perlin(xyz*freq); maxAmp+=amp; amp*=ampWeight; freq*=2.0;
    }
    return result/maxAmp;
}

attribute vec3  aDir;
attribute float aSide;
attribute vec2  aRandom;
attribute vec3  aUV;
attribute float aTip;
attribute float aAdvect;
attribute vec2  aSimCell;

uniform float uTime;
uniform float uNoiseStrength;
uniform float uNoiseScale;
uniform float uTubeRadius;
uniform float uTipRadius;
uniform float uSizeVariance;
uniform float uDispersionOffset;
uniform vec3  uDirection;
uniform vec3  uRandomOffset;
uniform sampler2D tSim;
uniform vec4  uAtlasPos;
uniform vec4  uAtlasVel;

varying vec2  vRandom;
varying vec3  vUV;
varying float vTip;
varying float vAdvect;
varying float vHighlight;
varying float vOpacity;

vec2 atlasUV(vec2 cellUv, vec4 region) {
    return cellUv * region.xy + region.zw;
}

void main() {
    vRandom = aRandom;
    vUV     = aUV;
    vTip    = aTip;
    vAdvect = aAdvect;

    // Sample live position (rgb) + opacity (a) from the position section
    vec4 posData  = texture2D(tSim, atlasUV(aSimCell, uAtlasPos));
    vec3 worldPos = posData.rgb;
    vOpacity      = posData.a;

    // Sample highlight (a) from the velocity section
    vHighlight = texture2D(tSim, atlasUV(aSimCell, uAtlasVel)).a;

    // Second line of defence against a poisoned sim buffer. The sim shader
    // self-heals, but a bad value would still be visible for the one frame
    // before it does — and a non-finite gl_Position produces undefined,
    // often screen-filling, geometry. Collapse the vertex instead.
    if (!(dot(worldPos, worldPos) < 1.0e8)) {
        gl_Position = vec4(0.0, 0.0, -2.0, 1.0);
        vOpacity = 0.0;
        return;
    }
    if (!(vOpacity >= 0.0))   vOpacity = 0.0;
    if (!(vHighlight >= 0.0)) vHighlight = 0.0;

    vec3 coords = worldPos * uNoiseScale
        + uTime * -0.15 * uDirection
        + aRandom.yxy * uRandomOffset;

    float dx = fractalBrownian(coords, 0.5);
    float dy = fractalBrownian(coords + vec3(3.963, 1.053, 5.263), 0.5);

    vec3 noiseDisp    = vec3(dx, dy, dx * dy) * aAdvect * uNoiseStrength;
    vec3 displacedPos = worldPos + noiseDisp;

    if (aTip > 0.5) {
        vec4 centerView = modelViewMatrix * vec4(displacedPos, 1.0);
        float sv  = mix(1.0 - uSizeVariance, 1.0, aRandom.y);
        float ox  = (aUV.x - 0.5) * 2.0 * uTipRadius * sv;
        float oy  = (aUV.y - 0.5) * -2.0 * uTipRadius * sv;
        centerView.xy += vec2(ox, oy);
        float cycle = sin(uTime + aRandom.x * 6.28318) * 0.5 + 0.5;
        centerView.z += aUV.z * uDispersionOffset * cycle;
        gl_Position = projectionMatrix * centerView;
    } else {
        float sideIndex = round(aSide * 255.0);
        float angle     = sideIndex * (2.0 * 3.14159265359 / 3.0);
        vec3 tangent    = aDir;
        vec3 worldUp    = abs(tangent.y) < 0.99 ? vec3(0,1,0) : vec3(1,0,0);
        vec3 right      = normalize(cross(tangent, worldUp));
        vec3 up         = normalize(cross(right, tangent));
        vec3 radial     = cos(angle) * right + sin(angle) * up;
        vec3 extruded   = displacedPos + radial * uTubeRadius;
        gl_Position     = projectionMatrix * modelViewMatrix * vec4(extruded, 1.0);
    }
}
`,fragmentShader:`
uniform float uTime;
uniform float uTipLayers;
uniform float uDispersionBand;
uniform float uDispersion;
uniform float uStrandOpacity;
uniform float uHighlightStrength;
uniform float uPulseStrength;
uniform float uPulseSpeedBase;
uniform float uPulseSpeedRandomMax;
uniform sampler2D uTipTexture;

varying vec2  vRandom;
varying vec3  vUV;
varying float vTip;
varying float vHighlight;
varying float vOpacity;

void main() {
    vec3 color = vec3(0.0);

    float pulseSpeed = uPulseSpeedBase + vRandom.x * uPulseSpeedRandomMax;
    float pulsePos   = fract(uTime * pulseSpeed);
    float pulseDist  = abs(vUV.x * 0.2 - pulsePos);
    pulseDist        = min(pulseDist, 1.0 - pulseDist);
    float pulse      = exp(-pulseDist * pulseDist * mix(5000.0, 10000.0, vRandom.y)) * vUV.x * uPulseStrength;

    if (vTip > 0.5) {
        vec2 centered = vUV.xy - vec2(0.5);
        if (length(centered) > 0.5) discard;
        float uvMin = 0.5 - uDispersionBand * 0.5;
        float uvMax = 0.5 + uDispersionBand * 0.5;
        float texU  = mix(uvMin, uvMax, vUV.z);
        float texV  = uDispersion * vRandom.x;
        color = texture2D(uTipTexture, vec2(texU, texV)).xyz;
        // color += vHighlight * color;
        gl_FragColor = vec4(color, (vRandom.y / uTipLayers) * vOpacity);
    } else {
        vec3 disperse = texture2D(uTipTexture, vec2(vUV.x * 2.0 * 1.0, uDispersion)).xyz;
        color = vec3(uStrandOpacity);
        color += pulse * mix(vec3(1.0, 0.85, 0.7), disperse, vRandom.y);
        color += vHighlight * disperse * vUV.x * vUV.x * uHighlightStrength * 0.5;
        gl_FragColor = vec4(color, clamp((vRandom.x * vUV.x * vUV.x + pulse * 0.1 + vHighlight * vUV.x * vUV.x) * vOpacity ${globalThis.__brauzeInkAlpha||""}, 0.0, 1.0));
    }

    // gl_FragColor = vec4(vec3(vUV.x), 1.0);
}
`,transparent:!0,depthTest:!1,blending:5,blendEquation:100,blendSrc:204,blendDst:(globalThis.__brauzeBlendDst||201),blendEquationAlpha:100,blendSrcAlpha:(globalThis.__brauzeBlendSrcAlpha||200),blendDstAlpha:(globalThis.__brauzeBlendDstAlpha||201)});z.current=Z;let Qe=new ge(K,Z);Qe.rotateX(Math.PI),ye.add(Qe),Qe.updateWorldMatrix(!0,!1);let et=Qe.matrixWorld.clone().invert(),nt=document.visibilityState===`visible`,it=!1,ot=()=>{if(t.halted()){_.setAnimationLoop(null);return}nt&&it?_.setAnimationLoop(kt):_.setAnimationLoop(null)},ct=()=>{nt=document.visibilityState===`visible`,ot()};document.addEventListener(`visibilitychange`,ct);let Q=-9999,$=new ve(Q,Q),ft=new h,mt=new h,gt=new h,vt=new h,bt=new h,St=t=>{let n=e.getBoundingClientRect();$.set(t.clientX-n.left,t.clientY-n.top)},wt=e=>{$.set(Q,Q)};e.addEventListener(`mousemove`,St),e.addEventListener(`mouseleave`,wt);let Et=0,Ot=0;function kt(n){if(t.shouldStop())return;let r=n*.001,i=Math.min(r-Et,.1);Et=r,Ot+=i,b.fov=Be.get(),b.updateProjectionMatrix(),b.position.set(He.get(),We.get(),Ke.get()),y.rotation.x=qe.get()*Ce,y.rotation.y=Ye.get()*Ce,b.updateWorldMatrix(!0,!1);let ee=e.clientWidth,a=e.clientHeight;if($.x<=Q)X.uniforms.uMouse.value.set(Q,Q);else{let e=$.x/ee*2-1,t=-($.y/a*2-1);ft.set(e,t,.5).applyMatrix4(b.projectionMatrixInverse).applyMatrix4(b.matrixWorld),mt.setFromMatrixPosition(b.matrixWorld),gt.copy(ft).sub(mt).normalize(),b.getWorldDirection(vt);let n=-vt.dot(mt)/vt.dot(gt);bt.copy(mt).addScaledVector(gt,n).applyMatrix4(et),X.uniforms.uMouse.value.set(bt.x,bt.y)}X.uniforms.tPrev.value=q.texture,X.uniforms.uDelta.value=i,X.uniforms.uRadius.value=rt.get(),X.uniforms.uStrength.value=at.get(),X.uniforms.uSpring.value=st.get(),X.uniforms.uDamping.value=lt.get(),X.uniforms.uMaxVelocity.value=ut.get(),X.uniforms.uHighlightRadius.value=ht.get(),X.uniforms.uHighlightSpeed.value=yt.get(),X.uniforms.uOpacitySpeed.value=dt.get(),X.uniforms.uElapsed.value=Ot,X.uniforms.uMaxDelay.value=pt.get(),_.setRenderTarget(J),_.render(Je,Ve),_.setRenderTarget(null);let o=q;q=J,J=o,Z.uniforms.tSim.value=q.texture,Z.uniforms.uTime.value=r,Z.uniforms.uNoiseStrength.value=Re.get(),Z.uniforms.uNoiseScale.value=ze.get(),Z.uniforms.uTipRadius.value=Le.get(),Z.uniforms.uSizeVariance.value=Xe.get(),Z.uniforms.uDispersionOffset.value=Ze.get(),Z.uniforms.uDispersionBand.value=$e.get(),Z.uniforms.uDispersion.value=tt.get(),Z.uniforms.uStrandOpacity.value=xt.get(),Z.uniforms.uHighlightStrength.value=_t.get(),Z.uniforms.uPulseStrength.value=Ct.get(),Z.uniforms.uPulseSpeedBase.value=Tt.get(),Z.uniforms.uPulseSpeedRandomMax.value=Dt.get(),_.render(ye,b)}let At=new ResizeObserver(()=>{b.aspect=e.clientWidth/e.clientHeight,b.updateProjectionMatrix(),_.setSize(e.clientWidth,e.clientHeight)});At.observe(e);let jt=new IntersectionObserver(([e])=>{it=e.isIntersecting,ot()},{threshold:0});return jt.observe(e),t.ready(),()=>{t.end(),m.detach(),e.removeEventListener(`mousemove`,St),e.removeEventListener(`mouseleave`,wt),_.setAnimationLoop(null),At.disconnect(),jt.disconnect(),z.current=null,document.removeEventListener(`visibilitychange`,ct),ye.clear(),K.dispose(),Z.dispose(),G.dispose(),q.dispose(),J.dispose(),Ue.dispose(),X.dispose(),_.dispose(),e.contains(v)&&e.removeChild(v),setTimeout(()=>_.forceContextLoss(),100)}},[U,r,s,u.x,u.y,u.z,d.x,d.y,d.z,f,p,te,H]),i(()=>{if(!I){Pe.current?.dispose(),Pe.current=null,z.current&&(z.current.uniforms.uTipTexture.value=null);return}return Se(B.current,I,e=>{Pe.current?.dispose(),Pe.current=e,z.current&&(z.current.uniforms.uTipTexture.value=e)})},[I]),o(x,{mountRef:Ne,showFallback:!V||!U,fallbackImage:Me,fallbackFit:L,fallbackAlt:R})}function C(e,t=1){if(!e||!e.trim())return{positions:null,numStrands:0};let n=e.split(`,`).map(Number);if(n.length<2||n.length%2!=0||n.some(isNaN))return{positions:null,numStrands:0};let r=[];for(let e=0;e<n.length/2;e++)Math.random()>t||r.push(n[e*2],n[e*2+1],0);return r.length===0?{positions:null,numStrands:0}:{positions:r,numStrands:r.length/3}}function xe(e){return e*e*(3-2*e)+.05}function Se(e,t,n){let r=null;return e.load(t,e=>{e.wrapS=m,e.wrapT=m,e.minFilter=v,e.magFilter=re,r=e,n(e)}),()=>{r?.dispose(),r=null}}var Ce,we=e((()=>{n(),s(),d(),u(),r(),te(),y(),Ce=Math.PI/180,f(S,{points:{title:`Points`,type:p.String,defaultValue:``,description:`Comma-separated x,y point pairs defining strand root positions`},threshold:{title:`Threshold`,type:p.Number,defaultValue:.4,min:0,max:1,step:.01,description:`Fraction of points kept when building strands (lower = fewer strands)`},scale:{title:`Scale`,type:p.Number,defaultValue:.9,min:0,max:2,step:.01,description:`Overall size multiplier for strand positions`},extrudeScale:{title:`Extrude Scale`,type:p.Number,defaultValue:.95,min:0,max:2,step:.01,description:`How much strand tips shrink/grow toward the extrude offset. Also defines the shared launch point every strand springs out from.`},extrudeOffset:{title:`Extrude Offset`,type:p.Object,description:`Direction and distance strands extrude toward. Also defines the shared launch point every strand springs out from.`,controls:{x:{type:p.Number,defaultValue:0,min:-4,max:4,step:.05},y:{type:p.Number,defaultValue:.1,min:-4,max:4,step:.05},z:{type:p.Number,defaultValue:.4,min:-4,max:4,step:.05}}},randomOffset:{title:`Random Offset`,type:p.Object,description:`Per-strand random seed offset used to vary noise`,controls:{x:{type:p.Number,defaultValue:.4,min:-1,max:1,step:.05},y:{type:p.Number,defaultValue:.2,min:-1,max:1,step:.05},z:{type:p.Number,defaultValue:.2,min:-1,max:1,step:.05}}},steps:{title:`Steps`,type:p.Number,defaultValue:32,min:1,max:32,step:1,description:`Number of segments (rings) per strand tube`},tipLayers:{title:`Tip Layers`,type:p.Number,defaultValue:8,min:1,max:16,step:1,description:`Number of stacked quads used to build each strand tip 
 --------- 
 The following properties can be animated`},springSettings:{title:`Spring Settings`,type:p.Object,description:`Duration/bounce used by every animatable property's spring`,controls:{duration:{title:`Duration`,type:p.Number,defaultValue:3e3,min:0,max:2e4,step:10},bounce:{title:`Bounce`,type:p.Number,defaultValue:.2,min:0,max:1,step:.01}}},tubeRadius:{title:`Tube Radius`,type:p.Number,defaultValue:.0032,min:1e-4,max:.1,step:1e-4,description:`Thickness of each strand tube`},tipRadius:{title:`Tip Radius`,type:p.Number,defaultValue:.0035,min:1e-4,max:.1,step:1e-4,description:`Size of the glowing tip quad at each strand's root.`},noiseStrength:{title:`Noise Strength`,type:p.Number,defaultValue:.15,min:0,max:10,step:.01,description:`Amount of turbulent displacement applied along strands`},noiseScale:{title:`Noise Scale`,type:p.Number,defaultValue:5,min:.1,max:20,step:.1,description:`Frequency of the turbulence noise field`},cameraFov:{title:`Camera FOV`,type:p.Number,defaultValue:36,min:10,max:120,step:1,description:`Camera field of view, in degrees`},cameraPosition:{title:`Camera Position`,type:p.Object,description:`Camera position offset (x, y, z)`,controls:{x:{type:p.Number,defaultValue:0,min:-10,max:10,step:.05},y:{type:p.Number,defaultValue:0,min:-10,max:10,step:.05},z:{type:p.Number,defaultValue:1.8,min:-10,max:10,step:.05}}},cameraRotationX:{title:`Camera Rotation X`,type:p.Number,defaultValue:2,min:-180,max:180,step:.5,description:`Camera parent rotation around the X axis, in degrees`},cameraRotationY:{title:`Camera Rotation Y`,type:p.Number,defaultValue:0,min:-180,max:180,step:.5,description:`Camera parent rotation around the Y axis, in degrees`},sizeVariance:{title:`Size Variance`,type:p.Number,defaultValue:.5,min:0,max:1,step:.01,description:`Random variation in tip quad size across strands`},dispersionOffset:{title:`Dispersion Offset`,type:p.Number,defaultValue:.05,min:0,max:.5,step:.001,description:`Depth offset applied to tips for a color-fringing effect`},dispersionBand:{title:`Dispersion Band`,type:p.Number,defaultValue:.9,min:0,max:1,step:.01,description:`Width of the texture band sampled for tip color dispersion`},dispersion:{title:`Dispersion`,type:p.Number,defaultValue:.8,min:0,max:1,step:.01,description:`Vertical texture coordinate used for dispersion color sampling`},simRadius:{title:`Sim Radius`,type:p.Number,defaultValue:.15,min:.01,max:1,step:.01,description:`Radius of the mouse repulsion effect`},simStrength:{title:`Sim Strength`,type:p.Number,defaultValue:8,min:0,max:10,step:.05,description:`Force strength of the mouse repulsion effect`},simSpring:{title:`Sim Spring`,type:p.Number,defaultValue:60,min:.1,max:100,step:.1,description:`Spring stiffness pulling each vertex from the shared launch point toward its final position (and back after mouse repulsion)`},simDamping:{title:`Sim Damping`,type:p.Number,defaultValue:6,min:.1,max:30,step:.1,description:`Damping applied to strand velocity each frame`},simMaxVelocity:{title:`Sim Max Velocity`,type:p.Number,defaultValue:5,min:.1,max:20,step:.1,description:`Speed cap for strand displacement velocity`},opacitySpeed:{title:`Opacity Speed`,type:p.Number,defaultValue:2,min:.1,max:20,step:.1,description:`How quickly each vertex eases from invisible to fully visible as it springs out from the launch point`},maxDelay:{title:`Max Delay`,type:p.Number,defaultValue:1,min:0,max:10,step:.05,description:`Each strand waits a random amount of time, up to this many seconds, before it starts springing out and fading in — strands with 0 delay start immediately`},highlightRadius:{title:`Highlight Radius`,type:p.Number,defaultValue:.3,min:.01,max:1,step:.01,description:`Radius around the mouse where strand tips light up`},highlightStrength:{title:`Highlight Strength`,type:p.Number,defaultValue:2,min:0,max:2,step:.01,description:`Intensity of the mouse-proximity highlight glow`},highlightSpeed:{title:`Highlight Speed`,type:p.Number,defaultValue:10,min:.1,max:20,step:.1,description:`How quickly the highlight fades in/out as the mouse moves`},strandOpacity:{title:`Strand Opacity`,type:p.Number,defaultValue:.25,min:0,max:1,step:.01,description:`Base opacity of strand tubes`},pulseStrength:{title:`Pulse Strength`,type:p.Number,defaultValue:1,min:0,max:2,step:.01,description:`Intensity of the traveling light pulse along strands`},pulseSpeedBase:{title:`Pulse Speed Base`,type:p.Number,defaultValue:.1,min:0,max:1,step:.005,description:`Baseline speed of the traveling light pulse`},pulseSpeedRandomMax:{title:`Pulse Speed Random`,type:p.Number,defaultValue:.1,min:0,max:1,step:.005,description:`Max random speed variation added per strand to the pulse`},tipTexture:{title:`Tip Texture`,type:p.Image,description:`Texture sampled for strand tips and color dispersion`},...b})}));export{we as n,S as t};
//# sourceMappingURL=HeroThreeJS.CEsuyrLB.mjs.map