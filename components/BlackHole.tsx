"use client";
import { useEffect, useRef, useState } from "react";

// Size of one drawn dot, in CSS pixels.
const DOT = 3;
const FRAME_MS = 1000 / 30;

const VERTEX = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

// Traces light rays bending around a black hole (radius 1), then dithers the
// result to on/off dots in a few shades of green.
const FRAGMENT = `
precision highp float;
uniform vec2 size, center, look;
uniform float time, zoom;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
}
float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
float bayer4(vec2 a){ return bayer2(.5 * a) * .25 + bayer2(a); }
float bayer8(vec2 a){ return bayer4(.5 * a) * .25 + bayer2(a); }

float disk(vec3 hit, vec3 dir){
  float r = length(hit.xz);
  if (r < 2.5 || r > 10.5) return 0.;
  float a = atan(hit.z, hit.x);
  float turn = a + time * 1.6 / pow(r, 1.5) * 2.;
  vec2 ring = vec2(cos(turn), sin(turn));
  float streaks = noise(vec2(r * 5., 7.) + ring * 1.4) * .65 + noise(vec2(r * 13., 3.) + ring * 3.) * .35;
  float fall = pow(2.5 / r, 1.7) * smoothstep(2.5, 2.9, r) * smoothstep(10.5, 5., r);
  vec3 flow = normalize(vec3(-hit.z, 0., hit.x));
  float beam = pow(1. / (1. + .5 * dot(flow, dir)), 3.);
  return fall * (.12 + 1.9 * streaks * streaks) * beam * 1.9;
}

void main(){
  vec2 uv = (gl_FragCoord.xy - center * size) / zoom;
  float tilt = .15 + look.y * .06, spin = look.x * .2;
  vec3 eye = vec3(0., sin(tilt), -cos(tilt)) * 17.;
  vec3 f = normalize(-eye), r = normalize(cross(vec3(0,1,0), f)), u = cross(f, r);
  float roll = -.2 + spin * .3;
  uv = mat2(cos(roll), -sin(roll), sin(roll), cos(roll)) * uv;
  vec3 pos = eye, vel = normalize(f * 1.7 + r * uv.x + u * uv.y);
  vec3 h = cross(pos, vel); float h2 = dot(h, h);
  float light = 0., gone = 0.;
  for (int i = 0; i < 150; i++) {
    float d = length(pos);
    if (d < 1.) { gone = 1.; break; }
    if (d > 19.) break;
    float dt = clamp(d * .09, .05, .8);
    vec3 next = pos + vel * dt;
    if (pos.y * next.y < 0.) light += disk(mix(pos, next, pos.y / (pos.y - next.y)), normalize(vel));
    vel += -1.5 * h2 * pos / pow(d, 5.) * dt;
    pos = next;
  }
  if (gone < .5 && length(pos) > 12.) {
    vec3 s = normalize(vel);
    vec2 sky = vec2(atan(s.x, s.z), asin(clamp(s.y, -1., 1.))) * 320.;
    float star = hash(floor(sky));
    light += step(.9965, star) * 1.4 * hash(floor(sky) + 9.);
  }
  light = 1. - exp(-light * .8);
  float level = light * 4. + bayer8(gl_FragCoord.xy) - .5;
  vec3 c = vec3(.016, .027, .022);
  if (level > .5) c = vec3(.02, .20, .10);
  if (level > 1.5) c = vec3(.0, .50, .22);
  if (level > 2.5) c = vec3(.0, 1., .4);
  if (level > 3.4) c = vec3(.86, 1., .91);
  gl_FragColor = vec4(c, 1.);
}`;

function build(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export default function BlackHole() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = canvas?.parentElement;
    if (!canvas || !box) return;
    const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    const program = gl && build(gl);
    if (!gl || !program) {
      const id = requestAnimationFrame(() => setFailed(true));
      return () => cancelAnimationFrame(id);
    }

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = { size: at("size"), center: at("center"), look: at("look"), time: at("time"), zoom: at("zoom") };

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const look = { x: 0, y: 0, toX: 0, toY: 0 };
    let frame = 0;
    let last = 0;
    let visible = true;

    const draw = (now: number) => {
      look.x += (look.toX - look.x) * 0.05;
      look.y += (look.toY - look.y) * 0.05;
      gl.uniform2f(uniforms.look, look.x, look.y);
      gl.uniform1f(uniforms.time, 20 + now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      frame = visible ? requestAnimationFrame(loop) : 0;
      if (now - last < FRAME_MS - 2) return;
      last = now;
      draw(now);
    };
    const resize = () => {
      const cols = Math.ceil(box.clientWidth / DOT);
      const rows = Math.ceil(box.clientHeight / DOT);
      canvas.width = cols;
      canvas.height = rows;
      canvas.style.width = `${cols * DOT}px`;
      canvas.style.height = `${rows * DOT}px`;
      const narrow = box.clientWidth < 768;
      gl.viewport(0, 0, cols, rows);
      gl.uniform2f(uniforms.size, cols, rows);
      gl.uniform2f(uniforms.center, narrow ? 0.56 : 0.64, narrow ? 0.79 : 0.65);
      gl.uniform1f(uniforms.zoom, narrow ? cols * 0.95 : Math.min(cols * 0.5, rows * 0.95));
      draw(last);
    };
    const move = (e: PointerEvent) => {
      look.toX = (e.clientX / innerWidth) * 2 - 1;
      look.toY = (e.clientY / innerHeight) * 2 - 1;
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(box);
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !still && !frame) frame = requestAnimationFrame(loop);
    });
    views.observe(box);
    if (!still) addEventListener("pointermove", move, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-cover bg-center"
      style={failed ? { backgroundImage: "url('/blackhole.png')" } : undefined}
    >
      <canvas ref={canvasRef} className={failed ? "hidden" : "block max-w-none [image-rendering:pixelated]"} />
      <div className="dot-gaps absolute inset-0" />
    </div>
  );
}
