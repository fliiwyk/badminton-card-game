import * as T from 'three'

// A repeating rubber grain with mipmaps so the court doesn't sparkle during
// the dolly. The same small relief is used on the skin of the cork.
export function makeGrain() {
  let seed = 4311
  const pixels = new Uint8Array(256 * 256 * 4)
  for (let i = 0; i < pixels.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    pixels[i] = pixels[i + 1] = pixels[i + 2] = seed >>> 24
    pixels[i + 3] = 255
  }
  const map = new T.DataTexture(pixels, 256, 256)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.generateMipmaps = true
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.needsUpdate = true
  return map
}

// The replay only needs one plane. Intersect the camera ray with the mat in
// metres so that paint, contact and the two penumbrae stay on the same floor.
export function makeMat(grain, cork, skirt, contact, stands, service = false) {
  const mat = new T.ShaderMaterial({
    defines: service ? { AT_NET: 1 } : {},
    uniforms: {
      stands: { value: stands || grain },
      cork: { value: cork },
      skirt: { value: skirt },
      grain: { value: grain },
      mark: { value: 0 },
      hit: { value: contact },
      focal: { value: 1 },
    },
    depthWrite: false,
    depthTest: false,
    vertexShader: `
      varying vec3 ray;
      void main(){
        gl_Position=vec4(position.xy,1.0,1.0);
        ray=vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
      }
    `,
    fragmentShader: `
      varying vec3 ray;
      uniform vec3 cork,skirt;
      uniform vec2 hit;
      uniform float mark,focal;
      uniform sampler2D grain,stands;
      float shade(vec2 p,vec3 centre,float radius){
        vec2 shift=centre.xz+centre.y*vec2(.55,-.48);
        float blur=centre.y*.52;
        float d=length((shift-p)*vec2(.89,1.));
        return (1.-smoothstep(radius-blur,radius+blur,d))*radius/(radius+blur);
      }
      void main(){
        float depth=cameraPosition.y/max(-ray.y,0.00001);
        vec2 p=cameraPosition.xz+ray.xz*depth;
        float focus=abs(depth-focal);
        float blur=min(.015, .068*focus*focus + .002*focus);
        float pixel=max(fwidth(p.x),0.00003);
        float edge=pixel*0.52+blur;
        float fine=texture2D(grain,p*13.8).r-.5;
        float emboss=texture2D(grain,p*5.8).r-.5;
        float relief=(fine*.14+emboss*.09)*(1.0-smoothstep(.0001,.0012,blur));
        // A 40 mm painted stripe. White is in-bounds, positive X is out.
        float line=1.-smoothstep(.020-edge,.020+edge,abs(p.x+.020+fine*.00012));
        float distanceFromLamp=length((p-vec2(.005,-.045))*vec2(1.7,1.));
        #ifdef AT_NET
          line=1.-smoothstep(.020-edge,.020+edge,abs(abs(p.x)-1.98));
          distanceFromLamp=.52*length(p-vec2(-.22,.045));
        #endif
        float pool=exp(-3.85*distanceFromLamp);
        vec3 floorColor=mix(vec3(.016,.273,.245),vec3(.035,.65,.525),pool);
        floorColor*=1.-smoothstep(.0,.13,p.x)*.115;
        floorColor+=vec3(.01,.015,.022)*texture2D(grain,p*.25).r;
        vec3 paint=mix(vec3(.40,.63,.66),vec3(1.,1.,.959),.32+.68*pool);
        vec3 col=mix(floorColor,paint,line);
        float incidence=1.-clamp(-normalize(ray).y,0.,1.);
        float spec=pow(incidence,4.)*(.36+.09*cos(9.*p.x+1.5*p.y));
        col+=vec3(.32,.43,.47)*spec*(1.-line*.65);
        col+=relief*(.75+spec)*(1.-line*.4);
        // Faint lanes in the distance and a defocused courtside barrier.
        #ifdef AT_NET
        float farLine=1.-smoothstep(.01,.09,abs(p.y+2.6));
        #else
        float farLine=1.-smoothstep(.01,.09,abs(p.y+.68));
        #endif
        col=mix(col,vec3(.59,.77,.78),farLine*.29);
        float horizon=ray.y+.085;
        // Only the seating tiers and floodlights of the existing Blender hall.
        vec2 uv=vec2(.52+ray.x*.59,.42+horizon*2.00);
        #ifdef AT_NET
          uv=vec2(.48+ray.x*.52,.49+horizon*1.07);
        #endif
        vec3 wall=texture2D(stands,clamp(uv,.01,.99),4.3).rgb;
        col=mix(col,wall,smoothstep(-.021,.009,horizon));
        float shadow=shade(p,cork,.013);
        shadow=max(shadow,.7*shade(p,mix(cork,skirt,.54),.019));
        shadow=max(shadow,.79*shade(p,skirt,.03));
        col*=1.-vec3(.61,.53,.42)*shadow;
        float gap=max(cork.y-.013,0.);
        float occlusion=exp(-length(p-cork.xz)*114.-gap*95.);
        col*=1.-.94*occlusion;
        float d=length((p-hit)*vec2(.89,1.0));
        float radius=.0074*mark;
        float spot=1.-smoothstep(radius-pixel,radius+pixel,d);
        float border=1.-smoothstep(.00054-pixel*.6,.00054+pixel*.6,abs(d-radius-.00165));
        col=mix(col,vec3(.008,.010,.014),spot*mark);
        col=mix(col,vec3(1.,.98,.93),border*mark);
        gl_FragColor=vec4(col,1.);
      }
    `,
  })
  const floor = new T.Mesh(new T.PlaneGeometry(2, 2), mat)
  floor.name = 'Tapis'
  floor.renderOrder = -10
  floor.frustumCulled = false
  return floor
}
