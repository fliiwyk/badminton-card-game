import * as T from 'three'
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'
import { mesh } from './scenery'
import originalLogo from '../arena/media/BadmintonCard.svg?raw'

const W = 0.063,
  H = 0.091,
  R = 0.00355
const round = new T.Shape()
round.moveTo(R, 0)
round.lineTo(W - R, 0)
round.quadraticCurveTo(W, 0, W, R)
round.lineTo(W, H - R)
round.quadraticCurveTo(W, H, W - R, H)
round.lineTo(R, H)
round.quadraticCurveTo(0, H, 0, H - R)
round.lineTo(0, R)
round.quadraticCurveTo(0, 0, R, 0)
const sheet = new T.ShapeGeometry(round, 12)
const pos = sheet.attributes.position
for (let i = 0; i < pos.count; i++) sheet.attributes.uv.setXY(i, pos.getX(i) / W, pos.getY(i) / H)
sheet.translate(-W / 2, -H / 2, 0)
const body = new T.ExtrudeGeometry(round, {
  depth: 0.00052,
  bevelSegments: 3,
  bevelThickness: 0.000085,
  bevelSize: 0.000092,
  curveSegments: 12,
})
body.translate(-W / 2, -H / 2, -0.00026)
const cutEdge = new T.MeshStandardMaterial({ color: 0xfff0da, roughness: 0.65 })

