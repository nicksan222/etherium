import type { Picture } from './waltz';
import { fragmentShader, vertexShader } from './waltz-shaders';

type Layout = {
  ratio: number;
  center: { x: number; y: number };
  hubRadius: number;
  firstRing: number;
  farthest: number;
};

function compile(gl: WebGL2RenderingContext, type: GLenum, source: string): WebGLShader {
  const shader = gl.createShader(type);

  if (!shader) throw new Error('The browser lost its WebGL context.');

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  return shader;
}

function link(gl: WebGL2RenderingContext): WebGLProgram {
  const program = gl.createProgram();

  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertexShader));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragmentShader));
  gl.bindAttribLocation(program, 0, 'position');
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw new Error(`The waltz cannot be drawn: ${gl.getProgramInfoLog(program)}`);

  gl.useProgram(program);

  return program;
}

function upload(gl: WebGL2RenderingContext, couples: ImageBitmap): void {
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, couples);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  // Smaller copies would mix neighbouring drawings of the sheet.
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAX_LEVEL, 5);
}

/** Fits the canvas to the page and the first ring between the hub and the edge of the screen. */
function measure(canvas: HTMLCanvasElement, hub: HTMLElement): Layout {
  const { clientWidth: width, clientHeight: height } = canvas;
  const ratio = Math.min(devicePixelRatio, width > 1600 ? 1.25 : 2);
  const page = canvas.getBoundingClientRect();
  const circle = hub.getBoundingClientRect();
  const hubRadius = circle.width / 2;
  const x = circle.left - page.left + hubRadius;
  const y = circle.top - page.top + hubRadius;

  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);

  return {
    ratio,
    center: { x, y },
    hubRadius,
    firstRing: Math.max(height / 2 - hubRadius - 6, hubRadius * 0.8),
    farthest: Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) * 1.1
  };
}

/** Returns the function that draws one moment of the waltz, or nothing without WebGL 2. */
export async function prepareCanvas(canvas: HTMLCanvasElement, hub: HTMLElement, sheet: string) {
  const image = await (await fetch(sheet)).blob();
  const couples = await createImageBitmap(image, { premultiplyAlpha: 'none' });
  // Asked for last: the canvas turns black from here to the first drawing.
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false });

  if (!gl) return undefined;

  const program = link(gl);
  const locations = new Map<string, WebGLUniformLocation | null>();

  upload(gl, couples);

  const at = (name: string) => {
    if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name));

    return locations.get(name) ?? null;
  };

  let layout = measure(canvas, hub);

  return {
    layout: () => layout,
    measure: () => {
      layout = measure(canvas, hub);
    },
    draw({ frame, angles, blur, reveal, wave }: Picture) {
      const { ratio, center, hubRadius, firstRing, farthest } = layout;
      const reach = (progress: number) => (hubRadius + (farthest - hubRadius) * progress) * ratio;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(at('size'), canvas.width, canvas.height);
      gl.uniform2f(at('center'), center.x * ratio, center.y * ratio);
      gl.uniform1f(at('hubRadius'), hubRadius * ratio);
      gl.uniform1f(at('firstRing'), firstRing * ratio);
      gl.uniform1f(at('frame'), frame);
      gl.uniform1f(at('blur'), blur);
      gl.uniform1f(at('revealRadius'), reach(reveal));
      gl.uniform1f(at('waveRadius'), wave ? reach(wave) : 0);
      gl.uniform1fv(at('angles'), angles);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
}
