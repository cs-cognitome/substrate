"use client";
import { useEffect, useRef, useState } from "react";

// The five line patterns, in the order the shader numbers them.
const PATTERNS = ["waves", "rings", "diagonal", "rosette", "blinds"] as const;

const VERTEX = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

// Draws the text the way banknotes hide images: one set of lines covers the
// whole area, and the letters are only the places where those lines shift and swell.
const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 size, pointer;
uniform float ratio, time, reveal, press, gap;
uniform int pattern;
uniform sampler2D letters;
out vec4 color;

void main(){
  vec2 p = vec2(gl_FragCoord.x, size.y * ratio - gl_FragCoord.y) / ratio;
  float base;
  if (pattern == 0) base = p.y + 15. * sin(p.x * .0055 + time) + 7. * sin(p.x * .013 - time * 1.3 + p.y * .006);
  else if (pattern == 1) base = length(p - size * vec2(.82, .35)) - time * 10.;
  else if (pattern == 2) { vec2 q = vec2(p.x * .8 - p.y * .6, p.x * .6 + p.y * .8); base = q.y + 13. * sin(q.x * .011 + time); }
  else if (pattern == 3) { vec2 q = p - size * vec2(.5, .5); float r = length(q); base = r + 11. * smoothstep(0., 160., r) * sin(atan(q.y, q.x) * 12. + r * .008 + time); }
  else base = p.x + 16. * sin(p.y * .012 + time) + p.y * .15;

  float mark = texture(letters, p / size).r * reveal;
  vec2 d = p - pointer;
  float lens = press * exp(-dot(d, d) / 26000.);
  float phase = base / gap + smoothstep(.1, .9, mark) * .5 + lens * 3.;
  float edge = max(fwidth(phase), .001);
  float dist = abs(fract(phase) - .5);
  float width = mix(.075, .37, smoothstep(.35, .65, mark)) + lens * .05;
  float line = 1. - smoothstep(width - edge * .6, width + edge * .6, dist);

  float mixAt = p.x / size.x * .75 + p.y / size.y * .25 + .06 * sin(time * .7);
  vec3 ink = mix(vec3(1., .23, .10), vec3(.93, .07, .50), smoothstep(.08, .5, mixAt));
  ink = mix(ink, vec3(.09, .15, 1.), smoothstep(.45, .9, mixAt));
  color = vec4(mix(vec3(1.), ink, line), 1.);
}`;

function build(gl: WebGL2RenderingContext) {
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

// Paints each line of text stretched to fill the full width, white on black.
function drawLetters(rows: string[], font: string, width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#fff";
  ctx.font = `200px ${font}`;
  const pad = Math.min(width, height * 2) * 0.045;
  const between = pad * 0.6;
  const rowHeight = (height - pad * 2 - between * (rows.length - 1)) / rows.length;
  const cap = ctx.measureText("H").actualBoundingBoxAscent;
  rows.forEach((row, i) => {
    const box = ctx.measureText(row);
    const wide = box.actualBoundingBoxLeft + box.actualBoundingBoxRight;
    ctx.save();
    ctx.translate(pad, pad + i * (rowHeight + between) + rowHeight);
    ctx.scale((width - pad * 2) / wide, rowHeight / cap);
    ctx.fillText(row, box.actualBoundingBoxLeft, 0);
    ctx.restore();
  });
  return canvas;
}

interface LineArtProps {
  /** Each entry becomes one full-width row of letters. */
  rows: string[];
  pattern: (typeof PATTERNS)[number];
  className?: string;
}

export default function LineArt({ rows, pattern, className = "" }: LineArtProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const text = rows.join("\n");

  useEffect(() => {
    const canvas = canvasRef.current;
    const heading = headingRef.current;
    const gl = canvas?.getContext("webgl2", { antialias: false });
    const program = gl && build(gl);
    // Without WebGL the plain heading simply stays visible.
    if (!canvas || !heading || !gl || !program) return;

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      size: at("size"), pointer: at("pointer"), ratio: at("ratio"), time: at("time"),
      reveal: at("reveal"), press: at("press"), gap: at("gap"), pattern: at("pattern"),
    };
    gl.uniform1i(u.pattern, PATTERNS.indexOf(pattern));

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(heading).fontFamily;
    const mouse = { x: 0, y: 0, toX: 0, toY: 0, press: 0, toPress: 0 };
    let frame = 0;
    let start = 0;
    let visible = true;
    let stopped = false;

    const draw = (now: number) => {
      if (!start) start = now;
      mouse.x += (mouse.toX - mouse.x) * 0.12;
      mouse.y += (mouse.toY - mouse.y) * 0.12;
      mouse.press += (mouse.toPress - mouse.press) * 0.08;
      gl.uniform2f(u.pointer, mouse.x, mouse.y);
      gl.uniform1f(u.press, mouse.press);
      gl.uniform1f(u.time, still ? 0 : (now - start) / 2600);
      const t = still ? 1 : Math.min(1, (now - start) / 1400);
      gl.uniform1f(u.reveal, 1 - (1 - t) ** 3);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      draw(now);
      frame = visible ? requestAnimationFrame(loop) : 0;
    };
    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      // Always draw at double size, so line edges stay smooth on ordinary screens too.
      const ratio = 2;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.size, width, height);
      gl.uniform1f(u.ratio, ratio);
      gl.uniform1f(u.gap, Math.max(5.5, Math.min(11, width / 130)));
      const letters = drawLetters(text.toUpperCase().split("\n"), font, canvas.width, canvas.height);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, letters);
      draw(performance.now());
    };
    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      mouse.toX = e.clientX - box.left;
      mouse.toY = e.clientY - box.top;
      if (!mouse.toPress && mouse.press < 0.05) {
        mouse.x = mouse.toX;
        mouse.y = mouse.toY;
      }
      mouse.toPress = 1;
    };
    const leave = () => {
      mouse.toPress = 0;
    };

    const sizes = new ResizeObserver(resize);
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !still && !frame) frame = requestAnimationFrame(loop);
    });
    // Wait for the first family only: a missing fallback font would reject the whole list.
    document.fonts.load(`200px ${font.split(",")[0]}`).catch(() => []).then(() => {
      if (stopped) return;
      sizes.observe(canvas);
      views.observe(canvas);
      setReady(true);
    });
    if (!still) {
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerleave", leave);
    }

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [text, pattern]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <h1
        ref={headingRef}
        className={`line-art-title absolute inset-0 grid content-center px-[4vw] font-poster uppercase leading-[0.9] text-blue text-[11vw] ${ready ? "opacity-0" : ""}`}
      >
        {rows.map((row) => <span key={row}>{row} </span>)}
      </h1>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full touch-pan-y print:hidden" />
    </div>
  );
}
