import * as T from 'three'
import { radius, replayStage } from './review-scene.js'

const { smoothstep: ease, lerp: mix, clamp } = T.MathUtils
export const impact = 1.06
export const release = impact + 0.26
export const ground = release + 1.32
export const verdict = ground + 0.22
export const duration = 3.78
const height = 1.395
const depth = 0.058
const speed = (Math.PI * depth) / (release - impact)

// The cork and the centre of the web travel together until the tension
// releases them. A smaller travelling wave continues towards the posts.
export function deflection(t) {
  if (t <= impact) return 0
  const phase = ((t - impact) * Math.PI) / (release - impact)
  return depth * Math.sin(phase) * Math.exp(-7 * Math.max(0, t - release))
}

export function motion(t, kind = 'short_serv') {
  const approach = Math.max(0, impact - t)
  const contact = ease(t, impact, release)
  const after = Math.max(0, t - release)
  const fall = clamp(after / (ground - release), 0, 1)
  const down = Math.min(1, fall * fall * (2.7 - 1.7 * fall))
  const hop = clamp((t - ground) / 0.34, 0, 1)
  const rest = ease(t, ground + 0.08, ground + 0.54)
  const pitch = kind === 'long_serv' ? 0.18 : 0.08
  const x =
    -radius +
    (t <= release
      ? deflection(t) - speed * approach * (1 + 0.33 * approach)
      : -0.21 * (1 - Math.exp((-speed * after) / 0.21)) - 0.046 * hop)
  const y =
    mix(height - 0.009 * contact, radius, down) -
    approach * (pitch * speed + 0.077 * approach) +
    0.068 * hop * (1 - hop)
  const z = -0.074 * approach + 0.032 * fall + 0.008 * hop
  const tilt =
    Math.PI / 2 +
    pitch +
    0.19 * approach -
    0.37 * contact -
    (1.32 + pitch) * ease(after, 0, 0.54) +
    0.22 * Math.sin(10 * after) * Math.exp(-2.2 * after) +
    1.4 * rest
  const spin = -5.2 * approach + 0.73 * contact + 2.4 * fall + 0.6 * hop
  return { x, y, z, tilt, spin, down }
}

// Actual mesh in the YZ plane. The 18 mm squares are shaded analytically
// with screen-space coverage so the far cords do not shimmer during the pan.
function serviceNet() {
  const geo = new T.PlaneGeometry(6.1, 0.76, 340, 76)
  geo.rotateY(-Math.PI / 2)
  geo.translate(0, 1.524 - 0.38, 0)
  const mat = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      bend: { value: 0 },
      elapsed: { value: 0 },
      centre: { value: new T.Vector2(height, 0) },
      cork: { value: new T.Vector3() },
    },
    vertexShader: `
      uniform float bend, elapsed;
      uniform vec2 centre;
      varying vec3 world;
      varying vec2 weave;
      void main() {
        vec3 p=position;
        weave=vec2(p.z,1.524-p.y);
        float d=length((p.yz-centre)*vec2(1.15,1.0));
        float incoming=elapsed-d*0.84;
        float wave=0.005*sin(incoming*22.)*exp(-5.*max(incoming,0.)-2.8*d)
          *smoothstep(0.,0.07,incoming)*smoothstep(.055,.15,d);
        float pin=smoothstep(.0,.105,weave.y);
        p.x+=pin*(bend*exp(-d*d*95.)+wave);
        p.y+=.027*pow(p.z/3.05,2.);
        world=p;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }
    `,
    fragmentShader: `
      varying vec3 world;
      varying vec2 weave;
      uniform vec3 cork;
      void main() {
        vec2 cell=weave/0.018;
        vec2 fw=max(fwidth(cell),vec2(.0001));
        vec2 dist=abs(fract(cell+.5)-.5);
        vec2 yarn=1.-smoothstep(vec2(.051)-fw*.5,vec2(.051)+fw*.5,dist);
        float knot=1.-smoothstep(.066,.099,length(dist));
        float cover=max(knot,max(yarn.x,yarn.y));
        float tube=1.-smoothstep(.0,.055,min(dist.x,dist.y));
        float fibre=0.5+.5*sin(6.283*(cell.x+cell.y)*12.)*(1.-smoothstep(.01,.08,length(fw)));
        vec3 color=mix(vec3(.032,.024,.083),vec3(.135,.153,.245),tube*(.65+.35*fibre));
        color+=.05*knot;
        if(weave.y<.0375 || weave.y>.755) {
          cover=1.;
          float edge=min(weave.y,.0375-weave.y);
          float seam=1.-smoothstep(.00022,.0007,abs(edge-.003));
          float stitch=step(.24,fract(weave.x*245.));
          color=mix(vec3(.54,.56,.67),vec3(.965,.961,.99),smoothstep(.0,.0021,edge));
          color-=.145*seam*(.4+.6*stitch);
          color+=.024*fibre;
        }
        vec3 n=normalize(cross(dFdx(world),dFdy(world)));
        color*=.88+.12*abs(dot(n,normalize(vec3(-1.,1.,.3))));
        color*=1.-.51*exp(-50.*max(0.,length(world-cork)-.013));
        gl_FragColor=vec4(color,cover);
      }`,
    transparent: true,
    depthWrite: false,
  })
  const net = new T.Mesh(geo, mat)
  net.name = 'Filet'
  return net
}

