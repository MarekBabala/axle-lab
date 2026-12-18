import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_SETTINGS, createState, roadHeight, step } from '../js/physics.js';
test('65 mm bump reaches its specified height and affected lanes only', () => {
  assert.equal(roadHeight(0, 0, DEFAULT_SETTINGS), 0.065);
  assert.equal(roadHeight(0.9, 0, DEFAULT_SETTINGS), 0);
  assert.equal(roadHeight(0, 1, {...DEFAULT_SETTINGS, lane:0}), 0);
  assert.equal(roadHeight(0, 0, {...DEFAULT_SETTINGS, lane:2}), 0);
});
test('zero-height road holds the system at rest', () => {
  const state = createState();
  for (let i=0; i<10000; i++) step(state, {...DEFAULT_SETTINGS,height:0}, 0.001);
  assert.equal(state.x, 0);
  assert.deepEqual(state.u, [0,0]);
});
test('symmetric bump produces symmetric wheel motion without roll', () => {
  const state=createState();
  for (let i=0; i<5000; i++) step(state, DEFAULT_SETTINGS, 0.001);
  assert.equal(state.u[0],state.u[1]);
  assert.equal(state.r,0);
});
test('all extreme slider combinations stay finite over 5 seconds', () => {
  for (const height of [0,130]) for(const speed of [5,50])
  for(const k of [15,65]) for(const c of [300,5500]) for(const lane of [0,1,2]){
    const state=createState();
    const settings={...DEFAULT_SETTINGS,height,speed,k,c,lane};
    for(let i=0;i<5000;i++) step(state,settings,0.001);
    assert.ok([state.x,state.r,...state.u,...state.du].every(Number.isFinite));
  }
});
