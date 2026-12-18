// Independent rear-suspension educational model.
// SI units internally: metres, seconds, kilograms, newtons.
export const DEFAULT_SETTINGS = Object.freeze({
  height: 65, speed: 18, diam: 142, k: 32, bore: 54, c: 2200, lane: 1
});

export function createState() {
  return { d: -1.04, t: 0, x: 0, v: 0, r: 0, w: 0,
    u: [0, 0], du: [0, 0], free: false };
}

// lane: 0 = left, 1 = both, 2 = right. A raised cosine bump is 1.8 m long.
export function roadHeight(distance, wheel, settings) {
  const inLane = settings.lane === 1 || settings.lane === 2 * wheel;
  return inLane && Math.abs(distance) < 0.9
    ? settings.height * 0.0005 * (1 + Math.cos(Math.PI * distance / 0.9))
    : 0;
}

// Semi-implicit Euler integration. Original constants and equation order retained.
export function step(state, settings, dt) {
  state.d += dt * settings.speed / 3.6;
  state.t += dt;
  if (state.d > settings.speed / 3.6 * 2.1 + 1.7) state.d = -1.8;

  let verticalForce = 0;
  let rollTorque = 0;
  state.free = false;
  for (let wheel = 0; wheel < 2; wheel++) {
    const leverArm = (2 * wheel - 1) * 0.78;
    const travel = state.u[wheel] - state.x - leverArm * state.r;
    const relativeSpeed = state.du[wheel] - state.v - leverArm * state.w;
    const springForce = settings.k * 1000 * travel;
    const damperForce = settings.c * relativeSpeed;
    const stopForce = 180000 * (Math.max(0, travel - 0.09) + Math.min(0, travel + 0.1));
    const force = springForce + damperForce + stopForce;
    const tireForce = Math.max(-3355.02,
      215000 * (roadHeight(state.d, wheel, settings) - state.u[wheel]));
    if (tireForce <= -3355.02) state.free = true;
    state.du[wheel] += dt * (tireForce - force) / 42;
    state.u[wheel] += dt * state.du[wheel];
    verticalForce += force;
    rollTorque += force * leverArm;
  }
  state.v += dt * verticalForce / 600;
  state.x += dt * state.v;
  state.w += dt * rollTorque / 305;
  state.r += dt * state.w;
}
