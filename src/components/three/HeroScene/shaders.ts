/**
 * Point-field shaders for the hero.
 *
 * A flat lattice of points is displaced by a few layered sine waves plus a
 * ripple that follows the pointer. Everything happens on the GPU, so the field
 * costs one draw call and no per-frame CPU work.
 */

export const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uSize;
  uniform float uAmplitude;

  varying float vElevation;
  varying float vFade;

  void main() {
    vec3 pos = position;
    float radius = length(pos.xy);

    // Layered, slow, non-repeating swell.
    float wave = sin(radius * 0.42 - uTime * 0.5) * 0.85;
    wave += sin(pos.x * 0.22 + uTime * 0.3) * 0.4;
    wave += cos(pos.y * 0.27 - uTime * 0.22) * 0.4;

    // Pointer ripple: a soft exponential bump that trails the cursor.
    vec2 pointer = uPointer * 16.0;
    float pointerDist = distance(pos.xy, pointer);
    float ripple = exp(-pointerDist * 0.14) * 2.6;

    pos.z += (wave + ripple) * uAmplitude;

    vElevation = pos.z;
    // Dissolve the lattice edges so it never reads as a rectangle.
    vFade = 1.0 - smoothstep(13.0, 26.0, radius);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = uSize * (20.0 / max(-mvPosition.z, 0.001));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const fragmentShader = /* glsl */ `
  uniform vec3 uColorBase;
  uniform vec3 uColorAccent;
  uniform float uOpacity;

  varying float vElevation;
  varying float vFade;

  void main() {
    // Round the square point sprite off into a soft dot.
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;

    float alpha = smoothstep(0.5, 0.08, d) * vFade * uOpacity;
    if (alpha < 0.01) discard;

    // Crests pick up the accent, troughs stay neutral.
    float lift = clamp(vElevation * 0.3 + 0.35, 0.0, 1.0);
    vec3 color = mix(uColorBase, uColorAccent, lift);

    gl_FragColor = vec4(color, alpha);
  }
`;
