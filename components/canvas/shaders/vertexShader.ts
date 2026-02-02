export const vertexShader = `
  varying vec2 vUv;
  varying vec3 vPosition;
  uniform float uScroll;

  void main() {
    vUv = uv;
    vPosition = position;
    
    // Subtle dolly-in effect linked to scroll
    vec3 pos = position;
    pos.z += uScroll * 0.1;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;
