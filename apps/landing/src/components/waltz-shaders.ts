export const vertexShader = `#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0., 1.); }`;

/** Draws every ring in one pass: finds the ring of the pixel, then the couples that cover it. */
export const fragmentShader = `#version 300 es
precision highp float;
uniform sampler2D couples;
uniform vec2 size, center;
uniform float hubRadius, firstRing, frame, blur, revealRadius, waveRadius, angles[6];
out vec4 color;
const float TURN = 6.2831853;

vec3 groundColor(int ring) {
  ring %= 5;
  return ring == 0 ? vec3(.835, .070, .360) : ring == 1 ? vec3(.985, .675, .090)
    : ring == 2 ? vec3(.0, .455, .345) : ring == 3 ? vec3(.420, .190, .600) : vec3(.930, .265, .150);
}

vec3 dressColor(int ring) {
  ring %= 5;
  return ring == 0 ? vec3(1., .86, .36) : ring == 1 ? vec3(.95, .22, .46)
    : ring == 2 ? vec3(1., .68, .76) : ring == 3 ? vec3(.56, .86, .72) : vec3(.99, .93, .84);
}

// One drawing of the 4x4 sheet, with the green of the original dress replaced.
vec4 couple(vec2 at, float drawing, float detail, vec3 dress) {
  if (at.x < .004 || at.x > .996 || at.y < .004 || at.y > .996) return vec4(0.);
  vec4 ink = textureLod(couples, (vec2(mod(drawing, 4.), floor(drawing / 4.)) + at) * .25, detail);
  float light = dot(ink.rgb, vec3(.3, .55, .15));
  float green = smoothstep(.12, .34, (ink.g - ink.r) / max(ink.g, .05)) * smoothstep(.20, .36, light);
  ink.rgb = mix(mix(ink.rgb, ink.rgb * 1.12, step(.3, light)), min(dress * (light * 1.95), vec3(1.)), green);
  return vec4(ink.rgb * ink.a, ink.a);
}

vec3 dancers(vec2 point, int ring, float angle, float inner, float outer, vec3 ground, vec3 dress) {
  float height = (outer - inner) * 1.06;
  float count = floor(TURN * (inner + height * .55) / (height * .66)), gap = TURN / count;
  float nearest = floor((atan(point.x, point.y) + angle) / gap + .5);
  float detail = max(0., log2(512. / height) - .35);
  vec4 ink = vec4(0.);
  for (int side = 0; side < 3; side++) {
    float index = nearest + (side == 0 ? 0. : side == 1 ? -1. : 1.), turn = index * gap - angle;
    vec2 local = vec2(dot(point, vec2(cos(turn), -sin(turn))), dot(point, vec2(sin(turn), cos(turn))));
    vec2 at = vec2(local.x / height + .5, 1. - (outer - height * .012 - local.y) / height);
    float drawing = mod(mod(index, count) * (ring % 2 == 0 ? 1. : 5.) + frame, 13.);
    ink += couple(at, drawing, detail, dress) * (1. - ink.a);
  }
  return ground * (1. - ink.a) + ink.rgb;
}

void main() {
  vec2 point = vec2(gl_FragCoord.x - center.x, size.y - gl_FragCoord.y - center.y);
  float radius = length(point), inner = hubRadius, depth = firstRing;
  int ring = 0;
  for (int step = 0; step < 5; step++) {
    if (radius < inner + depth) break;
    inner += depth; depth *= 1.34; ring++;
  }
  if (radius < hubRadius - 2. || (ring > 0 && radius > revealRadius)) {
    color = vec4(groundColor(0), 1.);
    return;
  }
  float outer = inner + depth;
  int palette = ring + (radius < waveRadius ? 2 : 0);
  vec3 ground = groundColor(palette), dress = dressColor(palette), sum = vec3(0.);
  if (blur < .004) sum = dancers(point, ring, angles[ring], inner, outer, ground, dress);
  else {
    float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    for (int sampled = 0; sampled < 10; sampled++) {
      float angle = angles[ring] + blur * ((float(sampled) + grain) / 10. - .5);
      vec3 drawn = dancers(point, ring, angle, inner, outer, ground, dress);
      sum += drawn * drawn;
    }
    sum = sqrt(sum * .1);
  }
  float edge = min(radius - inner, outer - radius);
  bool besideHub = ring == 0 && radius - inner < depth * .5;
  color = vec4(mix(vec3(.040, .150, .180), sum,
    besideHub ? 1. : smoothstep(0., 1.5, edge - firstRing * .008)), 1.);
}`;