export function library(maps, clock) {
  const stock = new Map()
  function ink(id) {
    if (stock.has(id)) return stock.get(id)
    const print = id.includes('print')
    const m = new T.MeshStandardMaterial({
      map: maps[id],
      roughness: print ? 0.71 : 0.36,
      metalness: print ? 0 : 0.055,
    })
    m.onBeforeCompile = (s) => {
      s.uniforms.clock = clock
      s.fragmentShader =
        'uniform float clock;\n' +
        s.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
       vec2 p = vMapUv;
       float fibre=fract(sin(dot(floor(p*vec2(1250.,1850.)),vec2(12.1,43.56)))*7432.654);
       outgoingLight*=1.+(fibre-.5)*${print ? '.065' : '.023'};
       vec3 ref=reflect(-normalize(vViewPosition),normal);
       float dist = ref.x+.48*ref.y + .53*p.x - .31*p.y+.71*sin(clock*1.72);
       float broad = exp(-12.*dist*dist);
       float line = exp(-1040.*(dist+.11)*(dist+.11));
       float rim = min(min(p.x,1.-p.x),min(p.y,1.-p.y)*1.44);
       outgoingLight += (broad*.106+line*.066) * vec3(.79,.81,1.) * ${print ? '.23' : '1.'};
       outgoingLight += (1.-smoothstep(.013,.03,rim))*(.1+line+broad)*vec3(.77,.73,1.)*${print ? '0.' : '1.'};
       #include <opaque_fragment>
     `,
        )
    }
    m.customProgramCacheKey = () => id
    stock.set(id, m)
    return m
  }
  return function card(parent, front, back = 'newBack') {
    const node = new T.Group()
    mesh(node, body, cutEdge)
    mesh(node, sheet, ink(front), 0, 0, 0.00036)
    mesh(node, sheet, ink(back), 0, 0, -0.00036).rotation.y = Math.PI
    parent.add(node)
    return node
  }
}

// Flatten the actual letterforms in the club SVG. The sidewalls and narrow
// polished bevel are separate surfaces, catching the key as the words arrive.
export function insignia(parent, clock) {
  const ns = 'http://www.w3.org/2000/svg'
  const svg = new DOMParser().parseFromString(originalLogo, 'image/svg+xml')
  const loader = new SVGLoader()
  function expand(el) {
    for (const node of [...el.querySelectorAll('use')]) {
      const child = svg.querySelector(node.getAttribute('href')).cloneNode(true)
      expand(child)
      const g = svg.createElementNS(ns, 'g')
      g.setAttribute(
        'transform',
        (node.getAttribute('transform') || '') +
          ' translate(' +
          (node.getAttribute('x') || 0) +
          ' ' +
          (node.getAttribute('y') || 0) +
          ')',
      )
      g.append(child)
      node.replaceWith(g)
    }
  }
  const group = new T.Group()
  parent.add(group)
  const parts = []
  for (const [id, suffix] of [
    ['bc-top', 'Top'],
    ['bc-card', 'Base'],
    ['bc-crest', 'Bird'],
  ]) {
    const symbol = svg.getElementById(id).cloneNode(true)
    expand(symbol)
    const tr = svg.getElementById('bc-logo').getAttribute('transform')
    const sub = suffix === 'Bird' ? svg.querySelector('.brandBird use').getAttribute('transform') : ''
    symbol.querySelectorAll('path').forEach((path) => {
      path.setAttribute('fill-rule', 'evenodd')
      path.removeAttribute('fill')
    })
    const doc =
      '<svg xmlns="' +
      ns +
      '"><g transform="' +
      tr +
      '"><g transform="' +
      sub +
      '">' +
      symbol.outerHTML +
      '</g></g></svg>'
    const obj = new T.Group()
    const shapes = loader.parse(doc).paths
    shapes.forEach((path, j) => {
      const violet = suffix === 'Base' || (suffix === 'Bird' && [0, 1, 4, 5].includes(j))
      // The B has two disjoint counters. Keep the outer contour first,
      // as drawn, rather than classifying nested loops by winding.
      let shapes
      if (suffix === 'Bird') shapes = SVGLoader.createShapes(path)
      else {
        const [outline, ...holes] = path.subPaths
        const face = new T.Shape()
        face.curves = outline.curves
        face.holes = holes
        shapes = [face]
      }
      // Triangulate B in the original glyph plane. Projecting the two
      // aligned counters through the italic shear first confuses Earcut.
      const first = suffix === 'Top' && j === 0
      if (first) {
        const b = svg.getElementById('bc-b').getAttribute('d')
        const src = loader.parse('<svg xmlns="' + ns + '"><path fill-rule="evenodd" d="' + b + '"/></svg>')
          .paths[0]
        const [outline, ...holes] = src.subPaths
        shapes[0].curves = outline.curves
        shapes[0].holes = holes
      }
      const geom = new T.ExtrudeGeometry(shapes, {
        depth: 15,
        curveSegments: 14,
        bevelEnabled: true,
        bevelSize: 1.55,
        bevelThickness: 2.1,
        bevelSegments: 4,
      })
      if (first) {
        const [o, x] = path.subPaths[0].getPoints()
        const y = path.subPaths[0].getPoints().at(-2)
        geom.applyMatrix4(
          new T.Matrix4().set(
            (x.x - o.x) / 63,
            (y.x - o.x) / 100,
            0,
            o.x,
            (x.y - o.y) / 63,
            (y.y - o.y) / 100,
            0,
            o.y,
            0,
            0,
            1,
            0,
            0,
            0,
            0,
            1,
          ),
        )
      }
      geom.translate(-441, -169, 0)
      geom.scale(0.00019, 0.00019, 0.00019)
      obj.scale.y = -1
      const wall = new T.MeshStandardMaterial({
        color: violet ? '#5126ae' : '#9085bd',
        roughness: 0.27,
        metalness: 0.27,
      })
      const enamel = new T.MeshStandardMaterial({
        color: violet ? '#af7cfe' : '#fbfbff',
        roughness: 0.29,
        metalness: 0.075,
      })
      enamel.onBeforeCompile = (s) => {
        s.uniforms.clock = clock
        s.vertexShader =
          'varying vec3 letter;\n' +
          s.vertexShader.replace(
            '#include <begin_vertex>',
            '#include <begin_vertex>\n letter=vec3(position.x,-position.y,position.z);',
          )
        s.fragmentShader =
          'varying vec3 letter;uniform float clock;\n' +
          s.fragmentShader.replace(
            '#include <opaque_fragment>',
            `
         float d = letter.x-.43*letter.y+.136 - clock*.168;
         float k = smoothstep(-.026,.007,letter.y-.061*letter.x);
         outgoingLight*= ${violet ? 'mix(vec3(.47,.32,.83),vec3(1.34,1.42,1.23),k)' : 'vec3(.998)'};
         outgoingLight+= vec3(.95,.83,1.)*(.46*exp(-1540.*d*d)+.51*exp(-38000.*d*d));
         #include <opaque_fragment>
       `,
          )
      }
      enamel.customProgramCacheKey = () => String(violet)
      const piece = mesh(obj, geom, [enamel, wall])
      if (suffix === 'Bird' && j === 4) piece.position.z = 0.00053
      piece.castShadow = false
      piece.receiveShadow = false
    })
    group.add(obj)
    parts.push(obj)
  }
  return { group, parts }
}
