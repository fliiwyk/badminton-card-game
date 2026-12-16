import * as T from 'three'

// Depth-aware iris. The page stays in focus as the surface under it falls
// through the focal plane. Avoid bleeding the moving edge into the background.
export function lens(renderer, cam, stadium) {
  const { width: w, height: h } = renderer.domElement
  const film = new T.WebGLRenderTarget(w, h, { depthTexture: new T.DepthTexture(w, h), samples: 4 })
  const layer = new T.Scene(),
    eye = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 2)
  eye.position.z = 1
  const material = new T.ShaderMaterial({
    uniforms: {
      image: { value: film.texture },
      depth: { value: film.depthTexture },
      hall: { value: stadium },
      plane: { value: 0 },
      iris: { value: 0 },
      dissolve: { value: 0 },
      frame: { value: new T.Vector2(cam.near, cam.far) },
      pan: { value: stadium.offset },
      desk: { value: 0 },
    },
    vertexShader: 'varying vec2 p; void main(){p=uv; gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `
    varying vec2 p;
    uniform sampler2D image,depth,hall;
    uniform float plane,iris,dissolve,desk;
    uniform vec2 frame,pan;
    float dist(vec2 uv) { return frame.x*frame.y/(frame.y+(frame.x-frame.y)*texture2D(depth,uv).r); }
    void main(){
      float z=dist(p);
      float coc = clamp((abs(z-plane)-.008)/max(z,.001),0.,.61)*iris;
      float away = dissolve*smoothstep(.061,.098,z-plane);
      vec3 color=texture2D(image,p).rgb;
      float sum=1.;
      if(coc>.00044){
        vec2 v=vec2(1.,0.);
        for(int i=1;i<=27;i++){
          v=mat2(-.73737,.67549,-.67549,-.73737)*v;
          vec2 pos=p+v*vec2(.5625,1.)*sqrt(float(i)/27.)*coc;
          float d=dist(pos);
          float amt=smoothstep(-.046,0.,d-z);
          color+=texture2D(image,pos).rgb*amt;sum+=amt;
        }
      }
      color/=sum;
      if(away>0.)color=mix(color,texture2D(hall,p*.91+pan).rgb,away);
      float bright=pow(max(0.,1.-length(p-vec2(.24,.76))),4.);
      color=color*mix(vec3(1.),vec3(1.05,.974,.879),desk)+vec3(.087,.034,.002)*bright*desk;
      color*=1.-.52*smoothstep(.38,.754,length(p-.5));
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`,
  })
  layer.add(new T.Mesh(new T.PlaneGeometry(2, 2), material))
  return (scene, focus, width, mix, desk) => {
    const u = material.uniforms
    u.plane.value = focus
    u.iris.value = width
    u.dissolve.value = mix
    u.desk.value = desk
    renderer.setRenderTarget(film)
    renderer.render(scene, cam)
    renderer.setRenderTarget(null)
    renderer.render(layer, eye)
  }
}
