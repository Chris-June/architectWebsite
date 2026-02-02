export const fragmentShader = `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  uniform float uSection; // 0.0 to 6.0
  uniform float uFocusId;
  uniform float uDepthCut;
  uniform float uScanPos;
  uniform float uSlicePlane;

  varying vec2 vUv;
  varying vec3 vPosition;

  // Utilities
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  
  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = fract(i.y + vec3(0.0, i1.y, 1.0 ));
    return 130.0 * dot(x0,x0); // Extremely simplified noise for perf
  }

  // 1. Blueprint Field (Hero)
  vec3 getHero(vec2 uv, float scroll) {
    float lineWeight = 0.001 + length(uMouse) * 0.001;
    float grid = step(1.0 - lineWeight, fract(uv.x * 20.0)) + step(1.0 - lineWeight, fract(uv.y * 20.0));
    vec3 color = mix(vec3(0.05, 0.07, 0.1), vec3(0.2, 0.3, 0.5), grid * 0.5);
    return color;
  }

  // 2. Depth Reveal (Work)
  vec3 getWork(vec2 uv) {
    float grid = step(0.995, fract(uv.x * 40.0)) + step(0.995, fract(uv.y * 40.0));
    float d = distance(uv, vec2(0.5)) * 2.0;
    float mask = smoothstep(uDepthCut - 0.2, uDepthCut, d);
    return mix(vec3(0.1), vec3(0.3, 0.35, 0.4), grid * mask);
  }

  // 3. Material Scan (Philosophy)
  vec3 getPhilosophy(vec2 uv) {
    float scan = smoothstep(uScanPos - 0.1, uScanPos, uv.y) * smoothstep(uScanPos + 0.1, uScanPos, uv.y);
    float grain = hash(uv * 100.0) * 0.1;
    return vec3(0.12 + grain) + vec3(0.1, 0.08, 0.05) * scan;
  }

  // 4. Section Slice (Process)
  vec3 getProcess(vec2 uv) {
    float slice = step(uSlicePlane, uv.y);
    float edge = smoothstep(uSlicePlane - 0.002, uSlicePlane, uv.y) * smoothstep(uSlicePlane + 0.002, uSlicePlane, uv.y);
    return mix(vec3(0.05), vec3(0.4, 0.4, 0.42), edge + (1.0-slice) * 0.1);
  }

  // 5. Ink Spread (Insights)
  vec3 getJournal(vec2 uv) {
    float grain = hash(uv * 500.0) * 0.05;
    float spread = snoise(uv * 3.0 + uTime * 0.1) * 0.02;
    return vec3(0.95 - grain - spread);
  }

  // 6. Light Box (Testimonials)
  vec3 getTestimonials(vec2 uv) {
    float grad = uv.y * 0.2 + 0.05;
    float rays = pow(sin(uv.x * 2.0 + uScroll * 1.5), 10.0) * 0.05;
    return vec3(grad + rays);
  }

  // 7. Blueprint Fade (Contact)
  vec3 getContact(vec2 uv) {
    float grid = step(0.998, fract(uv.x * 10.0)) + step(0.998, fract(uv.y * 10.0));
    return mix(vec3(0.04), vec3(0.1, 0.12, 0.15), grid);
  }

  void main() {
    vec2 uv = vUv;
    vec3 color = vec3(0.0);

    // Section blending logic
    if(uSection < 0.5) color = getHero(uv, uScroll);
    else if(uSection < 1.5) color = getWork(uv);
    else if(uSection < 2.5) color = getPhilosophy(uv);
    else if(uSection < 3.5) color = getProcess(uv);
    else if(uSection < 4.5) color = getJournal(uv);
    else if(uSection < 5.5) color = getTestimonials(uv);
    else color = getContact(uv);

    // Overall spatial vignette
    float dist = distance(uv, vec2(0.5));
    color *= 1.1 - dist * 0.5;

    gl_FragColor = vec4(color, 1.0);
  }
`;
