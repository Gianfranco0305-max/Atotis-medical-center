import {
  CatmullRomCurve3,
  Group,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Texture,
  TubeGeometry,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderer,
  WebGLRenderTarget,
} from "three";
import { casting, opening } from "./glass";
import crystal from "./crystal.frag?raw";
import floor from "./floor.frag?raw";

const vertexShader = `
varying vec3 world, norm, eye;
varying vec2 section;
void main(){
 world=(modelMatrix*vec4(position,1.)).xyz;
 norm=mat3(modelMatrix)*normal;
 eye=cameraPosition-world;
 section=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`;
const photoShader = `
varying vec2 section;
uniform sampler2D photo;
uniform vec2 crop;
uniform float angle;
void main(){
 vec2 uv=(section-.5)*crop+.5;
 uv.x+=.45*(1.-crop.x)*angle;
 vec3 colour=texture2D(photo,uv).rgb;
 float edge=smoothstep(.0,.08,section.y);
 gl_FragColor=vec4(colour*(.9+.1*edge),1.);
}`;
const threadShader = `
varying vec3 norm,eye;
void main(){
 vec3 n=normalize(norm);
 float l=.5+.5*dot(n,normalize(vec3(.4,.8,.5)));
 vec3 copper=mix(vec3(.49,.125,.02),vec3(1.,.48,.065),l);
 gl_FragColor=vec4(copper+pow(l,12.)*.39,1.);
}`;