export function build(stands) {
  const { scene, camera, bird, skirt, mat } = replayStage(stands, true)
  const net = serviceNet()
  scene.add(net)
  const post = new T.Mesh(
    new T.CylinderGeometry(0.026, 0.03, 1.555, 24),
    new T.MeshStandardMaterial({ color: 0x342162, roughness: 0.48 }),
  )
  post.position.set(0, 0.7775, -3.06)
  const cap = new T.Mesh(
    new T.CylinderGeometry(0.027, 0.027, 0.018, 24),
    new T.MeshStandardMaterial({ color: 0xbba3ed }),
  )
  cap.position.y = 0.775
  post.add(cap)
  scene.add(post)
  const cloth = net.material.uniforms
  const aim = new T.Vector3()
  function at(t, kind) {
    const { x, y, z, tilt, spin, down } = motion(t, kind)
    bird.position.set(x, y, z)
    bird.rotation.set(-0.09, 0, tilt, 'XZY')
    bird.rotateY(spin)
    skirt.set(0, 0.061, 0).applyQuaternion(bird.quaternion).add(bird.position)
    cloth.cork.value.copy(bird.position)
    cloth.bend.value = deflection(t)
    cloth.elapsed.value = t - impact
    cloth.centre.value.set(height - 0.009 * ease(t, impact, release), 0)

    // Track the serve from the player's side. Swing out along the net at
    // contact, then tilt down and let the cork fall into the frame.
    const arrival = ease(t, 0, impact + 0.14)
    const drop = ease(t, release, ground)
    const settle = ease(t, ground - 0.05, duration)
    const narrow = Math.max(1, 1.14 / camera.aspect)
    const distance = (mix(0.94, 0.46, arrival) + 0.25 * Math.sin(drop * Math.PI) - 0.1 * settle) * narrow
    const elevation = 0.07 + 0.13 * arrival + 0.19 * drop + 0.23 * settle
    const azimuth = -0.13 - 0.62 * arrival + 0.47 * drop + 0.24 * settle
    aim.set(x + (0.183 - 0.209 * arrival) / narrow, y + 0.024 + 0.033 * down, z)
    camera.position.setFromSphericalCoords(distance, Math.PI / 2 - elevation, azimuth).add(aim)
    camera.lookAt(aim)
    camera.focus = distance
    mat.material.uniforms.focal.value = distance
  }
  at(0)
  return {
    scene,
    camera,
    at,
    duration,
    fps: 60,
    keys: [0, 0.45, impact, impact + 0.13, release, 1.86, 2.3, ground, verdict, 3.55],
  }
}