// The opaque pass also serves as a refraction map. Reusing the depth buffer
// keeps the parts of the glass behind the photograph correctly occluded.
export function mount(
  canvas: HTMLCanvasElement,
  ctx: WebGL2RenderingContext,
  image: HTMLImageElement,
  chapter: number,
) {
  const renderer = new WebGLRenderer({
    canvas,
    context: ctx,
    antialias: true,
    alpha: false,
  });
  const target = new WebGLRenderTarget(1, 1);
  const scene = new Scene(),
    glassScene = new Scene();
  const camera = new PerspectiveCamera(29, 1, 0.1, 80);
  const lens = chapter === 2,
    night = lens ? 1 : 0;
  const sky = lens ? 0x071d2e : 0xf9f7f1;
  renderer.setClearColor(sky);
  renderer.autoClear = false;
  const feet = Array.from({ length: 3 }, () => new Vector4(0, 0, 1, 0));
  const width = new Vector2();
  const material = (
    fragmentShader: string,
    uniforms: ShaderMaterial["uniforms"] = {},
  ) => new ShaderMaterial({ vertexShader, fragmentShader, uniforms });
  const ground = new Mesh(
    new PlaneGeometry(80, 80),
    material(floor, { feet: { value: feet }, night: { value: night } }),
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);
  const wall = new Mesh(new PlaneGeometry(140, 90), ground.material);
  wall.position.z = -28;
  scene.add(wall);
  const photograph = new Texture(image);
  photograph.needsUpdate = true;
  const photoRatio = image.naturalWidth / image.naturalHeight;
  const photo = material(photoShader, {
    photo: { value: photograph },
    angle: { value: 0 },
    crop: {
      value: new Vector2(Math.min(1, 1 / photoRatio), Math.min(1, photoRatio)),
    },
  });
  const portal = new Group();
  const layers: Group[] = [];
  const addFrame = (
    x: number,
    z: number,
    r: number,
    h: number,
    thickness: number,
    depth: number,
    amber = 0,
  ) => {
    const frame = new Group();
    const glass = material(crystal, {
      plate: { value: target.texture },
      viewport: { value: width },
      night: { value: night },
      amber: { value: amber },
    });
    frame.add(new Mesh(casting(r, h, thickness, depth), glass));
    frame.position.set(x, h ? 0 : r + thickness, z);
    feet[layers.length].set(x, z, h ? r : 0, 1);
    layers.push(frame);
    glassScene.add(frame);
    return frame;
  };
  if (chapter === 6) {
    const big = addFrame(0.56, 0, 1.78, 1.84, 0.155, 0.25);
    portal.position.copy(big.position);
    portal.add(new Mesh(opening(1.73, 1.84), photo));
    addFrame(-2.2, 0.7, 0.81, 1.07, 0.101, 0.14, 1);
  } else if (lens) {
    addFrame(0, 0, 2.12, 0, 0.203, 0.32);
    portal.position.set(0, 2.323, 0);
    portal.add(new Mesh(opening(2.07, 0), photo));
  } else {
    const offset = chapter === 1 ? 0.95 : chapter === 3 ? 1.62 : 1.98;
    const count = chapter === 5 ? 1 : chapter === 0 || chapter === 3 ? 2 : 3;
    for (let i = 0; i < count; i++) {
      const x = (chapter === 5 ? -0.4 : 0.72) - offset * i;
      const f = addFrame(
        x,
        -1.25 * i,
        2.13,
        2.2,
        i === 0 ? 0.139 : 0.104,
        0.215,
        chapter === 4 && i === 1 ? 1 : 0,
      );
      if (!i) portal.position.copy(f.position);
    }
    portal.add(new Mesh(opening(2.094, 2.2), photo));
  }
  scene.add(portal);
  const line = new CatmullRomCurve3(
    [
      [-7, 0.018, -2.8],
      [-4, 0.018, -1.45],
      [-2.8, 0.018, -0.53],
      [-1.85, 0.018, 0.47],
      [0.35, 0.018, 0.97],
      [3.6, 0.018, 0.22],
      [6, 0.018, -1.2],
    ].map((point) => new Vector3(...point)),
  );
  scene.add(
    new Mesh(
      new TubeGeometry(line, 164, 0.014, 8, false),
      material(threadShader),
    ),
  );
  let dx = 0,
    dy = 0,
    x = 0,
    y = 0,
    id = 0,
    stopped = false,
    visible = false,
    start = 0;
  const small = matchMedia("(pointer:coarse)").matches;
  let last = 0;
  function paint(now: number) {
    id = 0;
    if (stopped || !visible || document.hidden) return;
    if (!start) start = now;
    const intro = Math.pow(1 - Math.min(1, (now - start) / 930), 3);
    const ease = 1 - Math.exp(-Math.min(75, now - last) / 108);
    last = now;
    x += (dx - x) * ease;
    y += (dy - y) * ease;
    const tilt =
      (lens ? -0.26 : chapter === 5 ? 0 : chapter === 1 ? 0.03 : 0.28) +
      0.135 * x +
      0.115 * intro;
    const distance =
      (chapter === 6 ? 10.3 : lens ? 11.2 : 11.35) + intro * 0.44;
    camera.position.set(
      distance * Math.sin(tilt),
      3.38 - y * 0.48,
      distance * Math.cos(tilt),
    );
    camera.lookAt(lens ? 0 : -0.54, chapter === 6 ? 1.83 : 2.12, 0);
    photo.uniforms.angle.value =
      x + (chapter === 2 || chapter === 3 ? 0.67 : 0);
    layers.forEach((f, i) => {
      f.rotation.y =
        (lens ? 0.08 : -0.045) + x * 0.065 + intro * 0.24 * (i + 1);
      if (!i) portal.rotation.copy(f.rotation);
    });
    renderer.setRenderTarget(target);
    renderer.clear();
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.clear();
    renderer.render(scene, camera);
    renderer.render(glassScene, camera);
    canvas.dataset.ready = "true";
    if (intro > 0 || Math.abs(dx - x) + Math.abs(dy - y) > 0.002) request();
  }
  function request() {
    if (!id && !stopped && visible && !document.hidden)
      id = requestAnimationFrame(paint);
  }
  const parent = canvas.parentElement!;
  function resize() {
    const { clientWidth: w, clientHeight: h } = parent;
    if (!w || !h) return;
    const dpr = Math.min(
      window.devicePixelRatio,
      small ? 1.6 : 1.45,
      Math.sqrt(1500000 / (w * h)),
    );
    if (
      canvas.width !== Math.round(w * dpr) ||
      canvas.height !== Math.round(h * dpr)
    )
      renderer.setSize(Math.round(w * dpr), Math.round(h * dpr), false);
    renderer.getDrawingBufferSize(width);
    target.setSize(width.x, width.y);
    camera.aspect = w / h;
    camera.fov = Math.max(
      28.3,
      (2 * Math.atan((lens ? 2.75 : 3.72) / (11.2 * camera.aspect)) * 180) /
        Math.PI,
    );
    camera.updateProjectionMatrix();
    request();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(parent);
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      resize();
      request();
    }
  });
  view.observe(parent);
  const move = (event: PointerEvent) => {
    const bounds = parent.getBoundingClientRect();
    dx = Math.min(
      1,
      Math.max(-1, (2 * (event.clientX - bounds.left)) / bounds.width - 1),
    );
    dy = (2 * (event.clientY - bounds.top)) / bounds.height - 1;
    request();
  };
  const reset = () => {
    dx = dy = 0;
    request();
  };
  function lost() {
    stopped = true;
    delete canvas.dataset.ready;
  }
  parent.addEventListener("pointermove", move);
  parent.addEventListener("pointerleave", reset);
  parent.addEventListener("pointerdown", move);
  document.addEventListener("visibilitychange", request);
  canvas.addEventListener("webglcontextlost", lost);
  return () => {
    stopped = true;
    cancelAnimationFrame(id);
    observer.disconnect();
    view.disconnect();
    parent.removeEventListener("pointermove", move);
    parent.removeEventListener("pointerleave", reset);
    parent.removeEventListener("pointerdown", move);
    document.removeEventListener("visibilitychange", request);
    canvas.removeEventListener("webglcontextlost", lost);
    for (const s of [scene, glassScene])
      s.traverse((o) => {
        if (o instanceof Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
    photograph.dispose();
    target.dispose();
    renderer.resetState();
    renderer.dispose();
    ctx.pixelStorei(ctx.UNPACK_FLIP_Y_WEBGL, false);
    delete canvas.dataset.ready;
  };
}
